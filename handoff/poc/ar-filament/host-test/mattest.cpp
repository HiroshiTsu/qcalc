// Loads camera.filamat into a Filament engine (NOOP backend) and builds what FilamentBackdrop.java builds, then draws frames.
#include <filament/Box.h>
#include <filament/Camera.h>
#include <filament/Engine.h>
#include <filament/IndexBuffer.h>
#include <filament/Material.h>
#include <filament/MaterialInstance.h>
#include <filament/RenderableManager.h>
#include <filament/Renderer.h>
#include <filament/Scene.h>
#include <filament/SwapChain.h>
#include <filament/Texture.h>
#include <filament/TextureSampler.h>
#include <filament/VertexBuffer.h>
#include <filament/View.h>
#include <filament/Viewport.h>
#include <utils/EntityManager.h>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <vector>
using namespace filament;
int main(int argc, char** argv) {
    std::ifstream f(argv[1], std::ios::binary);
    std::vector<char> data((std::istreambuf_iterator<char>(f)), std::istreambuf_iterator<char>());
    if (data.empty()) { std::printf("FAIL no file\n"); return 1; }
    Engine* e = Engine::Builder().backend(Engine::Backend::NOOP).build();
    Material* m = Material::Builder().package(data.data(), data.size()).build(*e);
    if (!m) { std::printf("FAIL material\n"); return 2; }
    std::printf("material %s: params %zu, has cameraTexture %d, domain device %d, unlit %d, uv0 %d, depthWrite %d, depthCulling %d\n",
        m->getName(), m->getParameterCount(), m->hasParameter("cameraTexture"),
        m->getVertexDomain() == VertexDomain::DEVICE, m->getShading() == Shading::UNLIT,
        (int) m->getRequiredAttributes()[VertexAttribute::UV0], m->isDepthWriteEnabled(), m->isDepthCullingEnabled());
    MaterialInstance* mi = m->createInstance();
    Texture* t = Texture::Builder().sampler(Texture::Sampler::SAMPLER_EXTERNAL).format(Texture::InternalFormat::RGB8).import(42).build(*e);
    mi->setParameter("cameraTexture", t, TextureSampler(TextureSampler::MinFilter::LINEAR, TextureSampler::MagFilter::LINEAR,
            TextureSampler::WrapMode::CLAMP_TO_EDGE));
    static const float quad[] = { -1, -1, 1, -1, -1, 1, 1, 1 };
    static const float uv[] = { 0, 1, 1, 1, 0, 0, 1, 0 };
    static const uint16_t idx[] = { 0, 1, 2, 2, 1, 3 };
    VertexBuffer* vb = VertexBuffer::Builder().vertexCount(4).bufferCount(2)
            .attribute(VertexAttribute::POSITION, 0, VertexBuffer::AttributeType::FLOAT2, 0, 8)
            .attribute(VertexAttribute::UV0, 1, VertexBuffer::AttributeType::FLOAT2, 0, 8).build(*e);
    vb->setBufferAt(*e, 0, VertexBuffer::BufferDescriptor(quad, sizeof(quad)));
    vb->setBufferAt(*e, 1, VertexBuffer::BufferDescriptor(uv, sizeof(uv)));
    IndexBuffer* ib = IndexBuffer::Builder().indexCount(6).bufferType(IndexBuffer::IndexType::USHORT).build(*e);
    ib->setBuffer(*e, IndexBuffer::BufferDescriptor(idx, sizeof(idx)));
    utils::Entity q = utils::EntityManager::get().create();
    auto rc = RenderableManager::Builder(1).boundingBox({ { 0, 0, 0 }, { 1, 1, 1 } })
            .geometry(0, RenderableManager::PrimitiveType::TRIANGLES, vb, ib).material(0, mi)
            .culling(false).castShadows(false).receiveShadows(false).build(*e, q);
    std::printf("renderable %s\n", rc == RenderableManager::Builder::Success ? "ok" : "FAIL");
    Scene* s = e->createScene();
    s->addEntity(q);
    utils::Entity ce = utils::EntityManager::get().create();
    Camera* c = e->createCamera(ce);
    View* v = e->createView();
    v->setScene(s); v->setCamera(c); v->setPostProcessingEnabled(false); v->setShadowingEnabled(false);
    v->setViewport({ 0, 0, 1080, 2400 });
    Renderer* r = e->createRenderer();
    Renderer::ClearOptions co; co.clear = true; co.clearColor = { 0, 0, 0, 1 }; r->setClearOptions(co);
    SwapChain* sc = e->createSwapChain(1080, 2400);
    int drawn = 0;
    for (int i = 0; i < 10; i++) {
        if (r->beginFrame(sc)) { r->render(v); r->endFrame(); drawn++; }
        e->flushAndWait();
    }
    std::printf("frames drawn %d of 10\n", drawn);
    e->destroy(sc); e->destroy(r); e->destroy(v); e->destroy(s);
    e->getRenderableManager().destroy(q); utils::EntityManager::get().destroy(q);
    e->destroyCameraComponent(ce); utils::EntityManager::get().destroy(ce);
    e->destroy(mi); e->destroy(m); e->destroy(t); e->destroy(vb); e->destroy(ib);
    Engine::destroy(&e);
    std::printf("OK\n");
    return 0;
}
