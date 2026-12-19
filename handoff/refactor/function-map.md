# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,131、ページの関数の一番上の関数 1,490、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21510 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28707 | 681 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 27848 | 643 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22883 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21254 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4684 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25841 | 210 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24275 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15110 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 31905 | 198 | settings | 0520-settings.js |
| liquidPaint | 20340 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 8110 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openProfileTool | 23502 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 30348 | 185 | tools | 0480-tools-1.js |
| surfacePaint | 19334 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12361 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17673 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15333 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18430 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20132 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29388 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27453 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24552 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30106 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15896 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14857 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14613 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 12988 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19806 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4152 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10369 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1294 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2242 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26068 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1193 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9841 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1301 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1748 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1983 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24726 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7278 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2207 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24832 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27726 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1298 | 43 | 2 | keepLine, releaseKept |
| histSel | 1274 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1303 | 7 | 2 | liveCell, liveCellOff |
| page | 1583 | 7 | 2 | setPage, settingsChanged |
| sugData | 11254 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33759 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1274 | 4 | 2 | closeNews, showNews |
| fromBand | 1304 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 441 | 3 | 2 | ansAgain, ansBack |
| committing | 4661 | 3 | 2 | commit, commitWork |
| skinTip | 33824 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1274 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1303 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1374 | 2 | 2 | autoFold, foldKeys |
| stopping | 4661 | 2 | 2 | commit, commitWork |
| refitT | 562 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 624 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1274 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1302 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4661 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10700 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11254 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11254 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32683 | 1 | 2 | clearHistImport, importHistory |
| S | 594 | 79 | 1 | openSettings |
| NF | 664 | 46 | 1 | applyNumFmt |
| commaMode | 664 | 36 | 1 | applyNumFmt |
| engineReady | 2755 | 11 | 1 | startEngine |
| ansNos | 1209 | 8 | 1 | setAnsNos |
| PRO | 810 | 6 | 1 | proChanged |
| keysFolded | 1792 | 6 | 1 | foldKeys |
| dualKeys | 1748 | 5 | 1 | applyDualKeys |
| histTouching | 1317 | 4 | 1 | histTouchEnd |
| rpnKeys | 1701 | 4 | 1 | buildKeypad |
| digitsSeen | 25362 | 4 | 1 | digitsMark |
| histReveal | 1307 | 3 | 1 | revealHistLine |
| pinch | 1434 | 3 | 1 | bindPinch |
| olderJob | 7278 | 3 | 1 | renderHistory |
| engineName | 32202 | 3 | 1 | startEngine |
| toastTimer | 282 | 2 | 1 | toast |
| ansFromPage | 451 | 2 | 1 | setAnsFromPage |
| memory | 1276 | 2 | 1 | memOp |
| liveRes | 1302 | 2 | 1 | showPreview |
| progEl | 1920 | 2 | 1 | progBand |
| previewTimer | 2755 | 2 | 1 | exprChanged |
| busyTimer | 4661 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 267 | 1 | — | 0020-helpers.js |
| trf | 270 | 1 | — | 0020-helpers.js |
| debounce | 275 | 1 | — | 0020-helpers.js |
| vibrate | 276 | 1 | — | 0020-helpers.js |
| own | 280 | 1 | — | 0020-helpers.js |
| toast | 285 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 298 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 303 | 4 | — | 0020-helpers.js |
| copyText | 309 | 4 | — | 0020-helpers.js |
| openUrl | 313 | 4 | — | 0020-helpers.js |
| manualLang | 327 | 1 | — | 0020-helpers.js |
| manualUrl | 328 | 1 | — | 0020-helpers.js |
| manualPdf | 329 | 1 | — | 0020-helpers.js |
| loadManual | 330 | 11 | — | 0020-helpers.js |
| openManualWeb | 342 | 4 | — | 0020-helpers.js |
| openManual | 347 | 13 | — | 0020-helpers.js |
| renderManual | 360 | 32 | — | 0020-helpers.js |
| manualGo | 392 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 457 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 540 | 1 | — | 0040-settings.js |
| clampText | 541 | 1 | — | 0040-settings.js |
| textFactor | 542 | 1 | — | 0040-settings.js |
| textScale | 543 | 1 | — | 0040-settings.js |
| histScale | 544 | 1 | — | 0040-settings.js |
| wrapMode | 552 | 1 | — | 0040-settings.js |
| wrapChars | 553 | 1 | — | 0040-settings.js |
| applyWrap | 554 | 5 | — | 0040-settings.js |
| applyTextSize | 563 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 579 | 5 | refitT | 0040-settings.js |
| setTextFactor | 586 | 8 | — | 0040-settings.js |
| saveSettings | 625 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 646 | 4 | — | 0050-number-format.js |
| localeFormat | 653 | 11 | — | 0050-number-format.js |
| groupLike | 671 | 14 | — | 0050-number-format.js |
| applyNumFmt | 686 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 705 | 13 | — | 0050-number-format.js |
| isDigit | 718 | 1 | — | 0050-number-format.js |
| ungroupDots | 724 | 4 | — | 0050-number-format.js |
| toInternal | 728 | 10 | — | 0050-number-format.js |
| toDisplay | 739 | 8 | — | 0050-number-format.js |
| mathSource | 750 | 13 | — | 0050-number-format.js |
| commaMath | 764 | 17 | — | 0050-number-format.js |
| decSign | 782 | 1 | — | 0050-number-format.js |
| formatProblem | 784 | 14 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 811 | 8 | — | 0060-pro.js |
| proOffered | 819 | 1 | — | 0060-pro.js |
| hasPro | 820 | 1 | — | 0060-pro.js |
| proGate | 891 | 6 | — | 0060-pro.js |
| maxPrecision | 897 | 1 | — | 0060-pro.js |
| try3dLeft | 907 | 4 | — | 0060-pro.js |
| can3d | 911 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 913 | 1 | — | 0060-pro.js |
| may3d | 915 | 1 | — | 0060-pro.js |
| open3dOk | 917 | 6 | — | 0060-pro.js |
| startTry3d | 923 | 6 | — | 0060-pro.js |
| endTry3d | 930 | 7 | — | 0060-pro.js |
| showTry3d | 937 | 1 | — | 0060-pro.js |
| trycadLeft | 942 | 1 | — | 0060-pro.js |
| trycadMark | 946 | 1 | — | 0060-pro.js |
| trycadWasOn | 947 | 1 | — | 0060-pro.js |
| cadOk | 948 | 12 | — | 0060-pro.js |
| endTrycad | 960 | 6 | — | 0060-pro.js |
| left3d | 968 | 6 | — | 0060-pro.js |
| reviewApi | 998 | 4 | — | 0060-pro.js |
| reviewRec | 1002 | 1 | — | 0060-pro.js |
| installTime | 1010 | 6 | — | 0060-pro.js |
| reviewWhy | 1017 | 17 | — | 0060-pro.js |
| reviewMoment | 1035 | 6 | — | 0060-pro.js |
| askReview | 1041 | 6 | — | 0060-pro.js |
| reviewNote | 1047 | 1 | — | 0060-pro.js |
| noteUse | 1053 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1058 | 8 | — | 0060-pro.js |
| reviewDone | 1067 | 7 | — | 0060-pro.js |
| decimalsOnly | 1081 | 1 | — | 0060-pro.js |
| optsFor | 1082 | 4 | — | 0060-pro.js |
| addNotes | 1089 | 4 | — | 0060-pro.js |
| exactBeside | 1096 | 4 | — | 0060-pro.js |
| plainerForms | 1100 | 16 | — | 0060-pro.js |
| engineOpts | 1116 | 7 | — | 0060-pro.js |
| timeLimit | 1126 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1146 | 14 | — | 0070-history.js |
| histLineCheck | 1181 | 1 | — | 0070-history.js |
| numberLines | 1194 | 6 | histNo | 0070-history.js |
| ansSkip | 1208 | 1 | — | 0070-history.js |
| setAnsNos | 1217 | 4 | ansNos | 0070-history.js |
| ansOf | 1223 | 13 | — | 0070-history.js |
| ansFollowHistory | 1238 | 12 | — | 0070-history.js |
| ansNowIndex | 1251 | 6 | — | 0070-history.js |
| saveHistoryNow | 1264 | 1 | — | 0070-history.js |
| trimHistory | 1267 | 6 | — | 0070-history.js |
| clip | 1279 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1328 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1334 | 1 | — | 0080-elements-1.js |
| histUser | 1335 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1336 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1362 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1377 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1388 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1410 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1416 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1435 | 1 | — | 0080-elements-1.js |
| pinchApply | 1438 | 9 | — | 0080-elements-1.js |
| freezeLong | 1451 | 9 | — | 0080-elements-1.js |
| thawLong | 1460 | 1 | — | 0080-elements-1.js |
| bindPinch | 1461 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1569 | 1 | — | 0080-elements-1.js |
| makeKey | 1608 | 43 | — | 0080-elements-1.js |
| bindPress | 1654 | 26 | — | 0080-elements-1.js |
| openVarPop | 1683 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1697 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1702 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1750 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1773 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1774 | 12 | — | 0080-elements-1.js |
| foldKeys | 1793 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1809 | 35 | — | 0080-elements-1.js |
| setPage | 1844 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1857 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1870 | 9 | — | 0080-elements-1.js |
| progOn | 1890 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1891 | 4 | — | 0080-elements-1.js |
| progType | 1896 | 7 | — | 0080-elements-1.js |
| progInt | 1904 | 5 | — | 0080-elements-1.js |
| progParts | 1909 | 11 | — | 0080-elements-1.js |
| progBand | 1921 | 10 | progEl | 0080-elements-1.js |
| progSave | 1931 | 1 | — | 0080-elements-1.js |
| rpnClean | 1947 | 9 | — | 0080-elements-1.js |
| rpnItem | 1957 | 8 | — | 0080-elements-1.js |
| rpnLine | 1966 | 1 | — | 0080-elements-1.js |
| rpnFill | 1968 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1975 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1982 | 1 | — | 0080-elements-1.js |
| rpnSave | 1984 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1985 | 1 | — | 0080-elements-1.js |
| rpnKey | 1989 | 7 | — | 0080-elements-1.js |
| rpnArg | 1999 | 14 | — | 0080-elements-1.js |
| rpnWork | 2016 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2026 | 1 | — | 0080-elements-1.js |
| rpnTake | 2027 | 15 | — | 0080-elements-1.js |
| rpnOp | 2042 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2067 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2078 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2089 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2095 | 7 | — | 0080-elements-1.js |
| rpnShown | 2106 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2119 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2150 | 6 | — | 0080-elements-1.js |
| progRefresh | 2157 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2162 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2208 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2213 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2231 | 8 | — | 0080-elements-1.js |
| tgt | 2243 | 1 | — | 0080-elements-1.js |
| targetChanged | 2244 | 1 | — | 0080-elements-1.js |
| boxSelected | 2246 | 1 | — | 0080-elements-1.js |
| insert | 2247 | 32 | — | 0080-elements-1.js |
| naturalKey | 2284 | 17 | — | 0080-elements-1.js |
| naturalMove | 2303 | 11 | — | 0080-elements-1.js |
| mlOn | 2321 | 1 | — | 0080-elements-1.js |
| mlLoad | 2322 | 10 | — | 0080-elements-1.js |
| mlSetup | 2333 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2362 | 1 | — | 0080-elements-1.js |
| mlFromField | 2365 | 12 | — | 0080-elements-1.js |
| mlChanged | 2378 | 12 | — | 0080-elements-1.js |
| mlTidy | 2393 | 5 | — | 0080-elements-1.js |
| mlWords | 2399 | 5 | — | 0080-elements-1.js |
| mlTeX | 2409 | 15 | — | 0080-elements-1.js |
| mlInsert | 2425 | 11 | — | 0080-elements-1.js |
| mlAction | 2437 | 9 | — | 0080-elements-1.js |
| action | 2446 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2533 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2646 | 14 | — | 0080-elements-1.js |
| autosize | 2660 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2682 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2689 | 15 | — | 0080-elements-1.js |
| revealX | 2704 | 15 | — | 0080-elements-1.js |
| focusExpr | 2719 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2733 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2740 | 5 | — | 0090-elements-2.js |
| normalizeField | 2745 | 7 | — | 0090-elements-2.js |
| noteField | 2762 | 9 | — | 0090-elements-2.js |
| stepField | 2771 | 13 | — | 0090-elements-2.js |
| syncTyping | 2786 | 1 | — | 0090-elements-2.js |
| exprChanged | 2787 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2808 | 1 | — | 0090-elements-2.js |
| updateMathView | 2812 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2842 | 8 | — | 0090-elements-2.js |
| mathMarks | 2853 | 9 | — | 0090-elements-2.js |
| naturalSource | 2865 | 8 | — | 0090-elements-2.js |
| revealAt | 2873 | 10 | — | 0090-elements-2.js |
| revealIn | 2884 | 5 | — | 0090-elements-2.js |
| inputNotes | 2918 | 72 | — | 0090-elements-2.js |
| withNotes | 2991 | 10 | — | 0090-elements-2.js |
| previewFor | 3003 | 26 | — | 0090-elements-2.js |
| runPreview | 3029 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3067 | 16 | — | 0090-elements-2.js |
| shownText | 3084 | 6 | — | 0090-elements-2.js |
| displayResult | 3090 | 6 | — | 0090-elements-2.js |
| copyResultText | 3098 | 5 | — | 0090-elements-2.js |
| latexOf | 3106 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3140 | 20 | — | 0090-elements-2.js |
| ungroupText | 3162 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3168 | 4 | — | 0090-elements-2.js |
| resultText | 3172 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3183 | 40 | — | 0090-elements-2.js |
| supText | 3236 | 1 | — | 0090-elements-2.js |
| topApprox | 3238 | 13 | — | 0090-elements-2.js |
| resultLines | 3252 | 7 | — | 0090-elements-2.js |
| hasUnits | 3260 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3265 | 7 | — | 0090-elements-2.js |
| numberNodes | 3275 | 41 | — | 0090-elements-2.js |
| plainInto | 3317 | 13 | — | 0090-elements-2.js |
| groupText | 3336 | 14 | — | 0090-elements-2.js |
| mathWords | 3354 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3418 | 8 | — | 0090-elements-2.js |
| mjLoad | 3432 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3452 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3489 | 7 | — | 0090-elements-2.js |
| showResult | 3496 | 20 | — | 0090-elements-2.js |
| fitLines | 3518 | 27 | — | 0090-elements-2.js |
| mathResult | 3551 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3686 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3687 | 6 | — | 0090-elements-2.js |
| endsOpen | 3694 | 1 | — | 0090-elements-2.js |
| localMessage | 3695 | 11 | — | 0090-elements-2.js |
| sayable | 3714 | 1 | — | 0090-elements-2.js |
| POLE | 3715 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3716 | 1 | — | 0090-elements-2.js |
| typedCall | 3718 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3729 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3742 | 1 | — | 0100-giac-1.js |
| casKind | 3743 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3762 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3774 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3784 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3794 | 10 | — | 0100-giac-1.js |
| casHint | 3806 | 13 | — | 0100-giac-1.js |
| casLoad | 3822 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3826 | 9 | — | 0100-giac-1.js |
| casFailText | 3837 | 1 | — | 0100-giac-1.js |
| casPlain | 3844 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3845 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3850 | 6 | — | 0100-giac-1.js |
| casSame | 3857 | 5 | — | 0100-giac-1.js |
| casNum | 3878 | 6 | — | 0100-giac-1.js |
| casClose | 3886 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3891 | 1 | — | 0100-giac-1.js |
| listOf | 3892 | 1 | — | 0100-giac-1.js |
| casCheck | 3893 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4001 | 5 | — | 0100-giac-1.js |
| casDefinite | 4011 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4063 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4095 | 23 | — | 0100-giac-1.js |
| topSplit | 4119 | 9 | — | 0100-giac-1.js |
| casAngled | 4134 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4140 | 12 | — | 0100-giac-1.js |
| casTry | 4152 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4287 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4306 | 63 | — | 0100-giac-1.js |
| topArgs | 4370 | 10 | — | 0100-giac-1.js |
| engineForm | 4384 | 75 | — | 0100-giac-1.js |
| exactAgain | 4470 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4481 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4518 | 15 | — | 0100-giac-1.js |
| quantityName | 4533 | 1 | — | 0100-giac-1.js |
| dimText | 4535 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4547 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4552 | 25 | — | 0100-giac-1.js |
| showPreview | 4585 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4597 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4598 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4599 | 32 | — | 0100-giac-1.js |
| inchHint | 4634 | 7 | — | 0100-giac-1.js |
| inchNote | 4641 | 11 | — | 0100-giac-1.js |
| cutMessage | 4653 | 6 | — | 0100-giac-1.js |
| commit | 4672 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4684 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4932 | 1 | — | 0100-giac-1.js |
| keptStale | 4933 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4935 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4939 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4946 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 4990 | 19 | — | 0100-giac-1.js |
| releaseKept | 5011 | 31 | kept | 0100-giac-1.js |
| keptCut | 5047 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5095 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5116 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5126 | 16 | — | 0100-giac-1.js |
| definitionMade | 5142 | 27 | — | 0100-giac-1.js |
| setInput | 5170 | 8 | — | 0100-giac-1.js |
| ansResolved | 5184 | 13 | — | 0110-giac-2.js |
| ansAgain | 5202 | 22 | ansLater | 0110-giac-2.js |
| announce | 5247 | 7 | — | 0110-giac-2.js |
| formBoxes | 5280 | 1 | — | 0110-giac-2.js |
| cfRow | 5282 | 1 | — | 0110-giac-2.js |
| cfCol | 5283 | 1 | — | 0110-giac-2.js |
| cfOp | 5284 | 1 | — | 0110-giac-2.js |
| cfBig | 5285 | 1 | — | 0110-giac-2.js |
| cfT | 5286 | 1 | — | 0110-giac-2.js |
| cfLbl | 5287 | 1 | — | 0110-giac-2.js |
| textWidth | 5387 | 1 | — | 0110-giac-2.js |
| cfTeX | 5389 | 1 | — | 0110-giac-2.js |
| renderTeX | 5390 | 4 | — | 0110-giac-2.js |
| scanBox | 5398 | 11 | — | 0110-giac-2.js |
| boxText | 5410 | 5 | — | 0110-giac-2.js |
| isName | 5415 | 1 | — | 0110-giac-2.js |
| asUnknown | 5418 | 5 | — | 0110-giac-2.js |
| formUnknown | 5426 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5428 | 9 | — | 0110-giac-2.js |
| formVar | 5438 | 5 | — | 0110-giac-2.js |
| formValue | 5443 | 10 | — | 0110-giac-2.js |
| eqNames | 5454 | 4 | — | 0110-giac-2.js |
| countEq | 5458 | 1 | — | 0110-giac-2.js |
| formProblems | 5460 | 36 | — | 0110-giac-2.js |
| formMissing | 5497 | 9 | — | 0110-giac-2.js |
| openForm | 5507 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5628 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5690 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5714 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5764 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5768 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5803 | 7 | — | 0110-giac-2.js |
| showCellPos | 5810 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5815 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5843 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5853 | 1 | — | 0110-giac-2.js |
| buildEquations | 5854 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5888 | 2 | — | 0110-giac-2.js |
| removeEquation | 5890 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5901 | 6 | — | 0110-giac-2.js |
| eqSide | 5908 | 5 | — | 0110-giac-2.js |
| solveExpr | 5913 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5927 | 4 | — | 0110-giac-2.js |
| closeForm | 5931 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5943 | 4 | — | 0110-giac-2.js |
| focusBox | 5950 | 8 | editTarget | 0110-giac-2.js |
| formMove | 5959 | 11 | — | 0110-giac-2.js |
| formEnter | 5973 | 17 | — | 0110-giac-2.js |
| formChanged | 5990 | 63 | — | 0110-giac-2.js |
| revealResult | 6057 | 14 | — | 0110-giac-2.js |
| formInsert | 6072 | 17 | — | 0110-giac-2.js |
| formCalculate | 6089 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6114 | 8 | — | 0110-giac-2.js |
| formRestore | 6122 | 8 | — | 0110-giac-2.js |
| formRemember | 6131 | 19 | — | 0110-giac-2.js |
| keepDraft | 6153 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6158 | 5 | — | 0110-giac-2.js |
| formStep | 6164 | 14 | — | 0110-giac-2.js |
| formClear | 6178 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6189 | 23 | — | 0110-giac-2.js |
| matrixCells | 6213 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6223 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6236 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6253 | 6 | — | 0110-giac-2.js |
| pasteValue | 6261 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6269 | 10 | — | 0110-giac-2.js |
| pastedValues | 6280 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6291 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6346 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6354 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6380 | 27 | — | 0110-giac-2.js |
| parseBlock | 6407 | 17 | — | 0110-giac-2.js |
| formPaste | 6424 | 42 | — | 0110-giac-2.js |
| splitTop | 6468 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6479 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6522 | 8 | — | 0110-giac-2.js |
| hasX | 6536 | 1 | — | 0110-giac-2.js |
| hasVar | 6537 | 1 | — | 0110-giac-2.js |
| r6 | 6538 | 1 | — | 0110-giac-2.js |
| eqVars | 6539 | 4 | — | 0110-giac-2.js |
| formGraphable | 6543 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6563 | 11 | — | 0110-giac-2.js |
| around | 6574 | 1 | — | 0110-giac-2.js |
| pairText | 6575 | 1 | — | 0110-giac-2.js |
| formGraph | 6576 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6660 | 11 | — | 0120-giac-3.js |
| plotSystem | 6672 | 15 | — | 0120-giac-3.js |
| matrixRows | 6698 | 15 | — | 0120-giac-3.js |
| graphRoute | 6713 | 32 | — | 0120-giac-3.js |
| graphOf | 6745 | 23 | — | 0120-giac-3.js |
| graphLabel | 6769 | 2 | — | 0120-giac-3.js |
| plottable | 6776 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6785 | 1 | — | 0120-giac-3.js |
| beforeClose | 6787 | 4 | — | 0120-giac-3.js |
| selectBox | 6793 | 17 | — | 0120-giac-3.js |
| firstPart | 6812 | 5 | — | 0120-giac-3.js |
| lineRefs | 6824 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6825 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6847 | 16 | — | 0120-giac-3.js |
| insertText | 6866 | 7 | — | 0120-giac-3.js |
| wrapValue | 6873 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6887 | 7 | — | 0120-giac-3.js |
| roundHowText | 6895 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6901 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6926 | 4 | — | 0120-giac-3.js |
| halfUlp | 6931 | 5 | — | 0120-giac-3.js |
| applyUnc | 6938 | 9 | — | 0120-giac-3.js |
| settlePM | 6951 | 1 | — | 0120-giac-3.js |
| settleUnc | 6956 | 14 | — | 0120-giac-3.js |
| pmRight | 6988 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 6989 | 1 | — | 0120-giac-3.js |
| lossKind | 6990 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7005 | 1 | — | 0120-giac-3.js |
| lossFound | 7008 | 17 | — | 0120-giac-3.js |
| settleLoss | 7027 | 31 | — | 0120-giac-3.js |
| lossPreview | 7060 | 6 | — | 0120-giac-3.js |
| decParts | 7067 | 6 | — | 0120-giac-3.js |
| sigDigits | 7074 | 1 | — | 0120-giac-3.js |
| roundSig | 7076 | 12 | — | 0120-giac-3.js |
| decAgree | 7089 | 7 | — | 0120-giac-3.js |
| curPrecision | 7097 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7101 | 1 | — | 0120-giac-3.js |
| ansBack | 7117 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7131 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7133 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7137 | 5 | — | 0120-giac-3.js |
| refApprox | 7143 | 10 | — | 0120-giac-3.js |
| refineRefs | 7157 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7188 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7200 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7206 | 4 | — | 0120-giac-3.js |
| insertResult | 7211 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7245 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7254 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7256 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7262 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7263 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7271 | 1 | — | 0120-giac-3.js |
| renderHistory | 7279 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7318 | 4 | — | 0120-giac-3.js |
| drawOlder | 7322 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7337 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7341 | 12 | — | 0120-giac-3.js |
| historyItem | 7354 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7408 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7434 | 16 | — | 0120-giac-3.js |
| oneItems | 7455 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7456 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7457 | 11 | — | 0120-giac-3.js |
| oneLines | 7468 | 14 | — | 0120-giac-3.js |
| edgeFade | 7484 | 6 | — | 0120-giac-3.js |
| fadeSel | 7494 | 1 | — | 0120-giac-3.js |
| fadesIn | 7495 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7508 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7517 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7543 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7594 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7595 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7603 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7635 | 89 | — | 0120-giac-3.js |
| functionOfX | 7727 | 8 | — | 0120-giac-3.js |
| outerParens | 7736 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7755 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7814 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7824 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7834 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7847 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7851 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7863 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7874 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7877 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7897 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7903 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7904 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7911 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7938 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 7958 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8068 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8110 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8299 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8364 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8396 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8416 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9528 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9540 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9563 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9566 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9570 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9587 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9588 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9600 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9611 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9673 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9712 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9825 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9867 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9874 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9875 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9888 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9889 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9890 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9896 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9922 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9930 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 9996 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10038 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10047 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10056 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10065 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10075 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10089 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10105 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10110 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10122 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10123 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10124 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10125 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10129 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10132 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10140 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10141 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10153 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10154 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10156 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10184 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10199 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10200 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10210 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10223 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10257 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10269 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10361 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10370 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10387 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10396 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10417 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10423 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10444 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10450 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10460 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10475 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10507 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10512 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10549 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10562 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10606 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10673 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10681 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10701 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10706 | 14 | — | 0160-examples.js |
| runStarter | 10720 | 6 | nextOpts | 0160-examples.js |
| useExample | 10868 | 5 | — | 0160-examples.js |
| openExamples | 10873 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10907 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10942 | 7 | — | 0170-catalogs.js |
| catName | 10986 | 1 | — | 0170-catalogs.js |
| openCatalog | 11121 | 73 | — | 0170-catalogs.js |
| catalogRow | 11194 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11227 | 11 | — | 0170-catalogs.js |
| useItem | 11238 | 5 | — | 0170-catalogs.js |
| unitText | 11280 | 5 | — | 0170-catalogs.js |
| loadSugData | 11285 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11292 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11320 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11331 | 15 | — | 0170-catalogs.js |
| unitsIn | 11348 | 14 | — | 0170-catalogs.js |
| unitNote | 11362 | 1 | — | 0170-catalogs.js |
| conversionChips | 11364 | 13 | — | 0170-catalogs.js |
| nameChips | 11379 | 38 | — | 0170-catalogs.js |
| unitCategory | 11418 | 4 | — | 0170-catalogs.js |
| showSuggest | 11422 | 11 | — | 0170-catalogs.js |
| applySuggest | 11434 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11454 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11494 | 62 | — | 0170-catalogs.js |
| argContext | 11561 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11579 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11614 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11642 | 1 | — | 0180-plot.js |
| topParts | 11644 | 12 | — | 0180-plot.js |
| topEquals | 11657 | 9 | — | 0180-plot.js |
| lineItems | 11668 | 28 | — | 0180-plot.js |
| equal2dKey | 11700 | 1 | — | 0180-plot.js |
| equal2dFor | 11701 | 9 | — | 0180-plot.js |
| plotItems | 11710 | 7 | — | 0180-plot.js |
| boxKind | 11718 | 1 | — | 0180-plot.js |
| tRange | 11720 | 1 | — | 0180-plot.js |
| sampleCurve | 11722 | 27 | — | 0180-plot.js |
| marchCells | 11751 | 48 | — | 0180-plot.js |
| gridAxis | 11799 | 1 | — | 0180-plot.js |
| computeImplicit | 11801 | 45 | — | 0180-plot.js |
| implicitWindow | 11847 | 8 | — | 0180-plot.js |
| shownExpr | 11858 | 1 | — | 0180-plot.js |
| setItems | 11859 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11896 | 1 | — | 0190-sliders.js |
| sliderLetters | 11898 | 13 | — | 0190-sliders.js |
| withSliders | 11912 | 4 | — | 0190-sliders.js |
| sliderOf | 11919 | 9 | — | 0190-sliders.js |
| sliderSet | 11928 | 5 | — | 0190-sliders.js |
| sliderNum | 11934 | 5 | — | 0190-sliders.js |
| sliderValues | 11939 | 5 | — | 0190-sliders.js |
| sliderShown | 11944 | 1 | — | 0190-sliders.js |
| sliderBox | 11947 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12073 | 22 | — | 0190-sliders.js |
| sliderGif | 12097 | 39 | — | 0190-sliders.js |
| frameWithBand | 12137 | 12 | — | 0190-sliders.js |
| closedCurve | 12151 | 6 | — | 0190-sliders.js |
| selfCrossings | 12163 | 35 | — | 0190-sliders.js |
| crossesItself | 12198 | 38 | — | 0190-sliders.js |
| overlapShare | 12239 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12275 | 1 | — | 0190-sliders.js |
| curveValue | 12276 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12290 | 23 | — | 0190-sliders.js |
| computeCurves | 12313 | 9 | — | 0190-sliders.js |
| curvesBox | 12323 | 8 | — | 0190-sliders.js |
| drawCurves | 12331 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12351 | 10 | — | 0190-sliders.js |
| openPlot | 12361 | 174 | — | 0190-sliders.js |
| openPlotWith | 12543 | 30 | — | 0190-sliders.js |
| numValue | 12577 | 4 | — | 0190-sliders.js |
| exactText | 12582 | 5 | — | 0190-sliders.js |
| applyPending | 12588 | 35 | — | 0190-sliders.js |
| compute | 12623 | 84 | — | 0190-sliders.js |
| autoView | 12707 | 50 | — | 0190-sliders.js |
| ctlRoom | 12758 | 4 | — | 0190-sliders.js |
| withoutRoom | 12763 | 5 | — | 0190-sliders.js |
| gifRoom | 12769 | 5 | — | 0190-sliders.js |
| niceStep | 12774 | 6 | — | 0190-sliders.js |
| engineNum | 12781 | 3 | — | 0190-sliders.js |
| fmt | 12785 | 7 | — | 0190-sliders.js |
| gridValues | 12794 | 8 | — | 0190-sliders.js |
| viewOk | 12803 | 4 | — | 0190-sliders.js |
| draw | 12807 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12918 | 27 | — | 0190-sliders.js |
| shortValue | 12947 | 10 | — | 0190-sliders.js |
| zoom | 12957 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 12988 | 134 | — | 0190-sliders.js |
| showPoint | 13122 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13148 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13194 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13195 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13200 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13216 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13220 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13221 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13236 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13262 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13269 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13284 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13325 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13329 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13330 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13332 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13341 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13352 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13363 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13374 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13398 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13411 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13432 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13439 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13446 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13465 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13485 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13498 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13527 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13532 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13545 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13555 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13574 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13597 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13603 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13610 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13629 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13655 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13667 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13680 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13687 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13688 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13690 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13691 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13697 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13714 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13741 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13808 | 56 | — | 0230-area.js |
| syncAreaBox | 13865 | 8 | — | 0230-area.js |
| setAreaOpen | 13875 | 11 | — | 0230-area.js |
| revToggled | 13888 | 11 | — | 0230-area.js |
| revFailed | 13907 | 6 | — | 0230-area.js |
| revLit | 13913 | 1 | — | 0230-area.js |
| revTo3d | 13914 | 25 | — | 0230-area.js |
| revHint | 13941 | 5 | — | 0230-area.js |
| revReady | 13948 | 7 | — | 0230-area.js |
| buildShapes | 13959 | 27 | — | 0230-area.js |
| buildShapes2d | 13986 | 1 | — | 0230-area.js |
| drawShape2d | 13989 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14000 | 19 | — | 0230-area.js |
| areaG | 14019 | 1 | — | 0230-area.js |
| areaGExpr | 14020 | 1 | — | 0230-area.js |
| areaTyped | 14024 | 1 | — | 0230-area.js |
| areaPairChanged | 14025 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14092 | 16 | — | 0230-area.js |
| findCrossings | 14110 | 32 | — | 0230-area.js |
| niceNumber | 14144 | 14 | — | 0230-area.js |
| short | 14158 | 1 | — | 0230-area.js |
| numberPart | 14160 | 4 | — | 0230-area.js |
| splitRoots | 14165 | 8 | — | 0230-area.js |
| computeArea | 14176 | 9 | — | 0230-area.js |
| areaKey | 14186 | 4 | — | 0230-area.js |
| showAreaMode | 14190 | 7 | — | 0230-area.js |
| setAreaMode | 14197 | 11 | — | 0230-area.js |
| revealArea | 14209 | 9 | — | 0230-area.js |
| computeAreaOnly | 14219 | 72 | — | 0230-area.js |
| numberPartVec | 14291 | 1 | — | 0230-area.js |
| seriesY | 14294 | 11 | — | 0230-area.js |
| drawArea | 14305 | 88 | — | 0230-area.js |
| fmtK | 14394 | 5 | — | 0230-area.js |
| revState | 14400 | 4 | — | 0230-area.js |
| revUndoable | 14404 | 12 | — | 0230-area.js |
| revRestore | 14416 | 7 | — | 0230-area.js |
| revOpen | 14424 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14443 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14444 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14446 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14449 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14458 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14461 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14473 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14507 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14514 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14522 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14542 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14552 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14556 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14611 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14613 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14751 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14778 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14857 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 14999 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15031 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15044 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15060 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15061 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15063 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15075 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15088 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15095 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15099 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15110 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15316 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15333 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15499 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15517 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15520 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15544 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15564 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15571 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15596 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15609 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15675 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15788 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15823 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15836 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15865 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15887 | 1 | — | 0260-volume.js |
| shapeTo3d | 15889 | 7 | — | 0260-volume.js |
| buildVolume3d | 15896 | 141 | — | 0260-volume.js |
| volumeAuto | 16039 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16051 | 5 | — | 0260-volume.js |
| drawSphere | 16058 | 25 | — | 0260-volume.js |
| clearVolume | 16084 | 8 | — | 0260-volume.js |
| setVolumeShade | 16094 | 14 | — | 0260-volume.js |
| solidNow | 16116 | 7 | — | 0260-volume.js |
| showSolidValues | 16123 | 17 | — | 0260-volume.js |
| solidRefresh | 16141 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16146 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16153 | 30 | — | 0260-volume.js |
| volumeSetup | 16184 | 10 | — | 0260-volume.js |
| realRegion | 16204 | 9 | — | 0260-volume.js |
| findRealRegion | 16213 | 58 | — | 0260-volume.js |
| signChanges | 16272 | 9 | — | 0260-volume.js |
| polar | 16281 | 1 | — | 0260-volume.js |
| regionExpr | 16284 | 6 | — | 0260-volume.js |
| regionNumeric | 16292 | 10 | — | 0260-volume.js |
| regionDigits | 16303 | 1 | — | 0260-volume.js |
| regionExact | 16309 | 1 | — | 0260-volume.js |
| regionIntegral | 16312 | 9 | — | 0260-volume.js |
| aboutValue | 16322 | 1 | — | 0260-volume.js |
| computeVolume | 16325 | 32 | — | 0260-volume.js |
| encOffer | 16360 | 9 | — | 0260-volume.js |
| computeSurface | 16371 | 64 | — | 0260-volume.js |
| encD | 16458 | 1 | — | 0260-volume.js |
| encGrid | 16460 | 5 | — | 0260-volume.js |
| encParts | 16466 | 22 | — | 0260-volume.js |
| encEdge | 16490 | 14 | — | 0260-volume.js |
| nearSimples | 16505 | 12 | — | 0260-volume.js |
| nearSimple | 16517 | 1 | — | 0260-volume.js |
| shiftSq | 16519 | 1 | — | 0260-volume.js |
| encValues | 16521 | 1 | — | 0260-volume.js |
| encRound | 16523 | 39 | — | 0260-volume.js |
| encRect | 16564 | 33 | — | 0260-volume.js |
| encSum | 16599 | 28 | — | 0260-volume.js |
| encNumeric | 16629 | 6 | — | 0260-volume.js |
| encText | 16636 | 12 | — | 0260-volume.js |
| encExpr | 16650 | 13 | — | 0260-volume.js |
| encIntegral | 16665 | 20 | — | 0260-volume.js |
| encRegion | 16688 | 34 | — | 0260-volume.js |
| computeEnclosed | 16723 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16812 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16813 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16827 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16844 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16846 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 16945 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17017 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17034 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17034 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17036 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17043 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17058 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17066 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17072 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17106 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17116 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17127 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17211 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17217 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17235 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17308 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17310 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17319 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17344 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17375 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17441 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17461 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17474 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17485 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17486 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17492 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17542 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17543 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17549 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17573 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17582 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17613 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17620 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17623 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17630 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17648 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17652 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17667 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17672 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17673 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17848 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17861 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17911 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17919 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17935 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 17969 | 16 | — | 0290-3d-plot-1.js |
| realHost | 17987 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 17988 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 17995 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18001 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18013 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18018 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18033 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18052 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18073 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18123 | 10 | — | 0290-3d-plot-1.js |
| labText | 18134 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18137 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18138 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18149 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18164 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18169 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18188 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18203 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18232 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18234 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18236 | 1 | — | 0290-3d-plot-1.js |
| digits | 18238 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18248 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18252 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18259 | 29 | — | 0290-3d-plot-1.js |
| digText | 18289 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18298 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18300 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18302 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18306 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18318 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18398 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18407 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18423 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18430 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18594 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18621 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18650 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18671 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18683 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18696 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18709 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18769 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18772 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18801 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18879 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18910 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 18952 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 18998 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19005 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19011 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19020 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19025 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19031 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19032 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19033 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19037 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19038 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19039 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19047 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19099 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19123 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19180 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19210 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19241 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19265 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19272 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19327 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19334 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19545 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19564 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19607 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19610 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19611 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19613 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19617 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19623 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19738 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19786 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19806 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 19941 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 19954 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20011 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20132 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20297 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20340 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20540 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20561 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20563 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20574 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20593 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20624 | 1 | — | 0310-3d-plot-3.js |
| pp | 20626 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20629 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20636 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20646 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20653 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20691 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20731 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20739 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20746 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20776 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20778 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20785 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20802 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20816 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20891 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21006 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21076 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21105 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21158 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21183 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21242 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21254 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21506 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21510 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22293 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22306 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22327 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22358 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22578 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22579 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22581 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22590 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22591 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22593 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22596 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22597 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22603 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22614 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22615 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22628 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22661 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22673 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22693 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22716 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22740 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22761 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22776 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22796 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22821 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22831 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22854 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22883 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23404 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23410 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23412 | 16 | — | 0340-solid-from-a-profile.js |
| pfShape | 23429 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23487 | 2 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23490 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23502 | 186 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23695 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23698 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23701 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23702 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23703 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23729 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23736 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23748 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23757 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23777 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23800 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23806 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23810 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23829 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23867 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23911 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 23945 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 23947 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 23948 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 23954 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 23956 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 23968 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 23981 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 23993 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24004 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24023 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24036 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24058 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24065 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24077 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24082 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24127 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24155 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24170 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24207 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24275 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24484 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24505 | 14 | — | 0380-user-definitions.js |
| noteNames | 24520 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24532 | 20 | — | 0380-user-definitions.js |
| openDefs | 24552 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24701 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24709 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24727 | 9 | — | 0390-exchange-rates.js |
| openRates | 24736 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24770 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24777 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24788 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24798 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24833 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24848 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24859 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24870 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24880 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 24916 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 24929 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 24936 | 12 | — | 0400-history-search-selection.js |
| selMore | 24948 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 24978 | 5 | — | 0400-history-search-selection.js |
| copySelected | 24983 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 24994 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 24998 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25011 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25016 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25041 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25066 | 12 | — | 0410-memory-keys.js |
| showMemory | 25078 | 4 | — | 0410-memory-keys.js |
| memOp | 25082 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25129 | 6 | — | 0420-what-is-new.js |
| NEWS | 25138 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 25150 | 5 | — | 0420-what-is-new.js |
| closeNews | 25157 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25158 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25193 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25216 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25217 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25220 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25231 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25233 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25262 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25272 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25277 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25286 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25336 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25338 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25354 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25363 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25371 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25383 | 9 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25395 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25411 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25414 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25420 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25429 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25439 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25450 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25473 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25494 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25495 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25509 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25515 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25521 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25536 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25636 | 8 | — | 0440-everyday-calculations.js |
| boxNum | 25656 | 3 | — | 0440-everyday-calculations.js |
| decOf | 25664 | 3 | — | 0440-everyday-calculations.js |
| decAlign | 25667 | 1 | — | 0440-everyday-calculations.js |
| decAdd | 25668 | 1 | — | 0440-everyday-calculations.js |
| decMul | 25669 | 1 | — | 0440-everyday-calculations.js |
| decNeg | 25670 | 1 | — | 0440-everyday-calculations.js |
| decCmp | 25671 | 1 | — | 0440-everyday-calculations.js |
| decDivText | 25674 | 7 | — | 0440-everyday-calculations.js |
| decText | 25683 | 6 | — | 0440-everyday-calculations.js |
| decShown | 25689 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25694 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25695 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25696 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25705 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25710 | 9 | — | 0440-everyday-calculations.js |
| plainNum | 25720 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25727 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25751 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25754 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25771 | 18 | — | 0440-everyday-calculations.js |
| exprNum | 25794 | 1 | — | 0440-everyday-calculations.js |
| exprIn | 25795 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25800 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25803 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25806 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25810 | 1 | — | 0440-everyday-calculations.js |
| moneyScale | 25811 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25822 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25841 | 210 | — | 0440-everyday-calculations.js |
| showTable | 26053 | 15 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26069 | 17 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26095 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26096 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26100 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26112 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26126 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26188 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26217 | 66 | — | 0440-everyday-calculations.js |
| splitExact | 26291 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26304 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26337 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26400 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26402 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26438 | 4 | — | 0440-everyday-calculations.js |
| priceAuto | 26445 | 1 | — | 0440-everyday-calculations.js |
| money | 26447 | 1 | — | 0440-everyday-calculations.js |
| signed | 26448 | 1 | — | 0440-everyday-calculations.js |
| shares | 26449 | 1 | — | 0440-everyday-calculations.js |
| floorMoneyE | 26451 | 1 | — | 0440-everyday-calculations.js |
| floorMoney | 26452 | 1 | — | 0440-everyday-calculations.js |
| feeOf | 26454 | 8 | — | 0440-everyday-calculations.js |
| countExact | 26466 | 6 | — | 0440-everyday-calculations.js |
| shareCount | 26472 | 1 | — | 0440-everyday-calculations.js |
| countRatio | 26475 | 1 | — | 0440-everyday-calculations.js |
| countMsg | 26476 | 1 | — | 0440-everyday-calculations.js |
| openPnlTool | 26480 | 52 | — | 0440-everyday-calculations.js |
| buyLine | 26534 | 9 | — | 0440-everyday-calculations.js |
| buyLines | 26543 | 9 | — | 0440-everyday-calculations.js |
| openAvgCostTool | 26553 | 84 | — | 0440-everyday-calculations.js |
| openMarginTool | 26643 | 66 | — | 0440-everyday-calculations.js |
| openPosSizeTool | 26711 | 41 | — | 0440-everyday-calculations.js |
| openYieldTool | 26754 | 68 | — | 0440-everyday-calculations.js |
| openCarryTool | 26823 | 33 | — | 0440-everyday-calculations.js |
| fxRate | 26860 | 6 | — | 0440-everyday-calculations.js |
| openFxStockTool | 26866 | 50 | — | 0440-everyday-calculations.js |
| eraOf | 26920 | 4 | — | 0440-everyday-calculations.js |
| isToday | 26927 | 1 | — | 0440-everyday-calculations.js |
| parseDate | 26929 | 20 | — | 0440-everyday-calculations.js |
| dayNum | 26949 | 1 | — | 0440-everyday-calculations.js |
| fromDay | 26950 | 1 | — | 0440-everyday-calculations.js |
| WEEK | 26951 | 1 | — | 0440-everyday-calculations.js |
| dateText | 26953 | 1 | — | 0440-everyday-calculations.js |
| dateIn | 26956 | 1 | — | 0440-everyday-calculations.js |
| openDateTool | 26957 | 45 | — | 0440-everyday-calculations.js |
| parseHM | 27003 | 15 | — | 0440-everyday-calculations.js |
| hmText | 27018 | 1 | — | 0440-everyday-calculations.js |
| ampm12 | 27022 | 5 | — | 0440-everyday-calculations.js |
| ampm12Ask | 27028 | 6 | — | 0440-everyday-calculations.js |
| openTimeTool | 27034 | 38 | — | 0440-everyday-calculations.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27080 | 1 | — | 0450-conversion.js |
| fuelFrom | 27081 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27084 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27103 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27105 | 5 | — | 0460-statistics-1.js |
| statNum | 27111 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27126 | 5 | — | 0460-statistics-1.js |
| statVal | 27133 | 9 | — | 0460-statistics-1.js |
| statPlain | 27147 | 14 | — | 0460-statistics-1.js |
| statTextTo | 27166 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27178 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27189 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27203 | 14 | — | 0460-statistics-1.js |
| statMedian | 27217 | 1 | — | 0460-statistics-1.js |
| statSum | 27221 | 5 | — | 0460-statistics-1.js |
| statOne | 27227 | 17 | — | 0460-statistics-1.js |
| allSame | 27247 | 1 | — | 0460-statistics-1.js |
| statLine | 27250 | 17 | — | 0460-statistics-1.js |
| statR2 | 27269 | 10 | — | 0460-statistics-1.js |
| statModels | 27280 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27399 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27409 | 14 | — | 0460-statistics-1.js |
| slipKey | 27451 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27453 | 155 | — | 0460-statistics-1.js |
| importDecode | 27623 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27640 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27661 | 7 | — | 0460-statistics-1.js |
| importParse | 27669 | 33 | — | 0460-statistics-1.js |
| importFailText | 27702 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27713 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27728 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 27803 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 27828 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 27834 | 2 | — | 0460-statistics-1.js |
| noteWord | 27837 | 1 | — | 0460-statistics-1.js |
| noteUses | 27839 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 27848 | 643 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28496 | 9 | — | 0460-statistics-1.js |
| DISTS | 28506 | 7 | — | 0460-statistics-1.js |
| distCheck | 28515 | 7 | — | 0460-statistics-1.js |
| distPdf | 28523 | 14 | — | 0460-statistics-1.js |
| distMoments | 28538 | 7 | — | 0470-statistics-2.js |
| distRange | 28545 | 8 | — | 0470-statistics-2.js |
| distExpr | 28556 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28573 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28616 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28644 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28660 | 8 | — | 0470-statistics-2.js |
| tickNum | 28668 | 1 | — | 0470-statistics-2.js |
| binStep | 28672 | 10 | — | 0470-statistics-2.js |
| statPoly | 28683 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28704 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28706 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28707 | 681 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29388 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29751 | 1 | — | 0480-tools-1.js |
| toolMatches | 29752 | 6 | — | 0480-tools-1.js |
| toolTexts | 29763 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 29776 | 1 | — | 0480-tools-1.js |
| loadIT0 | 29785 | 4 | — | 0480-tools-1.js |
| toolMoment | 29794 | 1 | — | 0480-tools-1.js |
| toolCopy | 29795 | 1 | — | 0480-tools-1.js |
| toolKeep | 29796 | 1 | — | 0480-tools-1.js |
| toolMemo | 29798 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 29799 | 1 | — | 0480-tools-1.js |
| itApi | 29800 | 8 | — | 0480-tools-1.js |
| loadCAD | 29809 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 29815 | 4 | — | 0480-tools-1.js |
| cadApi | 29819 | 12 | — | 0480-tools-1.js |
| openCAD | 29831 | 4 | — | 0480-tools-1.js |
| pickCad | 29837 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 29862 | 8 | — | 0480-tools-1.js |
| cadArrived | 29870 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 29897 | 1 | — | 0480-tools-1.js |
| loadAR0 | 29900 | 4 | — | 0480-tools-1.js |
| arApi | 29906 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 29913 | 3 | — | 0480-tools-1.js |
| loadTech | 29919 | 4 | — | 0480-tools-1.js |
| jsonOf | 29923 | 1 | — | 0480-tools-1.js |
| techApi | 29924 | 23 | — | 0480-tools-1.js |
| openTech | 29947 | 3 | — | 0480-tools-1.js |
| addToolLine | 29952 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 29963 | 1 | — | 0480-tools-1.js |
| itKindOf | 29968 | 10 | — | 0480-tools-1.js |
| itWork | 29978 | 4 | — | 0480-tools-1.js |
| itPreview | 29983 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 29991 | 6 | — | 0480-tools-1.js |
| updateItBand | 30000 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30016 | 3 | — | 0480-tools-1.js |
| useTool | 30019 | 11 | — | 0480-tools-1.js |
| toolRow | 30030 | 5 | — | 0480-tools-1.js |
| openTools | 30035 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30078 | 2 | — | 0480-tools-1.js |
| PV | 30081 | 23 | — | 0480-tools-1.js |
| PHYS | 30106 | 144 | — | 0480-tools-1.js |
| sigDigits | 30251 | 8 | — | 0480-tools-1.js |
| sigRound | 30261 | 13 | — | 0480-tools-1.js |
| unitShow | 30275 | 1 | — | 0480-tools-1.js |
| supNum | 30276 | 1 | — | 0480-tools-1.js |
| unitDim | 30279 | 8 | — | 0480-tools-1.js |
| physValue | 30289 | 11 | — | 0480-tools-1.js |
| physParse | 30301 | 6 | — | 0480-tools-1.js |
| physSolve | 30308 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30348 | 185 | — | 0480-tools-1.js |
| PR_UNITS | 30541 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30542 | 1 | — | 0480-tools-1.js |
| prRng | 30545 | 5 | — | 0480-tools-1.js |
| prGcd | 30550 | 1 | — | 0480-tools-1.js |
| prQ | 30551 | 1 | — | 0480-tools-1.js |
| prQtext | 30552 | 1 | — | 0480-tools-1.js |
| prPoly | 30555 | 9 | — | 0480-tools-1.js |
| prMake | 30565 | 75 | — | 0480-tools-1.js |
| prSteps | 30641 | 1 | — | 0480-tools-1.js |
| prAsk | 30642 | 6 | — | 0480-tools-1.js |
| prAnswer | 30649 | 8 | — | 0480-tools-1.js |
| prParts | 30658 | 7 | — | 0480-tools-1.js |
| prJudge | 30666 | 23 | — | 0480-tools-1.js |
| prHint | 30690 | 11 | — | 0480-tools-1.js |
| prRedo | 30701 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30702 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30703 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30707 | 2 | — | 0480-tools-1.js |
| prIsIT | 30709 | 1 | — | 0480-tools-1.js |
| prSub | 30710 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30711 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30712 | 76 | — | 0480-tools-1.js |
| prAskIT | 30788 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 30814 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 30826 | 18 | — | 0480-tools-1.js |
| prHintIT | 30845 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 30873 | 32 | — | 0480-tools-1.js |
| itGoName | 31021 | 6 | — | 0490-tools-2.js |
| itGo | 31027 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31032 | 23 | — | 0490-tools-2.js |
| openITIndex | 31055 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31069 | 13 | — | 0490-tools-2.js |
| prPrint | 31082 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31092 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31202 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31286 | 1 | — | 0490-tools-2.js |
| cardOf | 31295 | 1 | — | 0490-tools-2.js |
| levelName | 31296 | 1 | — | 0490-tools-2.js |
| openLearn | 31297 | 29 | — | 0490-tools-2.js |
| cardGraph | 31327 | 34 | — | 0490-tools-2.js |
| cardExample | 31362 | 18 | — | 0490-tools-2.js |
| cardSection | 31380 | 1 | — | 0490-tools-2.js |
| openCard | 31382 | 34 | — | 0490-tools-2.js |
| autoArgs | 31417 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31427 | 27 | — | 0490-tools-2.js |
| keyWhere | 31458 | 8 | — | 0490-tools-2.js |
| howShown | 31466 | 1 | — | 0490-tools-2.js |
| howGo | 31467 | 1 | — | 0490-tools-2.js |
| howRow | 31468 | 9 | — | 0490-tools-2.js |
| cardForLine | 31478 | 24 | — | 0490-tools-2.js |
| cardKeys | 31503 | 1 | — | 0490-tools-2.js |
| cardHow | 31508 | 7 | — | 0490-tools-2.js |
| lsE | 31516 | 1 | — | 0490-tools-2.js |
| lsS | 31517 | 1 | — | 0490-tools-2.js |
| lessonFill | 31528 | 10 | — | 0490-tools-2.js |
| prHow | 31539 | 1 | — | 0490-tools-2.js |
| unitSheet | 31542 | 10 | — | 0490-tools-2.js |
| newestLine | 31555 | 1 | — | 0490-tools-2.js |
| openToolId | 31556 | 1 | — | 0490-tools-2.js |
| open3dTry | 31557 | 7 | — | 0490-tools-2.js |
| needLine | 31564 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31565 | 36 | — | 0490-tools-2.js |
| openAppCard | 31601 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31620 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31625 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31633 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31645 | 8 | — | 0500-lists.js |
| openLists | 31653 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31663 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31716 | 2 | — | 0510-result-actions.js |
| copyActs | 31718 | 1 | — | 0510-result-actions.js |
| valueSheet | 31719 | 6 | — | 0510-result-actions.js |
| resultSheet | 31727 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31741 | 7 | — | 0510-result-actions.js |
| keepResult | 31753 | 38 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 31905 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32103 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32136 | 10 | — | 0520-settings.js |
| fitBar | 32150 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32161 | 10 | — | 0520-settings.js |
| precisionSheet | 32172 | 14 | — | 0520-settings.js |
| cycle | 32186 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32212 | 5 | — | 0530-about.js |
| shareApp | 32218 | 6 | — | 0530-about.js |
| sendFeedback | 32226 | 9 | — | 0530-about.js |
| openAbout | 32235 | 51 | — | 0530-about.js |
| loadLicenses | 32287 | 10 | — | 0530-about.js |
| openLicenses | 32297 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32330 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32367 | 5 | — | 0540-pro.js |
| openTerms | 32375 | 1 | — | 0540-pro.js |
| cautionLine | 32381 | 4 | — | 0540-pro.js |
| joinSentences | 32386 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32391 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32403 | 1 | — | 0540-pro.js |
| PRO_LINE | 32405 | 24 | — | 0540-pro.js |
| PRO_INFO | 32430 | 32 | — | 0540-pro.js |
| proFeatures | 32466 | 7 | — | 0540-pro.js |
| proIco | 32496 | 6 | — | 0540-pro.js |
| freeFeatures | 32503 | 6 | — | 0540-pro.js |
| openPro | 32509 | 7 | — | 0540-pro.js |
| proStrip | 32520 | 18 | — | 0540-pro.js |
| fillPro | 32538 | 78 | — | 0540-pro.js |
| buyPro | 32616 | 4 | — | 0540-pro.js |
| restorePro | 32620 | 5 | — | 0540-pro.js |
| proChanged | 32626 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32642 | 30 | — | 0550-export.js |
| plainNumber | 32673 | 5 | — | 0550-export.js |
| clearHistImport | 32686 | 4 | histImport | 0550-export.js |
| importHistory | 32690 | 6 | histImport | 0550-export.js |
| fitFormOk | 32710 | 1 | — | 0550-export.js |
| histArith | 32711 | 15 | — | 0550-export.js |
| histValueOk | 32726 | 1 | — | 0550-export.js |
| histDec | 32734 | 1 | — | 0550-export.js |
| histKindCell | 32738 | 1 | — | 0550-export.js |
| histSolFits | 32744 | 7 | — | 0550-export.js |
| histValueFits | 32753 | 13 | — | 0550-export.js |
| histToolFromFile | 32770 | 15 | — | 0550-export.js |
| histKeyExpr | 32786 | 1 | — | 0550-export.js |
| histFromComma | 32788 | 7 | — | 0550-export.js |
| histFromFile | 32799 | 6 | — | 0550-export.js |
| histExprFromFile | 32808 | 4 | — | 0550-export.js |
| histMinute | 32814 | 1 | — | 0550-export.js |
| histFileSame | 32827 | 21 | — | 0550-export.js |
| histAnswerKey | 32851 | 6 | — | 0550-export.js |
| histSameLine | 32857 | 7 | — | 0550-export.js |
| renumberRead | 32868 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 32881 | 6 | — | 0550-export.js |
| parseHistoryFile | 32888 | 65 | — | 0550-export.js |
| histCsvKey | 32960 | 1 | — | 0550-export.js |
| readHistoryFile | 32969 | 66 | histPinned | 0550-export.js |
| historyFileText | 33039 | 1 | — | 0550-export.js |
| exportHistory | 33042 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33073 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33078 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33086 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33096 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33102 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33111 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33129 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33159 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33182 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33189 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33224 | 7 | — | 0570-back-pause.js |
| resetKeys | 33235 | 14 | — | 0570-back-pause.js |
| resetSheet | 33249 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33274 | 12 | — | 0570-back-pause.js |
| undoReady | 33288 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33292 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33294 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33297 | 7 | — | 0570-back-pause.js |
| resetAll | 33304 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33334 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33340 | 10 | — | 0570-back-pause.js |
| resetUndo | 33350 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33410 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33419 | 9 | — | 0570-back-pause.js |
| plainObj | 33428 | 1 | — | 0570-back-pause.js |
| nameOk | 33430 | 1 | — | 0570-back-pause.js |
| textOk | 33431 | 1 | — | 0570-back-pause.js |
| defVarOk | 33432 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33433 | 1 | — | 0570-back-pause.js |
| backupValue | 33435 | 38 | — | 0570-back-pause.js |
| backupCheck | 33476 | 45 | — | 0570-back-pause.js |
| utf8Size | 33523 | 10 | — | 0570-back-pause.js |
| megabytes | 33533 | 1 | — | 0570-back-pause.js |
| groupedInt | 33534 | 1 | — | 0570-back-pause.js |
| backupOver | 33536 | 35 | — | 0570-back-pause.js |
| backupData | 33572 | 23 | — | 0570-back-pause.js |
| backupExport | 33595 | 35 | savingWhat | 0570-back-pause.js |
| backupSaved | 33631 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33645 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33663 | 13 | — | 0570-back-pause.js |
| backupArrived | 33677 | 7 | — | 0570-back-pause.js |
| backupSheet | 33685 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33711 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 33760 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 33761 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 33794 | 3 | — | 0580-boot.js |
| activeSkin | 33797 | 1 | — | 0580-boot.js |
| skinFace | 33799 | 6 | — | 0580-boot.js |
| openSettingAt | 33806 | 8 | — | 0580-boot.js |
| openThemes | 33815 | 5 | — | 0580-boot.js |
| closeSkinTip | 33825 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 33826 | 21 | skinTip | 0580-boot.js |
| tellBars | 33850 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 33860 | 7 | — | 0580-boot.js |
| addKeyHint | 33868 | 4 | — | 0580-boot.js |
| syncKeyHints | 33872 | 6 | — | 0580-boot.js |
| fitKeyHints | 33880 | 13 | — | 0580-boot.js |
| applyTheme | 33894 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 33925 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 33949 | 20 | — | 0580-boot.js |
| chooseLanguage | 33972 | 5 | — | 0580-boot.js |
| langAutoLabel | 33978 | 5 | — | 0580-boot.js |
| langAutoNote | 33983 | 1 | — | 0580-boot.js |
| setLanguage | 33984 | 25 | — | 0580-boot.js |
| boot | 34033 | 28 | — | 0580-boot.js |
| startupMark | 34066 | 8 | — | 0580-boot.js |
| startEngine | 34074 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
