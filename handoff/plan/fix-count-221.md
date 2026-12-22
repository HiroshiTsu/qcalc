# 2.2.1 で直した不具合の数（種類ごと、12-23 06:4x）

オーナーの質問（06:38）。数えた人：レビュー担当。対象：release/2.2.0（2fffed86）の後、integration/2.2.1 の b38f0fad まで。

- 記録（handoff/integration/*-221.md）とコミットの、番号の付いた不具合を 1 回ずつ数えた。合計 373。1 つの番号に細かい所がたくさん入っている物がある（UI-10 など）。番号のない小さい直しは入れていない。だから「約 370 件」。
- 前の版にあった物と、2.2.1 を作る途中で入って公開前に直した物の両方が入っている。
- 分け方は、使う人から見た種類（1 つの番号は 1 つの種類だけ）。

| 種類 | 件数 | 番号 |
|---|---|---|
| 1 式の読み方・計算の答え | 87 | NG-1、NG-2、NG-3、NG-7、NG-9、NG-10、NG-11、NG-12、NG-13、NG-15、NG-16、NG-17、NG-20、NG-22、NG-25、NG-26、NG-31、NG-32、AB-1、AB-2、AB-3、SW-3、BG-1、BJ-1、BJ-4、UF-b、UF-c、UF-d、C1、C2、C3、C4、C5、C6、C9、C10、C11、50%²、2^+x、5%^2、log₂ 1 000、3²!、RD-1、RD-2、RD-4、RD-5、RD-7、RD-A、RD-B、GC-1、SY-1、SY-2、SY-3、SL-1、SL-2、SL-3、SL-4、SL-5、SL-6、SL-7、SL-8、FX-1、FX-2、FX-3、FX-A、FX-B、FX-C、FX-D、FX-E、FX-G、DR-3、LG-1、exp2、R2、calls-linear、CV-10、CV-11、CV-12、CV-13、CV-14、CV-15、CV-16、CV-17、CV-18、CV-19、A4、A13 |
| 2 数式の表示・教科書ふうの入力 | 31 | MV-1、MV-2、MV-3、MV-4、MV-5、MV-6、MV-8、MV-9、MV-11、MV-A、MV-B、MV-C、MV-D、MV-E、MV-F、RC-cross-1、RC-cross-2、RC-cross-3、RC-cross-4、RC-cross-5、C7、0xF e、RD-3、RD-6、DR-2、SY-4、PP-1、BJ-2、BJ-3、5%3、HX-1 |
| 3 次の計算に渡る値（#n・ans・メモリー・換算・桁）と角度の設定 | 41 | CW-1、MM-1、MM-2、MM-3、NK-1、NK-2、HL-1、HL-2、CV-2、CV-3、CV-4、CV-5、CV-6、PF-1、FV-1、FV-2、HT-3、OF-1、KS-1、SH-1、SH-2、NG-5、RG-1、CE-1、DT-1(details)、M4-4、M4-6、SW-2、FD-1、FM-1、FM-2、RW-1、A16、PH-1、NA-1、ST-1(steps)、ST-2、ST-3、SD-1、M4-1、M4-2 |
| 4 履歴・計算メモ・保存・元に戻す・読み込み | 45 | A1、A2、A3、A5、A6、A7、A8、A9、A10、A11、A12、A14、A15、CW-2、CW-3、CW-4、L-1、L-2、RS-1、RS-2、UF-1、UF-a、UP-1、UP-2、NT-1(memo)、OV-1、NF-1、CL-1、KD-1、M4-5、M4-7、M4-9、NG-8、NG-14、JV-4、RW-3、RW-8、RW-19、T2b、T2b-1、T2b-2、T2b-3、T2b-4、T2b-5、T2b-6 |
| 5 グラフ・3D | 28 | GR-1、GR-2、GR-3、GR-4、GR-5、GR-6、GR-8、GR-9、GR-12、GR-14、GR-16、GR-17、GR-18、GR-19、GR-20、GR-21、GR-22、GR-23、GR-24、GR-25、GR-26、WW-1、WW-2、WW-3、WW-4、WW-5、CN-1、RW-20 |
| 6 道具（IT・CAD・SVG・単位・物理・図形） | 60 | CD-1、CD-3、CD-5、CD-6、CD-7、CD-8、CD-9、CD-a、SV-1、SV-2、SV-3、SV-4、SV-5、SV-6、SV-7、SV-8、SV-9、SV-10、SV-11、SV-12、TR-a、TR-b、TR-c、CG-1、CG-2、DT-1(table)、HK-1、PB-1、TM-1、TM-2、TR-1、TR-2、TR-3、HF-1、IN-1、KN-1、KY-1、KY-2、NT-1(number)、ST-1(stack)、UI-1、UI-3、GX-1、GX-2、GX-3、NV-1、TD-1、LP-1、LP-2、BE-1、UL-14、KR-1、RC-1、CV-R1、RW-2、RW-10、RW-13、RW-16、RW-17、RW-18 |
| 7 計算エンジンとのやり取り・Giac・端末（Java） | 40 | BR-1、BR-2、BR-3、BR-4、BR-5、BR-6、CA-1、CA-2、CA-3、CA-4、CA-5、CA-6、CA-7、CA-8、CA-9、EB-1、GT-a、GT-b、R1、R1-a、R1-b、set_timeout、RF-1、N-1、JV-1、JV-2、JV-3、JV-5、JV-6、NC-1、NC-2、NC-3、NC-4、PG-1、PG-2、PG-3、PG-4、BL-1、NG-6、LD-1 |
| 8 画面の見え方・読み上げ・ほかの言語 | 41 | UI-01、UI-02、UI-03、UI-04、UI-05、UI-06、UI-07、UI-08、UI-09、UI-10、UI-11、UI-12、UI-13、UI-14、UI-15、UI-17、UI-18、UI-19、UL-01、UL-02、UL-03、UL-04、UL-05、UL-06、UL-07、UL-08、UL-09、UL-10、UL-11、UL-12、UL-13、MW-1、RW-4、RW-5、RW-6、RW-7、RW-9、RW-11、RW-12、RW-14、RW-15 |

直している途中（まだ integration/2.2.1 に入っていない。約 30）：エンジンの 7 つのパッチ（NG-18・19・24・27・28・30・60 と subtract）、木で直る読み方（NG-21・23・29・33・34・35〜40・45・61・67・68・71、D-137 の 3 つ）、NG-42〜44、NG-62。木を作る途中だけの誤り（NG-46〜52、63〜66、69・70）は数えていない。
