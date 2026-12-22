# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,290、ページの関数の一番上の関数 1,587、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22565 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30345 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29380 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23940 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22309 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5112 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27239 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25361 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16128 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33804 | 202 | settings | 0520-settings.js |
| openPlot | 13251 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21395 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24579 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32078 | 193 | tools | 0480-tools-1.js |
| openWhole | 8745 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18715 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20389 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19480 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16351 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21187 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31082 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28980 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11035 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25668 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31836 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16916 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15873 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15628 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13928 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20861 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11197 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1544 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2535 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27472 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1418 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10485 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1551 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2041 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2276 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25841 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7885 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2500 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25969 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29253 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1548 | 46 | 2 | keepLine, releaseKept |
| histSel | 1526 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1553 | 7 | 2 | liveCell, liveCellOff |
| page | 1835 | 7 | 2 | setPage, settingsChanged |
| sugData | 12108 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35918 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1526 | 4 | 2 | closeNews, showNews |
| memory | 1528 | 4 | 2 | memAdd, memOp |
| fromBand | 1554 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 495 | 3 | 2 | ansAgain, ansBack |
| committing | 5089 | 3 | 2 | commit, commitWork |
| stopping | 5089 | 3 | 2 | commit, commitWork |
| skinTip | 35983 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1526 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1553 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1624 | 2 | 2 | autoFold, foldKeys |
| refitT | 651 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 732 | 1 | 2 | openSettings, saveSettings |
| livePending | 1552 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5089 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11568 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12108 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34621 | 1 | 2 | clearHistImport, importHistory |
| S | 700 | 79 | 1 | openSettings |
| NF | 771 | 45 | 1 | applyNumFmt |
| commaMode | 771 | 36 | 1 | applyNumFmt |
| engineReady | 3103 | 11 | 1 | startEngine |
| ansNos | 1435 | 8 | 1 | setAnsNos |
| PRO | 994 | 6 | 1 | proChanged |
| keysFolded | 2085 | 6 | 1 | foldKeys |
| dualKeys | 2041 | 5 | 1 | applyDualKeys |
| histTouching | 1567 | 4 | 1 | histTouchEnd |
| rpnKeys | 1994 | 4 | 1 | buildKeypad |
| digitsSeen | 26684 | 4 | 1 | digitsMark |
| histReveal | 1557 | 3 | 1 | revealHistLine |
| pinch | 1684 | 3 | 1 | bindPinch |
| engineName | 34134 | 3 | 1 | startEngine |
| toastTimer | 332 | 2 | 1 | toast |
| ansFromPage | 505 | 2 | 1 | setAnsFromPage |
| liveRes | 1552 | 2 | 1 | showPreview |
| progEl | 2213 | 2 | 1 | progBand |
| previewTimer | 3103 | 2 | 1 | exprChanged |
| busyTimer | 5089 | 2 | 1 | commitWork |
| flashTimer | 5383 | 2 | 1 | flashRecorded |
| heldTimer | 347 | 1 | 1 | heldNote |
| fitScales | 651 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 317 | 1 | — | 0020-helpers.js |
| trf | 320 | 1 | — | 0020-helpers.js |
| debounce | 325 | 1 | — | 0020-helpers.js |
| vibrate | 326 | 1 | — | 0020-helpers.js |
| own | 330 | 1 | — | 0020-helpers.js |
| toast | 335 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 348 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 353 | 4 | — | 0020-helpers.js |
| copyText | 359 | 4 | — | 0020-helpers.js |
| openUrl | 363 | 4 | — | 0020-helpers.js |
| manualLang | 377 | 1 | — | 0020-helpers.js |
| manualUrl | 378 | 1 | — | 0020-helpers.js |
| manualPdf | 379 | 1 | — | 0020-helpers.js |
| loadManual | 380 | 11 | — | 0020-helpers.js |
| openManualWeb | 392 | 4 | — | 0020-helpers.js |
| openManual | 397 | 13 | — | 0020-helpers.js |
| renderManual | 410 | 32 | — | 0020-helpers.js |
| manualGo | 442 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 511 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 629 | 1 | — | 0040-settings.js |
| clampText | 630 | 1 | — | 0040-settings.js |
| textFactor | 631 | 1 | — | 0040-settings.js |
| textScale | 632 | 1 | — | 0040-settings.js |
| histScale | 633 | 1 | — | 0040-settings.js |
| wrapMode | 641 | 1 | — | 0040-settings.js |
| wrapChars | 642 | 1 | — | 0040-settings.js |
| applyWrap | 643 | 5 | — | 0040-settings.js |
| applyTextSize | 652 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 668 | 5 | refitT | 0040-settings.js |
| setTextFactor | 675 | 8 | — | 0040-settings.js |
| saveSettings | 733 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 753 | 4 | — | 0050-number-format.js |
| localeFormat | 760 | 11 | — | 0050-number-format.js |
| groupLike | 778 | 14 | — | 0050-number-format.js |
| applyNumFmt | 793 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 815 | 13 | — | 0050-number-format.js |
| isDigit | 828 | 1 | — | 0050-number-format.js |
| ungroupDots | 834 | 4 | — | 0050-number-format.js |
| toInternal | 838 | 10 | — | 0050-number-format.js |
| toDisplay | 849 | 8 | — | 0050-number-format.js |
| mathSource | 873 | 13 | — | 0050-number-format.js |
| commaMath | 887 | 17 | — | 0050-number-format.js |
| decSign | 905 | 1 | — | 0050-number-format.js |
| digitSpaces | 917 | 21 | — | 0050-number-format.js |
| groupedRun | 941 | 11 | — | 0050-number-format.js |
| formatProblem | 953 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 995 | 8 | — | 0060-pro.js |
| proOffered | 1003 | 1 | — | 0060-pro.js |
| hasPro | 1004 | 1 | — | 0060-pro.js |
| proGate | 1075 | 6 | — | 0060-pro.js |
| maxPrecision | 1081 | 1 | — | 0060-pro.js |
| try3dLeft | 1091 | 4 | — | 0060-pro.js |
| can3d | 1095 | 1 | — | 0060-pro.js |
| may3d | 1097 | 1 | — | 0060-pro.js |
| open3dOk | 1099 | 6 | — | 0060-pro.js |
| startTry3d | 1105 | 6 | — | 0060-pro.js |
| endTry3d | 1112 | 7 | — | 0060-pro.js |
| showTry3d | 1119 | 1 | — | 0060-pro.js |
| trycadLeft | 1124 | 1 | — | 0060-pro.js |
| trycadMark | 1128 | 1 | — | 0060-pro.js |
| trycadWasOn | 1129 | 1 | — | 0060-pro.js |
| cadOk | 1130 | 12 | — | 0060-pro.js |
| endTrycad | 1142 | 6 | — | 0060-pro.js |
| left3d | 1150 | 6 | — | 0060-pro.js |
| reviewApi | 1180 | 4 | — | 0060-pro.js |
| reviewRec | 1184 | 1 | — | 0060-pro.js |
| installTime | 1192 | 6 | — | 0060-pro.js |
| reviewWhy | 1199 | 22 | — | 0060-pro.js |
| reviewMoment | 1222 | 6 | — | 0060-pro.js |
| askReview | 1228 | 6 | — | 0060-pro.js |
| reviewNote | 1234 | 1 | — | 0060-pro.js |
| noteUse | 1240 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1245 | 9 | — | 0060-pro.js |
| reviewDone | 1255 | 7 | — | 0060-pro.js |
| decimalsOnly | 1269 | 1 | — | 0060-pro.js |
| optsFor | 1270 | 4 | — | 0060-pro.js |
| addNotes | 1277 | 4 | — | 0060-pro.js |
| exactBeside | 1284 | 4 | — | 0060-pro.js |
| plainerForms | 1288 | 16 | — | 0060-pro.js |
| engineOpts | 1304 | 7 | — | 0060-pro.js |
| timeLimit | 1325 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1343 | 14 | — | 0070-history.js |
| histLineCheck | 1383 | 16 | — | 0070-history.js |
| validAnsNo | 1399 | 1 | — | 0070-history.js |
| histNoOf | 1417 | 1 | — | 0070-history.js |
| numberLines | 1420 | 6 | histNo | 0070-history.js |
| ansSkip | 1434 | 1 | — | 0070-history.js |
| setAnsNos | 1443 | 4 | ansNos | 0070-history.js |
| ansOf | 1449 | 13 | — | 0070-history.js |
| ansFollowHistory | 1464 | 12 | — | 0070-history.js |
| ansNowIndex | 1477 | 6 | — | 0070-history.js |
| toAsk | 1498 | 1 | — | 0070-history.js |
| askUses | 1499 | 16 | — | 0070-history.js |
| saveHistoryNow | 1516 | 1 | — | 0070-history.js |
| trimHistory | 1519 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1578 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1584 | 1 | — | 0080-elements-1.js |
| histUser | 1585 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1586 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1612 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1627 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1638 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1660 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1666 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1685 | 1 | — | 0080-elements-1.js |
| pinchApply | 1688 | 9 | — | 0080-elements-1.js |
| freezeLong | 1701 | 9 | — | 0080-elements-1.js |
| thawLong | 1710 | 1 | — | 0080-elements-1.js |
| bindPinch | 1711 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1821 | 1 | — | 0080-elements-1.js |
| makeKey | 1860 | 44 | — | 0080-elements-1.js |
| bindPress | 1907 | 26 | — | 0080-elements-1.js |
| openVarPop | 1936 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1950 | 1 | — | 0080-elements-1.js |
| symPage | 1954 | 23 | — | 0080-elements-1.js |
| symFields | 1978 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1995 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2043 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2066 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2067 | 12 | — | 0080-elements-1.js |
| foldKeys | 2086 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2102 | 35 | — | 0080-elements-1.js |
| setPage | 2137 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2150 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2163 | 9 | — | 0080-elements-1.js |
| progOn | 2183 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2184 | 4 | — | 0080-elements-1.js |
| progType | 2189 | 7 | — | 0080-elements-1.js |
| progInt | 2197 | 5 | — | 0080-elements-1.js |
| progParts | 2202 | 11 | — | 0080-elements-1.js |
| progBand | 2214 | 10 | progEl | 0080-elements-1.js |
| progSave | 2224 | 1 | — | 0080-elements-1.js |
| rpnClean | 2240 | 9 | — | 0080-elements-1.js |
| rpnItem | 2250 | 8 | — | 0080-elements-1.js |
| rpnLine | 2259 | 1 | — | 0080-elements-1.js |
| rpnFill | 2261 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2268 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2275 | 1 | — | 0080-elements-1.js |
| rpnSave | 2277 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2278 | 1 | — | 0080-elements-1.js |
| rpnKey | 2282 | 7 | — | 0080-elements-1.js |
| rpnArg | 2292 | 14 | — | 0080-elements-1.js |
| rpnWork | 2309 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2319 | 1 | — | 0080-elements-1.js |
| rpnTake | 2320 | 15 | — | 0080-elements-1.js |
| rpnOp | 2335 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2360 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2371 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2382 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2388 | 7 | — | 0080-elements-1.js |
| rpnShown | 2399 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2412 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2443 | 6 | — | 0080-elements-1.js |
| progRefresh | 2450 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2455 | 37 | — | 0080-elements-1.js |
| offerUndo | 2501 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2506 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2524 | 8 | — | 0080-elements-1.js |
| tgt | 2536 | 1 | — | 0080-elements-1.js |
| targetChanged | 2537 | 1 | — | 0080-elements-1.js |
| boxSelected | 2539 | 1 | — | 0080-elements-1.js |
| insert | 2540 | 32 | — | 0080-elements-1.js |
| naturalKey | 2577 | 17 | — | 0080-elements-1.js |
| naturalMove | 2596 | 11 | — | 0080-elements-1.js |
| mlOn | 2614 | 1 | — | 0080-elements-1.js |
| mlLoad | 2615 | 10 | — | 0080-elements-1.js |
| mlSetup | 2626 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2655 | 1 | — | 0080-elements-1.js |
| mlFromField | 2658 | 12 | — | 0080-elements-1.js |
| mlChanged | 2671 | 12 | — | 0080-elements-1.js |
| mlTidy | 2686 | 5 | — | 0080-elements-1.js |
| mlWords | 2692 | 5 | — | 0080-elements-1.js |
| mlTeX | 2702 | 15 | — | 0080-elements-1.js |
| mlInsert | 2718 | 11 | — | 0080-elements-1.js |
| mlAction | 2730 | 9 | — | 0080-elements-1.js |
| action | 2739 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2829 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2947 | 14 | — | 0080-elements-1.js |
| autosize | 2961 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2983 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2990 | 15 | — | 0080-elements-1.js |
| revealX | 3005 | 15 | — | 0080-elements-1.js |
| focusExpr | 3020 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3038 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3070 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3086 | 7 | — | 0090-elements-2.js |
| normalizeField | 3093 | 7 | — | 0090-elements-2.js |
| noteField | 3110 | 9 | — | 0090-elements-2.js |
| stepField | 3119 | 13 | — | 0090-elements-2.js |
| syncTyping | 3134 | 1 | — | 0090-elements-2.js |
| exprChanged | 3135 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3156 | 1 | — | 0090-elements-2.js |
| updateMathView | 3160 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3190 | 8 | — | 0090-elements-2.js |
| mathMarks | 3201 | 9 | — | 0090-elements-2.js |
| naturalSource | 3213 | 8 | — | 0090-elements-2.js |
| revealAt | 3221 | 10 | — | 0090-elements-2.js |
| revealIn | 3232 | 5 | — | 0090-elements-2.js |
| inputNotes | 3270 | 86 | — | 0090-elements-2.js |
| withNotes | 3357 | 10 | — | 0090-elements-2.js |
| previewFor | 3369 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3395 | 9 | — | 0090-elements-2.js |
| previewRefs | 3407 | 9 | — | 0090-elements-2.js |
| runPreview | 3416 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3451 | 16 | — | 0090-elements-2.js |
| shownText | 3468 | 6 | — | 0090-elements-2.js |
| displayResult | 3474 | 6 | — | 0090-elements-2.js |
| copyResultText | 3482 | 5 | — | 0090-elements-2.js |
| latexOf | 3490 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3524 | 20 | — | 0090-elements-2.js |
| ungroupText | 3546 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3552 | 4 | — | 0090-elements-2.js |
| resultText | 3556 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3567 | 40 | — | 0090-elements-2.js |
| supText | 3620 | 1 | — | 0090-elements-2.js |
| topApprox | 3622 | 13 | — | 0090-elements-2.js |
| resultLines | 3636 | 7 | — | 0090-elements-2.js |
| hasUnits | 3644 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3649 | 7 | — | 0090-elements-2.js |
| numberNodes | 3659 | 41 | — | 0090-elements-2.js |
| plainInto | 3701 | 13 | — | 0090-elements-2.js |
| groupText | 3720 | 14 | — | 0090-elements-2.js |
| mathWords | 3738 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3802 | 8 | — | 0090-elements-2.js |
| mjLoad | 3816 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3836 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3873 | 7 | — | 0090-elements-2.js |
| showResult | 3880 | 20 | — | 0090-elements-2.js |
| showReply | 3900 | 1 | — | 0090-elements-2.js |
| fitLines | 3903 | 27 | — | 0090-elements-2.js |
| mathResult | 3936 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4077 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4078 | 6 | — | 0090-elements-2.js |
| endsOpen | 4085 | 1 | — | 0090-elements-2.js |
| localMessage | 4086 | 13 | — | 0090-elements-2.js |
| sayable | 4107 | 1 | — | 0090-elements-2.js |
| POLE | 4108 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4109 | 1 | — | 0090-elements-2.js |
| typedCall | 4111 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4122 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4135 | 1 | — | 0100-giac-1.js |
| casKind | 4136 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4155 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4167 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4177 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4187 | 10 | — | 0100-giac-1.js |
| casHint | 4198 | 13 | — | 0100-giac-1.js |
| casLoad | 4214 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4218 | 9 | — | 0100-giac-1.js |
| casFailText | 4229 | 1 | — | 0100-giac-1.js |
| casPlain | 4236 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4237 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4242 | 6 | — | 0100-giac-1.js |
| casSame | 4250 | 5 | — | 0100-giac-1.js |
| casNum | 4271 | 6 | — | 0100-giac-1.js |
| casClose | 4279 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4284 | 1 | — | 0100-giac-1.js |
| listOf | 4285 | 1 | — | 0100-giac-1.js |
| casCheck | 4286 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4394 | 5 | — | 0100-giac-1.js |
| casDefinite | 4404 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4456 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4488 | 23 | — | 0100-giac-1.js |
| topSplit | 4512 | 9 | — | 0100-giac-1.js |
| casAngled | 4527 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4533 | 12 | — | 0100-giac-1.js |
| casTry | 4545 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4680 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4699 | 65 | — | 0100-giac-1.js |
| topArgs | 4765 | 10 | — | 0100-giac-1.js |
| engineForm | 4779 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4780 | 77 | — | 0100-giac-1.js |
| exactAgain | 4868 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4879 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4916 | 15 | — | 0100-giac-1.js |
| quantityName | 4931 | 1 | — | 0100-giac-1.js |
| dimText | 4933 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4945 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4950 | 25 | — | 0100-giac-1.js |
| showPreview | 4983 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4995 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4996 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4997 | 36 | — | 0100-giac-1.js |
| inchHint | 5036 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5047 | 1 | — | 0100-giac-1.js |
| symbolNote | 5050 | 20 | — | 0100-giac-1.js |
| inchNote | 5070 | 11 | — | 0100-giac-1.js |
| cutMessage | 5082 | 6 | — | 0100-giac-1.js |
| commit | 5100 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5112 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5377 | 1 | — | 0100-giac-1.js |
| keptStale | 5378 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5380 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5384 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5391 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5435 | 19 | — | 0100-giac-1.js |
| releaseKept | 5456 | 31 | kept | 0100-giac-1.js |
| keptCut | 5492 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5540 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5563 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5573 | 16 | — | 0100-giac-1.js |
| definitionMade | 5589 | 27 | — | 0100-giac-1.js |
| setInput | 5616 | 8 | — | 0100-giac-1.js |
| hasAns | 5630 | 1 | — | 0110-giac-2.js |
| ansResolved | 5631 | 13 | — | 0110-giac-2.js |
| ansAgain | 5649 | 22 | ansLater | 0110-giac-2.js |
| announce | 5694 | 7 | — | 0110-giac-2.js |
| formBoxes | 5727 | 1 | — | 0110-giac-2.js |
| cfRow | 5729 | 1 | — | 0110-giac-2.js |
| cfCol | 5730 | 1 | — | 0110-giac-2.js |
| cfOp | 5731 | 1 | — | 0110-giac-2.js |
| cfBig | 5732 | 1 | — | 0110-giac-2.js |
| cfT | 5733 | 1 | — | 0110-giac-2.js |
| cfLbl | 5734 | 1 | — | 0110-giac-2.js |
| textWidth | 5834 | 1 | — | 0110-giac-2.js |
| cfTeX | 5836 | 1 | — | 0110-giac-2.js |
| renderTeX | 5837 | 4 | — | 0110-giac-2.js |
| scanBox | 5845 | 11 | — | 0110-giac-2.js |
| boxText | 5857 | 5 | — | 0110-giac-2.js |
| isName | 5862 | 1 | — | 0110-giac-2.js |
| asUnknown | 5865 | 5 | — | 0110-giac-2.js |
| formUnknown | 5873 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5875 | 9 | — | 0110-giac-2.js |
| formVar | 5885 | 5 | — | 0110-giac-2.js |
| formValue | 5890 | 10 | — | 0110-giac-2.js |
| eqNames | 5901 | 4 | — | 0110-giac-2.js |
| countEq | 5905 | 1 | — | 0110-giac-2.js |
| formProblems | 5907 | 36 | — | 0110-giac-2.js |
| formMissing | 5944 | 9 | — | 0110-giac-2.js |
| openForm | 5954 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6077 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6139 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6163 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6213 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6217 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6252 | 7 | — | 0110-giac-2.js |
| showCellPos | 6259 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6264 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6292 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6302 | 1 | — | 0110-giac-2.js |
| buildEquations | 6303 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6337 | 2 | — | 0110-giac-2.js |
| removeEquation | 6339 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6350 | 6 | — | 0110-giac-2.js |
| eqSide | 6357 | 5 | — | 0110-giac-2.js |
| solveExpr | 6362 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6376 | 4 | — | 0110-giac-2.js |
| closeForm | 6380 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6392 | 4 | — | 0110-giac-2.js |
| focusBox | 6399 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6408 | 11 | — | 0110-giac-2.js |
| formEnter | 6422 | 17 | — | 0110-giac-2.js |
| formChanged | 6439 | 67 | — | 0110-giac-2.js |
| revealResult | 6510 | 14 | — | 0110-giac-2.js |
| formInsert | 6525 | 17 | — | 0110-giac-2.js |
| formCalculate | 6542 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6575 | 8 | — | 0110-giac-2.js |
| formRestore | 6583 | 8 | — | 0110-giac-2.js |
| formRemember | 6592 | 19 | — | 0110-giac-2.js |
| keepDraft | 6614 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6619 | 5 | — | 0110-giac-2.js |
| formStep | 6625 | 14 | — | 0110-giac-2.js |
| formClear | 6639 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6650 | 23 | — | 0110-giac-2.js |
| matrixCells | 6674 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6684 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6697 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6714 | 11 | — | 0110-giac-2.js |
| pasteValue | 6727 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6735 | 10 | — | 0110-giac-2.js |
| pastedValues | 6746 | 12 | — | 0110-giac-2.js |
| pasteText | 6760 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6766 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6833 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6842 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6871 | 27 | — | 0110-giac-2.js |
| parseBlock | 6898 | 17 | — | 0110-giac-2.js |
| formPaste | 6915 | 42 | — | 0110-giac-2.js |
| splitTop | 6959 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6970 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7013 | 8 | — | 0110-giac-2.js |
| hasX | 7027 | 1 | — | 0110-giac-2.js |
| hasVar | 7028 | 1 | — | 0110-giac-2.js |
| r6 | 7029 | 1 | — | 0110-giac-2.js |
| eqVars | 7030 | 4 | — | 0110-giac-2.js |
| formGraphable | 7034 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7054 | 11 | — | 0110-giac-2.js |
| around | 7065 | 1 | — | 0110-giac-2.js |
| pairText | 7066 | 1 | — | 0110-giac-2.js |
| formGraph | 7067 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7151 | 11 | — | 0120-giac-3.js |
| plotSystem | 7163 | 15 | — | 0120-giac-3.js |
| matrixRows | 7189 | 15 | — | 0120-giac-3.js |
| graphRoute | 7204 | 32 | — | 0120-giac-3.js |
| graphOf | 7236 | 23 | — | 0120-giac-3.js |
| graphLabel | 7260 | 2 | — | 0120-giac-3.js |
| plottable | 7267 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7276 | 1 | — | 0120-giac-3.js |
| beforeClose | 7278 | 4 | — | 0120-giac-3.js |
| selectBox | 7284 | 17 | — | 0120-giac-3.js |
| firstPart | 7303 | 5 | — | 0120-giac-3.js |
| referenceParts | 7321 | 1 | — | 0120-giac-3.js |
| referenceText | 7322 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7323 | 1 | — | 0120-giac-3.js |
| lineRefs | 7325 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7326 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7348 | 16 | — | 0120-giac-3.js |
| rowValue | 7369 | 7 | — | 0120-giac-3.js |
| insertText | 7379 | 7 | — | 0120-giac-3.js |
| wrapValue | 7386 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7400 | 7 | — | 0120-giac-3.js |
| roundHowText | 7408 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7414 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7439 | 4 | — | 0120-giac-3.js |
| halfUlp | 7444 | 5 | — | 0120-giac-3.js |
| keptValue | 7456 | 7 | — | 0120-giac-3.js |
| applyUnc | 7465 | 10 | — | 0120-giac-3.js |
| settlePM | 7479 | 1 | — | 0120-giac-3.js |
| settleUnc | 7484 | 21 | — | 0120-giac-3.js |
| pmRight | 7523 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7524 | 1 | — | 0120-giac-3.js |
| lossKind | 7525 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7540 | 1 | — | 0120-giac-3.js |
| lossFound | 7543 | 17 | — | 0120-giac-3.js |
| settleLoss | 7562 | 31 | — | 0120-giac-3.js |
| lossPreview | 7595 | 6 | — | 0120-giac-3.js |
| decParts | 7603 | 6 | — | 0120-giac-3.js |
| sigDigits | 7610 | 1 | — | 0120-giac-3.js |
| roundSig | 7612 | 12 | — | 0120-giac-3.js |
| decAgree | 7625 | 7 | — | 0120-giac-3.js |
| curPrecision | 7633 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7637 | 1 | — | 0120-giac-3.js |
| ansBack | 7653 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7672 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7675 | 1 | — | 0120-giac-3.js |
| bigTried | 7676 | 1 | — | 0120-giac-3.js |
| hpGet | 7677 | 1 | — | 0120-giac-3.js |
| selUnc | 7681 | 5 | — | 0120-giac-3.js |
| lineUsable | 7687 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7689 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7693 | 5 | — | 0120-giac-3.js |
| refApprox | 7699 | 10 | — | 0120-giac-3.js |
| refineRefs | 7713 | 30 | — | 0120-giac-3.js |
| lineAgain | 7748 | 1 | — | 0120-giac-3.js |
| bigExact | 7749 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7791 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7803 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7809 | 4 | — | 0120-giac-3.js |
| insertResult | 7814 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7852 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7861 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7863 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7869 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7870 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7878 | 1 | — | 0120-giac-3.js |
| renderHistory | 7886 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7925 | 4 | — | 0120-giac-3.js |
| drawOlder | 7929 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7944 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7948 | 12 | — | 0120-giac-3.js |
| historyItem | 7961 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8024 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8050 | 16 | — | 0120-giac-3.js |
| oneItems | 8072 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8073 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8074 | 11 | — | 0120-giac-3.js |
| oneLines | 8085 | 14 | — | 0120-giac-3.js |
| edgeFade | 8101 | 6 | — | 0120-giac-3.js |
| fadeSel | 8111 | 1 | — | 0120-giac-3.js |
| fadesIn | 8112 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8125 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8134 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8160 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8211 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8212 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8220 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8254 | 89 | — | 0120-giac-3.js |
| functionOfX | 8346 | 8 | — | 0120-giac-3.js |
| outerParens | 8355 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8374 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8433 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8443 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8453 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8466 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8470 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8482 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8494 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8497 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8517 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8523 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8524 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8531 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8560 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8561 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8565 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8585 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8698 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8745 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8934 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8999 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9031 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9051 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10163 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10175 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10198 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10205 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10222 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10226 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10227 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10239 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10250 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10312 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10351 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10469 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10511 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10518 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10519 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10532 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10533 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10534 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10540 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10566 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10574 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10640 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10682 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10691 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10700 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10709 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10719 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10733 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10749 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10754 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10766 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10767 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10768 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10770 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10773 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10780 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10792 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10793 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10795 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10804 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10807 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10818 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10819 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10836 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10851 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10865 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10866 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10868 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10915 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10933 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10941 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10962 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10963 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10974 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10987 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11021 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11035 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11189 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11198 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11216 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11225 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11246 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11252 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11273 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11279 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11289 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11304 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11336 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11341 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11380 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11409 | 17 | — | 0150-a-line-of-the.js |
| panel | 11428 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11473 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11540 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11548 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11569 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11574 | 14 | — | 0160-examples.js |
| runStarter | 11588 | 6 | nextOpts | 0160-examples.js |
| useExample | 11738 | 5 | — | 0160-examples.js |
| openExamples | 11743 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11777 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11812 | 7 | — | 0170-catalogs.js |
| catName | 11856 | 1 | — | 0170-catalogs.js |
| openCatalog | 11975 | 73 | — | 0170-catalogs.js |
| catalogRow | 12048 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12081 | 11 | — | 0170-catalogs.js |
| useItem | 12092 | 5 | — | 0170-catalogs.js |
| unitText | 12134 | 5 | — | 0170-catalogs.js |
| loadSugData | 12139 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12146 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12174 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12190 | 15 | — | 0170-catalogs.js |
| unitsIn | 12207 | 14 | — | 0170-catalogs.js |
| unitNote | 12221 | 1 | — | 0170-catalogs.js |
| conversionChips | 12223 | 13 | — | 0170-catalogs.js |
| nameChips | 12238 | 40 | — | 0170-catalogs.js |
| unitCategory | 12279 | 4 | — | 0170-catalogs.js |
| showSuggest | 12283 | 11 | — | 0170-catalogs.js |
| applySuggest | 12295 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12316 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12358 | 62 | — | 0170-catalogs.js |
| argContext | 12425 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12443 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12479 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12507 | 1 | — | 0180-plot.js |
| topParts | 12509 | 12 | — | 0180-plot.js |
| topEquals | 12522 | 9 | — | 0180-plot.js |
| lineItems | 12534 | 28 | — | 0180-plot.js |
| equal2dKey | 12566 | 1 | — | 0180-plot.js |
| equal2dFor | 12567 | 9 | — | 0180-plot.js |
| plotItems | 12576 | 7 | — | 0180-plot.js |
| itemDefines | 12586 | 1 | — | 0180-plot.js |
| boxKind | 12600 | 1 | — | 0180-plot.js |
| tRange | 12602 | 1 | — | 0180-plot.js |
| sampleCurve | 12604 | 27 | — | 0180-plot.js |
| marchCells | 12633 | 48 | — | 0180-plot.js |
| gridAxis | 12681 | 1 | — | 0180-plot.js |
| computeImplicit | 12683 | 50 | — | 0180-plot.js |
| implicitWindow | 12734 | 8 | — | 0180-plot.js |
| shownExpr | 12745 | 1 | — | 0180-plot.js |
| setItems | 12746 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12786 | 1 | — | 0190-sliders.js |
| sliderLetters | 12788 | 13 | — | 0190-sliders.js |
| withSliders | 12802 | 4 | — | 0190-sliders.js |
| sliderOf | 12809 | 9 | — | 0190-sliders.js |
| sliderSet | 12818 | 5 | — | 0190-sliders.js |
| sliderNum | 12824 | 5 | — | 0190-sliders.js |
| sliderValues | 12829 | 5 | — | 0190-sliders.js |
| sliderShown | 12834 | 1 | — | 0190-sliders.js |
| sliderBox | 12837 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12963 | 22 | — | 0190-sliders.js |
| sliderGif | 12987 | 39 | — | 0190-sliders.js |
| frameWithBand | 13027 | 12 | — | 0190-sliders.js |
| closedCurve | 13041 | 6 | — | 0190-sliders.js |
| selfCrossings | 13053 | 35 | — | 0190-sliders.js |
| crossesItself | 13088 | 38 | — | 0190-sliders.js |
| overlapShare | 13129 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13165 | 1 | — | 0190-sliders.js |
| curveValue | 13166 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13180 | 23 | — | 0190-sliders.js |
| computeCurves | 13203 | 9 | — | 0190-sliders.js |
| curvesBox | 13213 | 8 | — | 0190-sliders.js |
| drawCurves | 13221 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13241 | 10 | — | 0190-sliders.js |
| openPlot | 13251 | 197 | — | 0190-sliders.js |
| openPlotWith | 13456 | 30 | — | 0190-sliders.js |
| askEngine | 13492 | 4 | — | 0190-sliders.js |
| numValue | 13500 | 4 | — | 0190-sliders.js |
| exactText | 13505 | 4 | — | 0190-sliders.js |
| applyPending | 13510 | 45 | — | 0190-sliders.js |
| compute | 13555 | 92 | — | 0190-sliders.js |
| autoView | 13647 | 50 | — | 0190-sliders.js |
| ctlRoom | 13698 | 4 | — | 0190-sliders.js |
| withoutRoom | 13703 | 5 | — | 0190-sliders.js |
| gifRoom | 13709 | 5 | — | 0190-sliders.js |
| niceStep | 13714 | 6 | — | 0190-sliders.js |
| engineNum | 13721 | 3 | — | 0190-sliders.js |
| fmt | 13725 | 7 | — | 0190-sliders.js |
| gridValues | 13734 | 8 | — | 0190-sliders.js |
| viewOk | 13743 | 4 | — | 0190-sliders.js |
| draw | 13747 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13858 | 27 | — | 0190-sliders.js |
| shortValue | 13887 | 10 | — | 0190-sliders.js |
| zoom | 13897 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13928 | 134 | — | 0190-sliders.js |
| showPoint | 14062 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14088 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14137 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14138 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14143 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14159 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14163 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14164 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14179 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14206 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14216 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14237 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14289 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14293 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14294 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14296 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14305 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14316 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14327 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14338 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14362 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14375 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14396 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14403 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14410 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14429 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14447 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14449 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14462 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14489 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14491 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14496 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14517 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14519 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14538 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14561 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14567 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14575 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14594 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14625 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14637 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14650 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14652 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14657 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14663 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14664 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14666 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14667 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14674 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14692 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14719 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14787 | 56 | — | 0230-area.js |
| syncAreaBox | 14844 | 8 | — | 0230-area.js |
| setAreaOpen | 14854 | 11 | — | 0230-area.js |
| revToggled | 14867 | 11 | — | 0230-area.js |
| revFailed | 14886 | 6 | — | 0230-area.js |
| revLit | 14892 | 1 | — | 0230-area.js |
| revTo3d | 14893 | 25 | — | 0230-area.js |
| revHint | 14920 | 13 | — | 0230-area.js |
| revReady | 14935 | 7 | — | 0230-area.js |
| buildShapes | 14946 | 27 | — | 0230-area.js |
| buildShapes2d | 14973 | 1 | — | 0230-area.js |
| drawShape2d | 14976 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14987 | 19 | — | 0230-area.js |
| areaG | 15006 | 1 | — | 0230-area.js |
| areaTyped | 15010 | 1 | — | 0230-area.js |
| areaPairChanged | 15011 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15078 | 16 | — | 0230-area.js |
| findCrossings | 15098 | 34 | — | 0230-area.js |
| crossingsOver | 15135 | 12 | — | 0230-area.js |
| niceNumber | 15149 | 14 | — | 0230-area.js |
| short | 15163 | 1 | — | 0230-area.js |
| numberPart | 15165 | 4 | — | 0230-area.js |
| splitRoots | 15170 | 8 | — | 0230-area.js |
| computeArea | 15181 | 10 | — | 0230-area.js |
| areaKey | 15192 | 4 | — | 0230-area.js |
| showAreaMode | 15196 | 7 | — | 0230-area.js |
| setAreaMode | 15203 | 11 | — | 0230-area.js |
| revealArea | 15215 | 9 | — | 0230-area.js |
| computeAreaOnly | 15225 | 75 | — | 0230-area.js |
| seriesY | 15302 | 11 | — | 0230-area.js |
| drawArea | 15313 | 88 | — | 0230-area.js |
| fmtK | 15402 | 5 | — | 0230-area.js |
| revState | 15408 | 4 | — | 0230-area.js |
| revUndoable | 15412 | 12 | — | 0230-area.js |
| revRestore | 15424 | 7 | — | 0230-area.js |
| revOpen | 15432 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15451 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15452 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15454 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15459 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15471 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15474 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15488 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15522 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15529 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15537 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15557 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15567 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15571 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15626 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15628 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15766 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15793 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15873 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16017 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16049 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16062 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16078 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16079 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16081 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16093 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16106 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16113 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16117 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16128 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16334 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16351 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16517 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16535 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16538 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16562 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16582 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16589 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16614 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16627 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16693 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16807 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16842 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16855 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16885 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16907 | 1 | — | 0260-volume.js |
| shapeTo3d | 16909 | 7 | — | 0260-volume.js |
| buildVolume3d | 16916 | 143 | — | 0260-volume.js |
| volumeAuto | 17061 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17073 | 6 | — | 0260-volume.js |
| drawSphere | 17081 | 25 | — | 0260-volume.js |
| clearVolume | 17107 | 8 | — | 0260-volume.js |
| setVolumeShade | 17117 | 15 | — | 0260-volume.js |
| solidNow | 17140 | 7 | — | 0260-volume.js |
| showSolidValues | 17147 | 17 | — | 0260-volume.js |
| solidRefresh | 17165 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17170 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17177 | 30 | — | 0260-volume.js |
| volumeSetup | 17208 | 10 | — | 0260-volume.js |
| realRegion | 17228 | 10 | — | 0260-volume.js |
| findRealRegion | 17238 | 58 | — | 0260-volume.js |
| signChanges | 17297 | 9 | — | 0260-volume.js |
| polar | 17306 | 1 | — | 0260-volume.js |
| regionExpr | 17309 | 6 | — | 0260-volume.js |
| regionNumeric | 17317 | 10 | — | 0260-volume.js |
| regionDigits | 17328 | 1 | — | 0260-volume.js |
| regionExact | 17334 | 1 | — | 0260-volume.js |
| regionIntegral | 17337 | 9 | — | 0260-volume.js |
| aboutValue | 17347 | 1 | — | 0260-volume.js |
| computeVolume | 17350 | 32 | — | 0260-volume.js |
| encOffer | 17385 | 9 | — | 0260-volume.js |
| computeSurface | 17396 | 64 | — | 0260-volume.js |
| encD | 17483 | 1 | — | 0260-volume.js |
| encGrid | 17485 | 5 | — | 0260-volume.js |
| encParts | 17491 | 22 | — | 0260-volume.js |
| encEdge | 17515 | 14 | — | 0260-volume.js |
| nearSimples | 17530 | 12 | — | 0260-volume.js |
| nearSimple | 17542 | 1 | — | 0260-volume.js |
| shiftSq | 17544 | 1 | — | 0260-volume.js |
| encValues | 17546 | 1 | — | 0260-volume.js |
| encRound | 17548 | 39 | — | 0260-volume.js |
| encRect | 17589 | 33 | — | 0260-volume.js |
| encSum | 17624 | 28 | — | 0260-volume.js |
| encNumeric | 17654 | 6 | — | 0260-volume.js |
| encText | 17661 | 12 | — | 0260-volume.js |
| encExpr | 17675 | 13 | — | 0260-volume.js |
| encIntegral | 17690 | 20 | — | 0260-volume.js |
| encRegion | 17713 | 34 | — | 0260-volume.js |
| computeEnclosed | 17748 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17838 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17839 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17853 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17870 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17872 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17971 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18043 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18060 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18060 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18062 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18069 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18084 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18092 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18098 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18132 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18142 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18154 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18238 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18244 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18262 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18335 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18337 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18346 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18371 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18402 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18468 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18488 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18501 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18512 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18513 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18519 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18569 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18570 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18576 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18600 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18609 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18640 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18647 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18650 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18657 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18675 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18679 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18702 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18709 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18714 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18715 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18898 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18911 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18961 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18969 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18985 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19019 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19037 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19038 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19045 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19051 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19063 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19068 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19083 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19102 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19123 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19173 | 10 | — | 0290-3d-plot-1.js |
| labText | 19184 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19187 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19188 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19199 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19214 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19219 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19238 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19253 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19282 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19284 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19286 | 1 | — | 0290-3d-plot-1.js |
| digits | 19288 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19298 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19302 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19309 | 29 | — | 0290-3d-plot-1.js |
| digText | 19339 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19348 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19350 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19352 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19356 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19368 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19448 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19457 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19473 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19480 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19649 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19676 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19705 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19726 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19738 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19751 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19764 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19824 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19827 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19856 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19934 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19965 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20007 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20053 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20060 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20066 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20075 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20080 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20086 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20087 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20088 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20092 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20093 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20094 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20102 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20154 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20178 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20235 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20265 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20296 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20320 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20327 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20382 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20389 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20600 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20619 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20662 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20665 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20666 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20668 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20672 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20678 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20793 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20841 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20861 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20996 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21009 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21066 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21187 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21352 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21395 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21595 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21616 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21618 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21629 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21648 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21679 | 1 | — | 0310-3d-plot-3.js |
| pp | 21681 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21684 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21691 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21701 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21708 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21746 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21786 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21794 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21801 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21831 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21833 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21840 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21857 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21871 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21946 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22061 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22131 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22160 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22213 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22238 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22297 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22309 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22561 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22565 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23348 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23361 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23382 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23413 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23633 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23634 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23636 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23645 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23646 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23648 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23651 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23652 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23658 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23669 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23670 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23683 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23716 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23730 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23750 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23773 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23797 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23818 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23833 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23853 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23878 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23888 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23911 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23940 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24464 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24470 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24472 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24491 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24549 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24553 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24559 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24567 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24579 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24781 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24784 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24787 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24788 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24789 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24815 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24822 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24834 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24843 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24863 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24886 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24892 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24896 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24915 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24953 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24997 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25031 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25033 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25034 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25040 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25042 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25054 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25067 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25079 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25090 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25109 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25122 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25144 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25151 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25163 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25168 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25213 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25241 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25256 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25293 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25361 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25572 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25597 | 14 | — | 0380-user-definitions.js |
| noteNames | 25612 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25628 | 26 | — | 0380-user-definitions.js |
| renameDef | 25658 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25667 | 1 | — | 0380-user-definitions.js |
| openDefs | 25668 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25815 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25823 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25842 | 9 | — | 0390-exchange-rates.js |
| openRates | 25851 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25885 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25895 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25896 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25905 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25916 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25926 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25970 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25991 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26003 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26016 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26029 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26030 | 28 | — | 0400-history-search-selection.js |
| selKey | 26063 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26064 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26088 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26113 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26121 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26149 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26157 | 12 | — | 0400-history-search-selection.js |
| selMore | 26169 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26242 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26247 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26259 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26260 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26276 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26285 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26310 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26335 | 12 | — | 0410-memory-keys.js |
| showMemory | 26347 | 6 | — | 0410-memory-keys.js |
| memOp | 26359 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26376 | 3 | — | 0410-memory-keys.js |
| memAdd | 26379 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26429 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26446 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26456 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26462 | 5 | — | 0420-what-is-new.js |
| closeNews | 26469 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26470 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26515 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26538 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26539 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26542 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26553 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26555 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26584 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26594 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26599 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26608 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26658 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26660 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26676 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26685 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26694 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26712 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26734 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26752 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26761 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26778 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26781 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26787 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26796 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26806 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26817 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26840 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26861 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26862 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26876 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26882 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26888 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26903 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27007 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27014 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27042 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27048 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27057 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27064 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27073 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27078 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27083 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27084 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27085 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27094 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27099 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27110 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27117 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27141 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27144 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27161 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27192 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27199 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27202 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27205 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27209 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27220 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27239 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27457 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27475 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27477 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27485 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27488 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27497 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27504 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27511 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27539 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27540 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27544 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27556 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27570 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27632 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27665 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27754 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27767 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27800 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27863 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27865 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27901 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27908 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27910 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27911 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27913 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27913 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27914 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27916 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27918 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27919 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27922 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27926 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27926 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27928 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27929 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27930 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27932 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27934 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27947 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27953 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27956 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27957 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27961 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28022 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28032 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28042 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28145 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28220 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28270 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28343 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28383 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28388 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28394 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28452 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28459 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28461 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28481 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28482 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28483 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28485 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28488 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28489 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28535 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28550 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28554 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28560 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28566 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28612 | 1 | — | 0450-conversion.js |
| fuelFrom | 28613 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28616 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28635 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28637 | 5 | — | 0460-statistics-1.js |
| statNum | 28643 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28658 | 5 | — | 0460-statistics-1.js |
| statVal | 28667 | 4 | — | 0460-statistics-1.js |
| statPlain | 28679 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28690 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28702 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28714 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28727 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28734 | 4 | — | 0460-statistics-1.js |
| statMedian | 28744 | 1 | — | 0460-statistics-1.js |
| statSum | 28748 | 5 | — | 0460-statistics-1.js |
| statOne | 28754 | 17 | — | 0460-statistics-1.js |
| allSame | 28774 | 1 | — | 0460-statistics-1.js |
| statLine | 28777 | 17 | — | 0460-statistics-1.js |
| statR2 | 28796 | 10 | — | 0460-statistics-1.js |
| statModels | 28807 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28926 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28936 | 14 | — | 0460-statistics-1.js |
| slipKey | 28978 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28980 | 155 | — | 0460-statistics-1.js |
| importDecode | 29150 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29167 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29188 | 7 | — | 0460-statistics-1.js |
| importParse | 29196 | 33 | — | 0460-statistics-1.js |
| importFailText | 29229 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29240 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29255 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29330 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29354 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29360 | 2 | — | 0460-statistics-1.js |
| noteWord | 29364 | 1 | — | 0460-statistics-1.js |
| noteUses | 29366 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29380 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30050 | 9 | — | 0460-statistics-1.js |
| DISTS | 30060 | 7 | — | 0460-statistics-1.js |
| distCheck | 30069 | 7 | — | 0460-statistics-1.js |
| distPdf | 30077 | 14 | — | 0460-statistics-1.js |
| distMoments | 30112 | 7 | — | 0470-statistics-2.js |
| distRange | 30119 | 8 | — | 0470-statistics-2.js |
| distExpr | 30133 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30150 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30193 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30221 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30237 | 8 | — | 0470-statistics-2.js |
| tickNum | 30245 | 1 | — | 0470-statistics-2.js |
| binStep | 30249 | 10 | — | 0470-statistics-2.js |
| statPoly | 30260 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30281 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30283 | 1 | — | 0470-statistics-2.js |
| statsNow | 30289 | 1 | — | 0470-statistics-2.js |
| statsWith | 30296 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30308 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30331 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30345 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31082 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31447 | 1 | — | 0480-tools-1.js |
| toolMatches | 31448 | 6 | — | 0480-tools-1.js |
| toolTexts | 31459 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31472 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31481 | 4 | — | 0480-tools-1.js |
| toolMoment | 31490 | 1 | — | 0480-tools-1.js |
| toolCopy | 31491 | 1 | — | 0480-tools-1.js |
| toolKeep | 31492 | 1 | — | 0480-tools-1.js |
| toolMemo | 31494 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31495 | 1 | — | 0480-tools-1.js |
| itApi | 31496 | 8 | — | 0480-tools-1.js |
| loadCAD | 31505 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31511 | 4 | — | 0480-tools-1.js |
| cadApi | 31515 | 12 | — | 0480-tools-1.js |
| openCAD | 31527 | 4 | — | 0480-tools-1.js |
| pickCad | 31533 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31558 | 8 | — | 0480-tools-1.js |
| cadArrived | 31566 | 26 | — | 0480-tools-1.js |
| loadAR | 31593 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31596 | 4 | — | 0480-tools-1.js |
| arApi | 31602 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31609 | 3 | — | 0480-tools-1.js |
| loadTech | 31615 | 4 | — | 0480-tools-1.js |
| jsonOf | 31619 | 1 | — | 0480-tools-1.js |
| techApi | 31620 | 23 | — | 0480-tools-1.js |
| openTech | 31643 | 3 | — | 0480-tools-1.js |
| addToolLine | 31648 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31662 | 1 | — | 0480-tools-1.js |
| itKindOf | 31667 | 15 | — | 0480-tools-1.js |
| itWork | 31682 | 4 | — | 0480-tools-1.js |
| itPreview | 31687 | 8 | — | 0480-tools-1.js |
| itCommit | 31696 | 8 | — | 0480-tools-1.js |
| updateItBand | 31707 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31723 | 3 | — | 0480-tools-1.js |
| useTool | 31726 | 11 | — | 0480-tools-1.js |
| toolRow | 31737 | 5 | — | 0480-tools-1.js |
| openTools | 31742 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31808 | 2 | — | 0480-tools-1.js |
| PV | 31811 | 23 | — | 0480-tools-1.js |
| PHYS | 31836 | 144 | — | 0480-tools-1.js |
| sigDigits | 31981 | 8 | — | 0480-tools-1.js |
| sigRound | 31991 | 13 | — | 0480-tools-1.js |
| unitShow | 32005 | 1 | — | 0480-tools-1.js |
| supNum | 32006 | 1 | — | 0480-tools-1.js |
| unitDim | 32009 | 8 | — | 0480-tools-1.js |
| physValue | 32019 | 11 | — | 0480-tools-1.js |
| physParse | 32031 | 6 | — | 0480-tools-1.js |
| physSolve | 32038 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32078 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32279 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32280 | 1 | — | 0480-tools-1.js |
| prRng | 32283 | 5 | — | 0480-tools-1.js |
| prGcd | 32288 | 1 | — | 0480-tools-1.js |
| prQ | 32289 | 1 | — | 0480-tools-1.js |
| prQtext | 32290 | 1 | — | 0480-tools-1.js |
| prPoly | 32293 | 9 | — | 0480-tools-1.js |
| prMake | 32303 | 75 | — | 0480-tools-1.js |
| prSteps | 32379 | 1 | — | 0480-tools-1.js |
| prAsk | 32380 | 6 | — | 0480-tools-1.js |
| prAnswer | 32387 | 8 | — | 0480-tools-1.js |
| prParts | 32396 | 7 | — | 0480-tools-1.js |
| prJudge | 32404 | 23 | — | 0480-tools-1.js |
| prHint | 32428 | 11 | — | 0480-tools-1.js |
| prRedo | 32439 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32440 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32441 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32445 | 2 | — | 0480-tools-1.js |
| prIsIT | 32447 | 1 | — | 0480-tools-1.js |
| prSub | 32448 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32449 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32450 | 76 | — | 0480-tools-1.js |
| prAskIT | 32526 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32552 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32564 | 18 | — | 0480-tools-1.js |
| prHintIT | 32583 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32611 | 32 | — | 0480-tools-1.js |
| itGoName | 32759 | 6 | — | 0490-tools-2.js |
| itGo | 32765 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32770 | 23 | — | 0490-tools-2.js |
| openITIndex | 32793 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32807 | 13 | — | 0490-tools-2.js |
| prPrint | 32820 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32830 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32940 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33024 | 1 | — | 0490-tools-2.js |
| cardOf | 33033 | 1 | — | 0490-tools-2.js |
| levelName | 33034 | 1 | — | 0490-tools-2.js |
| openLearn | 33035 | 30 | — | 0490-tools-2.js |
| cardGraph | 33066 | 34 | — | 0490-tools-2.js |
| cardExample | 33103 | 18 | — | 0490-tools-2.js |
| cardSection | 33121 | 1 | — | 0490-tools-2.js |
| symLearned | 33138 | 1 | — | 0490-tools-2.js |
| symDictInto | 33139 | 26 | — | 0490-tools-2.js |
| symExample | 33167 | 5 | — | 0490-tools-2.js |
| symSlider | 33173 | 25 | — | 0490-tools-2.js |
| openSymCard | 33199 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33226 | 33 | — | 0490-tools-2.js |
| openCard | 33260 | 34 | — | 0490-tools-2.js |
| autoArgs | 33295 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33305 | 27 | — | 0490-tools-2.js |
| keyWhere | 33336 | 8 | — | 0490-tools-2.js |
| howShown | 33344 | 1 | — | 0490-tools-2.js |
| howGo | 33345 | 1 | — | 0490-tools-2.js |
| howRow | 33346 | 9 | — | 0490-tools-2.js |
| cardForLine | 33356 | 24 | — | 0490-tools-2.js |
| cardKeys | 33381 | 1 | — | 0490-tools-2.js |
| cardHow | 33386 | 7 | — | 0490-tools-2.js |
| lsE | 33394 | 1 | — | 0490-tools-2.js |
| lsS | 33395 | 1 | — | 0490-tools-2.js |
| lessonFill | 33406 | 10 | — | 0490-tools-2.js |
| prHow | 33417 | 1 | — | 0490-tools-2.js |
| unitSheet | 33420 | 10 | — | 0490-tools-2.js |
| newestLine | 33433 | 1 | — | 0490-tools-2.js |
| openToolId | 33434 | 1 | — | 0490-tools-2.js |
| open3dTry | 33435 | 7 | — | 0490-tools-2.js |
| needLine | 33442 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33443 | 36 | — | 0490-tools-2.js |
| openAppCard | 33479 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33498 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33503 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33511 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33523 | 8 | — | 0500-lists.js |
| openLists | 33531 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33541 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33600 | 2 | — | 0510-result-actions.js |
| copyActs | 33602 | 1 | — | 0510-result-actions.js |
| valueSheet | 33603 | 6 | — | 0510-result-actions.js |
| resultSheet | 33611 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33625 | 7 | — | 0510-result-actions.js |
| keepResult | 33637 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33804 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34006 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34043 | 10 | — | 0520-settings.js |
| fitBar | 34059 | 8 | — | 0520-settings.js |
| fitEntry | 34077 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34093 | 10 | — | 0520-settings.js |
| precisionSheet | 34104 | 14 | — | 0520-settings.js |
| cycle | 34118 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34144 | 5 | — | 0530-about.js |
| shareApp | 34150 | 6 | — | 0530-about.js |
| sendFeedback | 34158 | 9 | — | 0530-about.js |
| openAbout | 34167 | 51 | — | 0530-about.js |
| loadLicenses | 34219 | 10 | — | 0530-about.js |
| openLicenses | 34229 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34259 | 1 | — | 0540-pro.js |
| proPrompt | 34265 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34302 | 5 | — | 0540-pro.js |
| openTerms | 34310 | 1 | — | 0540-pro.js |
| cautionLine | 34316 | 4 | — | 0540-pro.js |
| joinSentences | 34321 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34326 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34338 | 1 | — | 0540-pro.js |
| PRO_LINE | 34340 | 24 | — | 0540-pro.js |
| PRO_INFO | 34365 | 32 | — | 0540-pro.js |
| proFeatures | 34401 | 7 | — | 0540-pro.js |
| proIco | 34431 | 6 | — | 0540-pro.js |
| freeFeatures | 34438 | 6 | — | 0540-pro.js |
| openPro | 34444 | 7 | — | 0540-pro.js |
| proStrip | 34455 | 18 | — | 0540-pro.js |
| fillPro | 34473 | 78 | — | 0540-pro.js |
| buyPro | 34551 | 4 | — | 0540-pro.js |
| restorePro | 34555 | 5 | — | 0540-pro.js |
| proChanged | 34561 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34577 | 30 | — | 0550-export.js |
| plainNumber | 34612 | 4 | — | 0550-export.js |
| clearHistImport | 34624 | 4 | histImport | 0550-export.js |
| importHistory | 34628 | 6 | histImport | 0550-export.js |
| csvContext | 34649 | 6 | — | 0550-export.js |
| readContext | 34655 | 13 | — | 0550-export.js |
| mapSnapshot | 34668 | 1 | — | 0550-export.js |
| fitFormOk | 34673 | 1 | — | 0550-export.js |
| histArith | 34679 | 28 | — | 0550-export.js |
| histValueOk | 34707 | 1 | — | 0550-export.js |
| histDec | 34715 | 1 | — | 0550-export.js |
| histKindCell | 34723 | 1 | — | 0550-export.js |
| histValueCell | 34730 | 1 | — | 0550-export.js |
| histSolFits | 34733 | 9 | — | 0550-export.js |
| histValueFits | 34745 | 21 | — | 0550-export.js |
| histToolFromFile | 34770 | 15 | — | 0550-export.js |
| histKeyExpr | 34786 | 1 | — | 0550-export.js |
| histFromComma | 34788 | 7 | — | 0550-export.js |
| histFromFile | 34799 | 6 | — | 0550-export.js |
| histExprFromFile | 34808 | 4 | — | 0550-export.js |
| histMinute | 34814 | 1 | — | 0550-export.js |
| histFileSame | 34827 | 23 | — | 0550-export.js |
| histAnswerKey | 34853 | 6 | — | 0550-export.js |
| histSameLine | 34862 | 2 | — | 0550-export.js |
| renumberRead | 34868 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34883 | 6 | — | 0550-export.js |
| parseHistoryFile | 34890 | 91 | — | 0550-export.js |
| histCsvKey | 35006 | 1 | — | 0550-export.js |
| readHistoryFile | 35015 | 85 | histPinned | 0550-export.js |
| historyFileText | 35104 | 1 | — | 0550-export.js |
| exportHistory | 35107 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35138 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35143 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35151 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35161 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35167 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35176 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35194 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35224 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35247 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35254 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35289 | 7 | — | 0570-back-pause.js |
| resetKeys | 35300 | 5 | — | 0570-back-pause.js |
| resetSheet | 35305 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35330 | 12 | — | 0570-back-pause.js |
| undoReady | 35344 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35348 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35350 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35353 | 6 | — | 0570-back-pause.js |
| resetAll | 35359 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35389 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35398 | 23 | — | 0570-back-pause.js |
| defsOf | 35421 | 1 | — | 0570-back-pause.js |
| namesGone | 35423 | 10 | — | 0570-back-pause.js |
| putBackLater | 35435 | 7 | — | 0570-back-pause.js |
| resetUndo | 35442 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35503 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35512 | 4 | — | 0570-back-pause.js |
| plainObj | 35516 | 1 | — | 0570-back-pause.js |
| keptInner | 35518 | 1 | — | 0570-back-pause.js |
| nameOk | 35520 | 1 | — | 0570-back-pause.js |
| textOk | 35521 | 1 | — | 0570-back-pause.js |
| defVarOk | 35522 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35523 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35526 | 2 | — | 0570-back-pause.js |
| backupValue | 35529 | 56 | — | 0570-back-pause.js |
| backupCheck | 35588 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35637 | 4 | — | 0570-back-pause.js |
| utf8Size | 35662 | 10 | — | 0570-back-pause.js |
| megabytes | 35672 | 1 | — | 0570-back-pause.js |
| groupedInt | 35673 | 1 | — | 0570-back-pause.js |
| backupOver | 35675 | 35 | — | 0570-back-pause.js |
| backupData | 35711 | 24 | — | 0570-back-pause.js |
| backupExport | 35735 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35772 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35786 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35804 | 13 | — | 0570-back-pause.js |
| backupArrived | 35818 | 7 | — | 0570-back-pause.js |
| backupSheet | 35826 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35856 | 1 | — | 0570-back-pause.js |
| defineEach | 35858 | 12 | — | 0570-back-pause.js |
| backupApply | 35870 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35919 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35920 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35953 | 3 | — | 0580-boot.js |
| activeSkin | 35956 | 1 | — | 0580-boot.js |
| skinFace | 35958 | 6 | — | 0580-boot.js |
| openSettingAt | 35965 | 8 | — | 0580-boot.js |
| openThemes | 35974 | 5 | — | 0580-boot.js |
| closeSkinTip | 35984 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35985 | 21 | skinTip | 0580-boot.js |
| tellBars | 36009 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36019 | 7 | — | 0580-boot.js |
| addKeyHint | 36027 | 4 | — | 0580-boot.js |
| syncKeyHints | 36031 | 6 | — | 0580-boot.js |
| fitKeyHints | 36039 | 13 | — | 0580-boot.js |
| applyTheme | 36053 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36084 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36108 | 20 | — | 0580-boot.js |
| chooseLanguage | 36131 | 5 | — | 0580-boot.js |
| langAutoLabel | 36137 | 5 | — | 0580-boot.js |
| langAutoNote | 36142 | 1 | — | 0580-boot.js |
| setLanguage | 36143 | 25 | — | 0580-boot.js |
| boot | 36192 | 28 | — | 0580-boot.js |
| startupMark | 36225 | 8 | — | 0580-boot.js |
| startEngine | 36233 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
