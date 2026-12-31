// The types of core/tools/ts.mjs, for the tests of the core that use it (npm run typecheck).
import type * as ast from 'typescript-7/ast';
import type { Checker, ModuleKind, ModuleResolutionKind, NodeHandle, Signature, Symbol, Type, TypeFlags } from 'typescript-7/sync';

export type { Signature, Symbol, Type };
export type Node = ast.Node;
type Extra = {
  TypeFlags: typeof TypeFlags; ModuleKind: typeof ModuleKind; ModuleResolutionKind: typeof ModuleResolutionKind;
  version: string;
  createSourceFile(name: string, text: string, target?: ast.ScriptTarget, parents?: boolean, kind?: ast.ScriptKind): ast.SourceFile & { parseDiagnostics: { start: number; code: number; messageText: string }[] };
  forEachChild<T>(n: ast.Node, f: (c: ast.Node) => T): T | undefined;
  isStringLiteralLike(n: ast.Node): n is ast.StringLiteral | ast.NoSubstitutionTemplateLiteral;
  checker(files: readonly string[], options: object): { checker: Checker; sourceOf(f: string): ast.SourceFile; nodeOf(h: NodeHandle | undefined): ast.Node | undefined };
};
declare const ts: typeof ast & Extra;
export default ts;
