# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,833、ページの関数の一番上の関数 1,524、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21728 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29178 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28304 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23101 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21472 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4833 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26177 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24518 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15328 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32549 | 202 | settings | 0520-settings.js |
| liquidPaint | 20558 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23738 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8305 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30843 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19552 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12571 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17891 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15551 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18648 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20350 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29878 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27909 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24799 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30601 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16114 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15075 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14831 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13207 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20024 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4271 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10575 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1314 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2304 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26407 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1213 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10036 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1321 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1810 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2045 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24973 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7465 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2269 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25079 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28182 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1318 | 45 | 2 | keepLine, releaseKept |
| histSel | 1294 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1323 | 7 | 2 | liveCell, liveCellOff |
| page | 1605 | 7 | 2 | setPage, settingsChanged |
| sugData | 11460 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34461 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1294 | 4 | 2 | closeNews, showNews |
| fromBand | 1324 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4810 | 3 | 2 | commit, commitWork |
| stopping | 4810 | 3 | 2 | commit, commitWork |
| skinTip | 34526 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1294 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1323 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1394 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1294 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1322 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4810 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10906 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11460 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11460 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33331 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 673 | 45 | 1 | applyNumFmt |
| commaMode | 673 | 36 | 1 | applyNumFmt |
| engineReady | 2867 | 11 | 1 | startEngine |
| ansNos | 1229 | 8 | 1 | setAnsNos |
| PRO | 824 | 6 | 1 | proChanged |
| keysFolded | 1854 | 6 | 1 | foldKeys |
| dualKeys | 1810 | 5 | 1 | applyDualKeys |
| histTouching | 1337 | 4 | 1 | histTouchEnd |
| rpnKeys | 1763 | 4 | 1 | buildKeypad |
| digitsSeen | 25639 | 4 | 1 | digitsMark |
| histReveal | 1327 | 3 | 1 | revealHistLine |
| pinch | 1454 | 3 | 1 | bindPinch |
| olderJob | 7465 | 3 | 1 | renderHistory |
| engineName | 32850 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1296 | 2 | 1 | memOp |
| liveRes | 1322 | 2 | 1 | showPreview |
| progEl | 1982 | 2 | 1 | progBand |
| previewTimer | 2867 | 2 | 1 | exprChanged |
| busyTimer | 4810 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 547 | 1 | — | 0040-settings.js |
| clampText | 548 | 1 | — | 0040-settings.js |
| textFactor | 549 | 1 | — | 0040-settings.js |
| textScale | 550 | 1 | — | 0040-settings.js |
| histScale | 551 | 1 | — | 0040-settings.js |
| wrapMode | 559 | 1 | — | 0040-settings.js |
| wrapChars | 560 | 1 | — | 0040-settings.js |
| applyWrap | 561 | 5 | — | 0040-settings.js |
| applyTextSize | 570 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 586 | 5 | refitT | 0040-settings.js |
| setTextFactor | 593 | 8 | — | 0040-settings.js |
| saveSettings | 634 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 655 | 4 | — | 0050-number-format.js |
| localeFormat | 662 | 11 | — | 0050-number-format.js |
| groupLike | 680 | 14 | — | 0050-number-format.js |
| applyNumFmt | 695 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 714 | 13 | — | 0050-number-format.js |
| isDigit | 727 | 1 | — | 0050-number-format.js |
| ungroupDots | 733 | 4 | — | 0050-number-format.js |
| toInternal | 737 | 10 | — | 0050-number-format.js |
| toDisplay | 748 | 8 | — | 0050-number-format.js |
| mathSource | 759 | 13 | — | 0050-number-format.js |
| commaMath | 773 | 17 | — | 0050-number-format.js |
| decSign | 791 | 1 | — | 0050-number-format.js |
| formatProblem | 793 | 19 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 825 | 8 | — | 0060-pro.js |
| proOffered | 833 | 1 | — | 0060-pro.js |
| hasPro | 834 | 1 | — | 0060-pro.js |
| proGate | 905 | 6 | — | 0060-pro.js |
| maxPrecision | 911 | 1 | — | 0060-pro.js |
| try3dLeft | 921 | 4 | — | 0060-pro.js |
| can3d | 925 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 927 | 1 | — | 0060-pro.js |
| may3d | 929 | 1 | — | 0060-pro.js |
| open3dOk | 931 | 6 | — | 0060-pro.js |
| startTry3d | 937 | 6 | — | 0060-pro.js |
| endTry3d | 944 | 7 | — | 0060-pro.js |
| showTry3d | 951 | 1 | — | 0060-pro.js |
| trycadLeft | 956 | 1 | — | 0060-pro.js |
| trycadMark | 960 | 1 | — | 0060-pro.js |
| trycadWasOn | 961 | 1 | — | 0060-pro.js |
| cadOk | 962 | 12 | — | 0060-pro.js |
| endTrycad | 974 | 6 | — | 0060-pro.js |
| left3d | 982 | 6 | — | 0060-pro.js |
| reviewApi | 1012 | 4 | — | 0060-pro.js |
| reviewRec | 1016 | 1 | — | 0060-pro.js |
| installTime | 1024 | 6 | — | 0060-pro.js |
| reviewWhy | 1031 | 17 | — | 0060-pro.js |
| reviewMoment | 1049 | 6 | — | 0060-pro.js |
| askReview | 1055 | 6 | — | 0060-pro.js |
| reviewNote | 1061 | 1 | — | 0060-pro.js |
| noteUse | 1067 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1072 | 8 | — | 0060-pro.js |
| reviewDone | 1081 | 7 | — | 0060-pro.js |
| decimalsOnly | 1095 | 1 | — | 0060-pro.js |
| optsFor | 1096 | 4 | — | 0060-pro.js |
| addNotes | 1103 | 4 | — | 0060-pro.js |
| exactBeside | 1110 | 4 | — | 0060-pro.js |
| plainerForms | 1114 | 16 | — | 0060-pro.js |
| engineOpts | 1130 | 7 | — | 0060-pro.js |
| timeLimit | 1140 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1160 | 14 | — | 0070-history.js |
| histLineCheck | 1195 | 1 | — | 0070-history.js |
| histNoOf | 1212 | 1 | — | 0070-history.js |
| numberLines | 1214 | 6 | histNo | 0070-history.js |
| ansSkip | 1228 | 1 | — | 0070-history.js |
| setAnsNos | 1237 | 4 | ansNos | 0070-history.js |
| ansOf | 1243 | 13 | — | 0070-history.js |
| ansFollowHistory | 1258 | 12 | — | 0070-history.js |
| ansNowIndex | 1271 | 6 | — | 0070-history.js |
| saveHistoryNow | 1284 | 1 | — | 0070-history.js |
| trimHistory | 1287 | 6 | — | 0070-history.js |
| clip | 1299 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1348 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1354 | 1 | — | 0080-elements-1.js |
| histUser | 1355 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1356 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1382 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1397 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1408 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1430 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1436 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1455 | 1 | — | 0080-elements-1.js |
| pinchApply | 1458 | 9 | — | 0080-elements-1.js |
| freezeLong | 1471 | 9 | — | 0080-elements-1.js |
| thawLong | 1480 | 1 | — | 0080-elements-1.js |
| bindPinch | 1481 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1591 | 1 | — | 0080-elements-1.js |
| makeKey | 1630 | 44 | — | 0080-elements-1.js |
| bindPress | 1677 | 26 | — | 0080-elements-1.js |
| openVarPop | 1706 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1720 | 1 | — | 0080-elements-1.js |
| symPage | 1724 | 22 | — | 0080-elements-1.js |
| symFields | 1747 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1764 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1812 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1835 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1836 | 12 | — | 0080-elements-1.js |
| foldKeys | 1855 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1871 | 35 | — | 0080-elements-1.js |
| setPage | 1906 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1919 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1932 | 9 | — | 0080-elements-1.js |
| progOn | 1952 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1953 | 4 | — | 0080-elements-1.js |
| progType | 1958 | 7 | — | 0080-elements-1.js |
| progInt | 1966 | 5 | — | 0080-elements-1.js |
| progParts | 1971 | 11 | — | 0080-elements-1.js |
| progBand | 1983 | 10 | progEl | 0080-elements-1.js |
| progSave | 1993 | 1 | — | 0080-elements-1.js |
| rpnClean | 2009 | 9 | — | 0080-elements-1.js |
| rpnItem | 2019 | 8 | — | 0080-elements-1.js |
| rpnLine | 2028 | 1 | — | 0080-elements-1.js |
| rpnFill | 2030 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2037 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2044 | 1 | — | 0080-elements-1.js |
| rpnSave | 2046 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2047 | 1 | — | 0080-elements-1.js |
| rpnKey | 2051 | 7 | — | 0080-elements-1.js |
| rpnArg | 2061 | 14 | — | 0080-elements-1.js |
| rpnWork | 2078 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2088 | 1 | — | 0080-elements-1.js |
| rpnTake | 2089 | 15 | — | 0080-elements-1.js |
| rpnOp | 2104 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2129 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2140 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2151 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2157 | 7 | — | 0080-elements-1.js |
| rpnShown | 2168 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2181 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2212 | 6 | — | 0080-elements-1.js |
| progRefresh | 2219 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2224 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2270 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2275 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2293 | 8 | — | 0080-elements-1.js |
| tgt | 2305 | 1 | — | 0080-elements-1.js |
| targetChanged | 2306 | 1 | — | 0080-elements-1.js |
| boxSelected | 2308 | 1 | — | 0080-elements-1.js |
| insert | 2309 | 32 | — | 0080-elements-1.js |
| naturalKey | 2346 | 17 | — | 0080-elements-1.js |
| naturalMove | 2365 | 11 | — | 0080-elements-1.js |
| mlOn | 2383 | 1 | — | 0080-elements-1.js |
| mlLoad | 2384 | 10 | — | 0080-elements-1.js |
| mlSetup | 2395 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2424 | 1 | — | 0080-elements-1.js |
| mlFromField | 2427 | 12 | — | 0080-elements-1.js |
| mlChanged | 2440 | 12 | — | 0080-elements-1.js |
| mlTidy | 2455 | 5 | — | 0080-elements-1.js |
| mlWords | 2461 | 5 | — | 0080-elements-1.js |
| mlTeX | 2471 | 15 | — | 0080-elements-1.js |
| mlInsert | 2487 | 11 | — | 0080-elements-1.js |
| mlAction | 2499 | 9 | — | 0080-elements-1.js |
| action | 2508 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2595 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2713 | 14 | — | 0080-elements-1.js |
| autosize | 2727 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2749 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2756 | 15 | — | 0080-elements-1.js |
| revealX | 2771 | 15 | — | 0080-elements-1.js |
| focusExpr | 2786 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2804 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2836 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2852 | 5 | — | 0090-elements-2.js |
| normalizeField | 2857 | 7 | — | 0090-elements-2.js |
| noteField | 2874 | 9 | — | 0090-elements-2.js |
| stepField | 2883 | 13 | — | 0090-elements-2.js |
| syncTyping | 2898 | 1 | — | 0090-elements-2.js |
| exprChanged | 2899 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2920 | 1 | — | 0090-elements-2.js |
| updateMathView | 2924 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2954 | 8 | — | 0090-elements-2.js |
| mathMarks | 2965 | 9 | — | 0090-elements-2.js |
| naturalSource | 2977 | 8 | — | 0090-elements-2.js |
| revealAt | 2985 | 10 | — | 0090-elements-2.js |
| revealIn | 2996 | 5 | — | 0090-elements-2.js |
| inputNotes | 3030 | 72 | — | 0090-elements-2.js |
| withNotes | 3103 | 10 | — | 0090-elements-2.js |
| previewFor | 3115 | 26 | — | 0090-elements-2.js |
| runPreview | 3141 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3179 | 16 | — | 0090-elements-2.js |
| shownText | 3196 | 6 | — | 0090-elements-2.js |
| displayResult | 3202 | 6 | — | 0090-elements-2.js |
| copyResultText | 3210 | 5 | — | 0090-elements-2.js |
| latexOf | 3218 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3252 | 20 | — | 0090-elements-2.js |
| ungroupText | 3274 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3280 | 4 | — | 0090-elements-2.js |
| resultText | 3284 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3295 | 40 | — | 0090-elements-2.js |
| supText | 3348 | 1 | — | 0090-elements-2.js |
| topApprox | 3350 | 13 | — | 0090-elements-2.js |
| resultLines | 3364 | 7 | — | 0090-elements-2.js |
| hasUnits | 3372 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3377 | 7 | — | 0090-elements-2.js |
| numberNodes | 3387 | 41 | — | 0090-elements-2.js |
| plainInto | 3429 | 13 | — | 0090-elements-2.js |
| groupText | 3448 | 14 | — | 0090-elements-2.js |
| mathWords | 3466 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3530 | 8 | — | 0090-elements-2.js |
| mjLoad | 3544 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3564 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3601 | 7 | — | 0090-elements-2.js |
| showResult | 3608 | 20 | — | 0090-elements-2.js |
| fitLines | 3630 | 27 | — | 0090-elements-2.js |
| mathResult | 3663 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3803 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3804 | 6 | — | 0090-elements-2.js |
| endsOpen | 3811 | 1 | — | 0090-elements-2.js |
| localMessage | 3812 | 13 | — | 0090-elements-2.js |
| sayable | 3833 | 1 | — | 0090-elements-2.js |
| POLE | 3834 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3835 | 1 | — | 0090-elements-2.js |
| typedCall | 3837 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3848 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3861 | 1 | — | 0100-giac-1.js |
| casKind | 3862 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3881 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3893 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3903 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3913 | 10 | — | 0100-giac-1.js |
| casHint | 3925 | 13 | — | 0100-giac-1.js |
| casLoad | 3941 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3945 | 9 | — | 0100-giac-1.js |
| casFailText | 3956 | 1 | — | 0100-giac-1.js |
| casPlain | 3963 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3964 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3969 | 6 | — | 0100-giac-1.js |
| casSame | 3976 | 5 | — | 0100-giac-1.js |
| casNum | 3997 | 6 | — | 0100-giac-1.js |
| casClose | 4005 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4010 | 1 | — | 0100-giac-1.js |
| listOf | 4011 | 1 | — | 0100-giac-1.js |
| casCheck | 4012 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4120 | 5 | — | 0100-giac-1.js |
| casDefinite | 4130 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4182 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4214 | 23 | — | 0100-giac-1.js |
| topSplit | 4238 | 9 | — | 0100-giac-1.js |
| casAngled | 4253 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4259 | 12 | — | 0100-giac-1.js |
| casTry | 4271 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4406 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4425 | 65 | — | 0100-giac-1.js |
| topArgs | 4491 | 10 | — | 0100-giac-1.js |
| engineForm | 4505 | 77 | — | 0100-giac-1.js |
| exactAgain | 4593 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4604 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4641 | 15 | — | 0100-giac-1.js |
| quantityName | 4656 | 1 | — | 0100-giac-1.js |
| dimText | 4658 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4670 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4675 | 25 | — | 0100-giac-1.js |
| showPreview | 4708 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4720 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4721 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4722 | 35 | — | 0100-giac-1.js |
| inchHint | 4760 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4771 | 1 | — | 0100-giac-1.js |
| symbolNote | 4772 | 18 | — | 0100-giac-1.js |
| inchNote | 4790 | 11 | — | 0100-giac-1.js |
| cutMessage | 4802 | 6 | — | 0100-giac-1.js |
| commit | 4821 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4833 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5081 | 1 | — | 0100-giac-1.js |
| keptStale | 5082 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5084 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5088 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5095 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5139 | 19 | — | 0100-giac-1.js |
| releaseKept | 5160 | 31 | kept | 0100-giac-1.js |
| keptCut | 5196 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5244 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5268 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5278 | 16 | — | 0100-giac-1.js |
| definitionMade | 5294 | 27 | — | 0100-giac-1.js |
| setInput | 5322 | 8 | — | 0100-giac-1.js |
| ansResolved | 5336 | 13 | — | 0110-giac-2.js |
| ansAgain | 5354 | 22 | ansLater | 0110-giac-2.js |
| announce | 5399 | 7 | — | 0110-giac-2.js |
| formBoxes | 5432 | 1 | — | 0110-giac-2.js |
| cfRow | 5434 | 1 | — | 0110-giac-2.js |
| cfCol | 5435 | 1 | — | 0110-giac-2.js |
| cfOp | 5436 | 1 | — | 0110-giac-2.js |
| cfBig | 5437 | 1 | — | 0110-giac-2.js |
| cfT | 5438 | 1 | — | 0110-giac-2.js |
| cfLbl | 5439 | 1 | — | 0110-giac-2.js |
| textWidth | 5539 | 1 | — | 0110-giac-2.js |
| cfTeX | 5541 | 1 | — | 0110-giac-2.js |
| renderTeX | 5542 | 4 | — | 0110-giac-2.js |
| scanBox | 5550 | 11 | — | 0110-giac-2.js |
| boxText | 5562 | 5 | — | 0110-giac-2.js |
| isName | 5567 | 1 | — | 0110-giac-2.js |
| asUnknown | 5570 | 5 | — | 0110-giac-2.js |
| formUnknown | 5578 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5580 | 9 | — | 0110-giac-2.js |
| formVar | 5590 | 5 | — | 0110-giac-2.js |
| formValue | 5595 | 10 | — | 0110-giac-2.js |
| eqNames | 5606 | 4 | — | 0110-giac-2.js |
| countEq | 5610 | 1 | — | 0110-giac-2.js |
| formProblems | 5612 | 36 | — | 0110-giac-2.js |
| formMissing | 5649 | 9 | — | 0110-giac-2.js |
| openForm | 5659 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5780 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5842 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5866 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5916 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5920 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5955 | 7 | — | 0110-giac-2.js |
| showCellPos | 5962 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5967 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5995 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6005 | 1 | — | 0110-giac-2.js |
| buildEquations | 6006 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6040 | 2 | — | 0110-giac-2.js |
| removeEquation | 6042 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6053 | 6 | — | 0110-giac-2.js |
| eqSide | 6060 | 5 | — | 0110-giac-2.js |
| solveExpr | 6065 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6079 | 4 | — | 0110-giac-2.js |
| closeForm | 6083 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6095 | 4 | — | 0110-giac-2.js |
| focusBox | 6102 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6111 | 11 | — | 0110-giac-2.js |
| formEnter | 6125 | 17 | — | 0110-giac-2.js |
| formChanged | 6142 | 63 | — | 0110-giac-2.js |
| revealResult | 6209 | 14 | — | 0110-giac-2.js |
| formInsert | 6224 | 17 | — | 0110-giac-2.js |
| formCalculate | 6241 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6266 | 8 | — | 0110-giac-2.js |
| formRestore | 6274 | 8 | — | 0110-giac-2.js |
| formRemember | 6283 | 19 | — | 0110-giac-2.js |
| keepDraft | 6305 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6310 | 5 | — | 0110-giac-2.js |
| formStep | 6316 | 14 | — | 0110-giac-2.js |
| formClear | 6330 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6341 | 23 | — | 0110-giac-2.js |
| matrixCells | 6365 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6375 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6388 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6405 | 6 | — | 0110-giac-2.js |
| pasteValue | 6413 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6421 | 10 | — | 0110-giac-2.js |
| pastedValues | 6432 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6443 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6498 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6506 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6532 | 27 | — | 0110-giac-2.js |
| parseBlock | 6559 | 17 | — | 0110-giac-2.js |
| formPaste | 6576 | 42 | — | 0110-giac-2.js |
| splitTop | 6620 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6631 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6674 | 8 | — | 0110-giac-2.js |
| hasX | 6688 | 1 | — | 0110-giac-2.js |
| hasVar | 6689 | 1 | — | 0110-giac-2.js |
| r6 | 6690 | 1 | — | 0110-giac-2.js |
| eqVars | 6691 | 4 | — | 0110-giac-2.js |
| formGraphable | 6695 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6715 | 11 | — | 0110-giac-2.js |
| around | 6726 | 1 | — | 0110-giac-2.js |
| pairText | 6727 | 1 | — | 0110-giac-2.js |
| formGraph | 6728 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6812 | 11 | — | 0120-giac-3.js |
| plotSystem | 6824 | 15 | — | 0120-giac-3.js |
| matrixRows | 6850 | 15 | — | 0120-giac-3.js |
| graphRoute | 6865 | 32 | — | 0120-giac-3.js |
| graphOf | 6897 | 23 | — | 0120-giac-3.js |
| graphLabel | 6921 | 2 | — | 0120-giac-3.js |
| plottable | 6928 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6937 | 1 | — | 0120-giac-3.js |
| beforeClose | 6939 | 4 | — | 0120-giac-3.js |
| selectBox | 6945 | 17 | — | 0120-giac-3.js |
| firstPart | 6964 | 5 | — | 0120-giac-3.js |
| lineRefs | 6976 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6977 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6999 | 18 | — | 0120-giac-3.js |
| insertText | 7020 | 7 | — | 0120-giac-3.js |
| wrapValue | 7027 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7041 | 7 | — | 0120-giac-3.js |
| roundHowText | 7049 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7055 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7080 | 4 | — | 0120-giac-3.js |
| halfUlp | 7085 | 5 | — | 0120-giac-3.js |
| applyUnc | 7092 | 9 | — | 0120-giac-3.js |
| settlePM | 7105 | 1 | — | 0120-giac-3.js |
| settleUnc | 7110 | 21 | — | 0120-giac-3.js |
| pmRight | 7149 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7150 | 1 | — | 0120-giac-3.js |
| lossKind | 7151 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7166 | 1 | — | 0120-giac-3.js |
| lossFound | 7169 | 17 | — | 0120-giac-3.js |
| settleLoss | 7188 | 31 | — | 0120-giac-3.js |
| lossPreview | 7221 | 6 | — | 0120-giac-3.js |
| decParts | 7228 | 6 | — | 0120-giac-3.js |
| sigDigits | 7235 | 1 | — | 0120-giac-3.js |
| roundSig | 7237 | 12 | — | 0120-giac-3.js |
| decAgree | 7250 | 7 | — | 0120-giac-3.js |
| curPrecision | 7258 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7262 | 1 | — | 0120-giac-3.js |
| ansBack | 7278 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7297 | 1 | — | 0120-giac-3.js |
| hpGet | 7298 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7300 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7304 | 5 | — | 0120-giac-3.js |
| refApprox | 7310 | 10 | — | 0120-giac-3.js |
| refineRefs | 7324 | 20 | — | 0120-giac-3.js |
| lineAgain | 7347 | 1 | — | 0120-giac-3.js |
| bigExact | 7348 | 15 | — | 0120-giac-3.js |
| endsWithValue | 7375 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7387 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7393 | 4 | — | 0120-giac-3.js |
| insertResult | 7398 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7432 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7441 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7443 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7449 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7450 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7458 | 1 | — | 0120-giac-3.js |
| renderHistory | 7466 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7505 | 4 | — | 0120-giac-3.js |
| drawOlder | 7509 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7524 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7528 | 12 | — | 0120-giac-3.js |
| historyItem | 7541 | 60 | — | 0120-giac-3.js |
| fitResultBox | 7603 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7629 | 16 | — | 0120-giac-3.js |
| oneItems | 7650 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7651 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7652 | 11 | — | 0120-giac-3.js |
| oneLines | 7663 | 14 | — | 0120-giac-3.js |
| edgeFade | 7679 | 6 | — | 0120-giac-3.js |
| fadeSel | 7689 | 1 | — | 0120-giac-3.js |
| fadesIn | 7690 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7703 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7712 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7738 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7789 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7790 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7798 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7830 | 89 | — | 0120-giac-3.js |
| functionOfX | 7922 | 8 | — | 0120-giac-3.js |
| outerParens | 7931 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7950 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8009 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8019 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8029 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8042 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8046 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8058 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8069 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8072 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8092 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8098 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8099 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8106 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8133 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8153 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8263 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8305 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8494 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8559 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8591 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8611 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9723 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9735 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9758 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9761 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9765 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9782 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9783 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9795 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9806 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9868 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9907 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10020 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10062 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10069 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10070 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10083 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10084 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10085 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10091 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10117 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10125 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10191 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10233 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10242 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10251 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10260 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10270 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10284 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10300 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10305 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10317 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10318 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10319 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10320 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10324 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10327 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10335 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10336 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10348 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10349 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10351 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10379 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10394 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10395 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10405 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10418 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10452 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10464 | 102 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10567 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10576 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10593 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10602 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10623 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10629 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10650 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10656 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10666 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10681 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10713 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10718 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10755 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10768 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10812 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10879 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10887 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10907 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10912 | 14 | — | 0160-examples.js |
| runStarter | 10926 | 6 | nextOpts | 0160-examples.js |
| useExample | 11074 | 5 | — | 0160-examples.js |
| openExamples | 11079 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11113 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11148 | 7 | — | 0170-catalogs.js |
| catName | 11192 | 1 | — | 0170-catalogs.js |
| openCatalog | 11327 | 73 | — | 0170-catalogs.js |
| catalogRow | 11400 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11433 | 11 | — | 0170-catalogs.js |
| useItem | 11444 | 5 | — | 0170-catalogs.js |
| unitText | 11486 | 5 | — | 0170-catalogs.js |
| loadSugData | 11491 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11498 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11526 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11537 | 15 | — | 0170-catalogs.js |
| unitsIn | 11554 | 14 | — | 0170-catalogs.js |
| unitNote | 11568 | 1 | — | 0170-catalogs.js |
| conversionChips | 11570 | 13 | — | 0170-catalogs.js |
| nameChips | 11585 | 40 | — | 0170-catalogs.js |
| unitCategory | 11626 | 4 | — | 0170-catalogs.js |
| showSuggest | 11630 | 11 | — | 0170-catalogs.js |
| applySuggest | 11642 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11663 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11703 | 62 | — | 0170-catalogs.js |
| argContext | 11770 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11788 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11823 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11851 | 1 | — | 0180-plot.js |
| topParts | 11853 | 12 | — | 0180-plot.js |
| topEquals | 11866 | 9 | — | 0180-plot.js |
| lineItems | 11878 | 28 | — | 0180-plot.js |
| equal2dKey | 11910 | 1 | — | 0180-plot.js |
| equal2dFor | 11911 | 9 | — | 0180-plot.js |
| plotItems | 11920 | 7 | — | 0180-plot.js |
| boxKind | 11928 | 1 | — | 0180-plot.js |
| tRange | 11930 | 1 | — | 0180-plot.js |
| sampleCurve | 11932 | 27 | — | 0180-plot.js |
| marchCells | 11961 | 48 | — | 0180-plot.js |
| gridAxis | 12009 | 1 | — | 0180-plot.js |
| computeImplicit | 12011 | 45 | — | 0180-plot.js |
| implicitWindow | 12057 | 8 | — | 0180-plot.js |
| shownExpr | 12068 | 1 | — | 0180-plot.js |
| setItems | 12069 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12106 | 1 | — | 0190-sliders.js |
| sliderLetters | 12108 | 13 | — | 0190-sliders.js |
| withSliders | 12122 | 4 | — | 0190-sliders.js |
| sliderOf | 12129 | 9 | — | 0190-sliders.js |
| sliderSet | 12138 | 5 | — | 0190-sliders.js |
| sliderNum | 12144 | 5 | — | 0190-sliders.js |
| sliderValues | 12149 | 5 | — | 0190-sliders.js |
| sliderShown | 12154 | 1 | — | 0190-sliders.js |
| sliderBox | 12157 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12283 | 22 | — | 0190-sliders.js |
| sliderGif | 12307 | 39 | — | 0190-sliders.js |
| frameWithBand | 12347 | 12 | — | 0190-sliders.js |
| closedCurve | 12361 | 6 | — | 0190-sliders.js |
| selfCrossings | 12373 | 35 | — | 0190-sliders.js |
| crossesItself | 12408 | 38 | — | 0190-sliders.js |
| overlapShare | 12449 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12485 | 1 | — | 0190-sliders.js |
| curveValue | 12486 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12500 | 23 | — | 0190-sliders.js |
| computeCurves | 12523 | 9 | — | 0190-sliders.js |
| curvesBox | 12533 | 8 | — | 0190-sliders.js |
| drawCurves | 12541 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12561 | 10 | — | 0190-sliders.js |
| openPlot | 12571 | 174 | — | 0190-sliders.js |
| openPlotWith | 12753 | 30 | — | 0190-sliders.js |
| askEngine | 12789 | 4 | — | 0190-sliders.js |
| numValue | 12797 | 4 | — | 0190-sliders.js |
| exactText | 12802 | 4 | — | 0190-sliders.js |
| applyPending | 12807 | 35 | — | 0190-sliders.js |
| compute | 12842 | 84 | — | 0190-sliders.js |
| autoView | 12926 | 50 | — | 0190-sliders.js |
| ctlRoom | 12977 | 4 | — | 0190-sliders.js |
| withoutRoom | 12982 | 5 | — | 0190-sliders.js |
| gifRoom | 12988 | 5 | — | 0190-sliders.js |
| niceStep | 12993 | 6 | — | 0190-sliders.js |
| engineNum | 13000 | 3 | — | 0190-sliders.js |
| fmt | 13004 | 7 | — | 0190-sliders.js |
| gridValues | 13013 | 8 | — | 0190-sliders.js |
| viewOk | 13022 | 4 | — | 0190-sliders.js |
| draw | 13026 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13137 | 27 | — | 0190-sliders.js |
| shortValue | 13166 | 10 | — | 0190-sliders.js |
| zoom | 13176 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13207 | 134 | — | 0190-sliders.js |
| showPoint | 13341 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13367 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13413 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13414 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13419 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13435 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13439 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13440 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13455 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13481 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13488 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13503 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13544 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13551 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13560 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13571 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13582 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13593 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13617 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13630 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13651 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13658 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13665 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13684 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13702 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13704 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13717 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13744 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13746 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13751 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13764 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13772 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13774 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13793 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13816 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13822 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13829 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13848 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13874 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13886 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13899 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13906 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13907 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13909 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13910 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13916 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13933 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13960 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14027 | 56 | — | 0230-area.js |
| syncAreaBox | 14084 | 8 | — | 0230-area.js |
| setAreaOpen | 14094 | 11 | — | 0230-area.js |
| revToggled | 14107 | 11 | — | 0230-area.js |
| revFailed | 14126 | 6 | — | 0230-area.js |
| revLit | 14132 | 1 | — | 0230-area.js |
| revTo3d | 14133 | 25 | — | 0230-area.js |
| revHint | 14160 | 5 | — | 0230-area.js |
| revReady | 14167 | 7 | — | 0230-area.js |
| buildShapes | 14178 | 27 | — | 0230-area.js |
| buildShapes2d | 14205 | 1 | — | 0230-area.js |
| drawShape2d | 14208 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14219 | 19 | — | 0230-area.js |
| areaG | 14238 | 1 | — | 0230-area.js |
| areaTyped | 14242 | 1 | — | 0230-area.js |
| areaPairChanged | 14243 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14310 | 16 | — | 0230-area.js |
| findCrossings | 14328 | 32 | — | 0230-area.js |
| niceNumber | 14362 | 14 | — | 0230-area.js |
| short | 14376 | 1 | — | 0230-area.js |
| numberPart | 14378 | 4 | — | 0230-area.js |
| splitRoots | 14383 | 8 | — | 0230-area.js |
| computeArea | 14394 | 9 | — | 0230-area.js |
| areaKey | 14404 | 4 | — | 0230-area.js |
| showAreaMode | 14408 | 7 | — | 0230-area.js |
| setAreaMode | 14415 | 11 | — | 0230-area.js |
| revealArea | 14427 | 9 | — | 0230-area.js |
| computeAreaOnly | 14437 | 72 | — | 0230-area.js |
| numberPartVec | 14509 | 1 | — | 0230-area.js |
| seriesY | 14512 | 11 | — | 0230-area.js |
| drawArea | 14523 | 88 | — | 0230-area.js |
| fmtK | 14612 | 5 | — | 0230-area.js |
| revState | 14618 | 4 | — | 0230-area.js |
| revUndoable | 14622 | 12 | — | 0230-area.js |
| revRestore | 14634 | 7 | — | 0230-area.js |
| revOpen | 14642 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14661 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14662 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14664 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14667 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14676 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14679 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14691 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14725 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14732 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14740 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14760 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14770 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14774 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14829 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14831 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14969 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14996 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15075 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15217 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15249 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15262 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15278 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15279 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15281 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15293 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15306 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15313 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15317 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15328 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15534 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15551 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15717 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15735 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15738 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15762 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15782 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15789 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15814 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15827 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15893 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16006 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16041 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16054 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16083 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16105 | 1 | — | 0260-volume.js |
| shapeTo3d | 16107 | 7 | — | 0260-volume.js |
| buildVolume3d | 16114 | 141 | — | 0260-volume.js |
| volumeAuto | 16257 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16269 | 5 | — | 0260-volume.js |
| drawSphere | 16276 | 25 | — | 0260-volume.js |
| clearVolume | 16302 | 8 | — | 0260-volume.js |
| setVolumeShade | 16312 | 14 | — | 0260-volume.js |
| solidNow | 16334 | 7 | — | 0260-volume.js |
| showSolidValues | 16341 | 17 | — | 0260-volume.js |
| solidRefresh | 16359 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16364 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16371 | 30 | — | 0260-volume.js |
| volumeSetup | 16402 | 10 | — | 0260-volume.js |
| realRegion | 16422 | 9 | — | 0260-volume.js |
| findRealRegion | 16431 | 58 | — | 0260-volume.js |
| signChanges | 16490 | 9 | — | 0260-volume.js |
| polar | 16499 | 1 | — | 0260-volume.js |
| regionExpr | 16502 | 6 | — | 0260-volume.js |
| regionNumeric | 16510 | 10 | — | 0260-volume.js |
| regionDigits | 16521 | 1 | — | 0260-volume.js |
| regionExact | 16527 | 1 | — | 0260-volume.js |
| regionIntegral | 16530 | 9 | — | 0260-volume.js |
| aboutValue | 16540 | 1 | — | 0260-volume.js |
| computeVolume | 16543 | 32 | — | 0260-volume.js |
| encOffer | 16578 | 9 | — | 0260-volume.js |
| computeSurface | 16589 | 64 | — | 0260-volume.js |
| encD | 16676 | 1 | — | 0260-volume.js |
| encGrid | 16678 | 5 | — | 0260-volume.js |
| encParts | 16684 | 22 | — | 0260-volume.js |
| encEdge | 16708 | 14 | — | 0260-volume.js |
| nearSimples | 16723 | 12 | — | 0260-volume.js |
| nearSimple | 16735 | 1 | — | 0260-volume.js |
| shiftSq | 16737 | 1 | — | 0260-volume.js |
| encValues | 16739 | 1 | — | 0260-volume.js |
| encRound | 16741 | 39 | — | 0260-volume.js |
| encRect | 16782 | 33 | — | 0260-volume.js |
| encSum | 16817 | 28 | — | 0260-volume.js |
| encNumeric | 16847 | 6 | — | 0260-volume.js |
| encText | 16854 | 12 | — | 0260-volume.js |
| encExpr | 16868 | 13 | — | 0260-volume.js |
| encIntegral | 16883 | 20 | — | 0260-volume.js |
| encRegion | 16906 | 34 | — | 0260-volume.js |
| computeEnclosed | 16941 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17030 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17031 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17045 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17062 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17064 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17163 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17235 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17252 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17252 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17254 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17261 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17276 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17284 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17290 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17324 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17334 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17345 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17429 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17435 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17453 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17526 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17528 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17537 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17562 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17593 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17659 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17679 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17692 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17703 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17704 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17710 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17760 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17761 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17767 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17791 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17800 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17831 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17838 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17841 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17848 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17866 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17870 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17885 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17890 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17891 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18066 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18079 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18129 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18137 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18153 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18187 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18205 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18206 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18213 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18219 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18231 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18236 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18251 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18270 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18291 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18341 | 10 | — | 0290-3d-plot-1.js |
| labText | 18352 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18355 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18356 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18367 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18382 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18387 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18406 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18421 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18450 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18452 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18454 | 1 | — | 0290-3d-plot-1.js |
| digits | 18456 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18466 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18470 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18477 | 29 | — | 0290-3d-plot-1.js |
| digText | 18507 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18516 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18518 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18520 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18524 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18536 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18616 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18625 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18641 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18648 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18812 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18839 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18868 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18889 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18901 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18914 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18927 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18987 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18990 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19019 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19097 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19128 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19170 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19216 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19223 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19229 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19238 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19243 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19249 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19250 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19251 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19255 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19256 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19257 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19265 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19317 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19341 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19398 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19428 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19459 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19483 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19490 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19545 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19552 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19763 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19782 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19825 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19828 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19829 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19831 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19835 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19841 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19956 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20004 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20024 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20159 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20172 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20229 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20350 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20515 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20558 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20758 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20779 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20781 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20792 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20811 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20842 | 1 | — | 0310-3d-plot-3.js |
| pp | 20844 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20847 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20854 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20864 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20871 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20909 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20949 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20957 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20964 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20994 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20996 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21003 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21020 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21034 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21109 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21224 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21294 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21323 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21376 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21401 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21460 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21472 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21724 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21728 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22511 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22524 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22545 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22576 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22796 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22797 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22799 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22808 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22809 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22811 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22814 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22815 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22821 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22832 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22833 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22846 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22879 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22891 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22911 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22934 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22958 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22979 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22994 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23014 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23039 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23049 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23072 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23101 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23623 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23629 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23631 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23650 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23708 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23712 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23718 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23726 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23738 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23938 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23941 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23944 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23945 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23946 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23972 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23979 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23991 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24000 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24020 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24043 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24049 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24053 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24072 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24110 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24154 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24188 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24190 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24191 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24197 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24199 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24211 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24224 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24236 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24247 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24266 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24279 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24301 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24308 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24320 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24325 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24370 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24398 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24413 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24450 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24518 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24727 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24752 | 14 | — | 0380-user-definitions.js |
| noteNames | 24767 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24779 | 20 | — | 0380-user-definitions.js |
| openDefs | 24799 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24948 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24956 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24974 | 9 | — | 0390-exchange-rates.js |
| openRates | 24983 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25017 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25024 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25035 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25045 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25080 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25095 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25106 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25119 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25130 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25166 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25179 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25186 | 12 | — | 0400-history-search-selection.js |
| selMore | 25198 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25228 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25233 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25244 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25248 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25261 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25266 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25291 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25316 | 12 | — | 0410-memory-keys.js |
| showMemory | 25328 | 4 | — | 0410-memory-keys.js |
| memOp | 25332 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25384 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25401 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25411 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25417 | 5 | — | 0420-what-is-new.js |
| closeNews | 25424 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25425 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25470 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25493 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25494 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25497 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25508 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25510 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25539 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25549 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25554 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25563 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25613 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25615 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25631 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25640 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25648 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25665 | 20 | — | 0430-display-digits-per-screen.js |
| decSmall | 25686 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25704 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25711 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25727 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25730 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25736 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25745 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25755 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25766 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25789 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25810 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25811 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25825 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25831 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25837 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25852 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25952 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25980 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25986 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25995 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26002 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26011 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26016 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26021 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26022 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26023 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26032 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26037 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26048 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26055 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26079 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26082 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26099 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26130 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26137 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26140 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26143 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26147 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26158 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26177 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26392 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26410 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26412 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26420 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26423 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26432 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26439 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26446 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26474 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26475 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26479 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26491 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26505 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26567 | 28 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26599 | 72 | — | 0440-everyday-calculations.js |
| splitExact | 26679 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26692 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26725 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26788 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26790 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26826 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26833 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26835 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26836 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26838 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26838 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26839 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26841 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26842 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26845 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26849 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26849 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26851 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26852 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26853 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26855 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26857 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26870 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26876 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26879 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26880 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26884 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 26943 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26953 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26963 | 94 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27063 | 77 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27142 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27191 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27264 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27304 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27309 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27315 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27373 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27380 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27382 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27402 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27403 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27404 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27406 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27409 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27410 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27456 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27471 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27475 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27481 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27487 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27533 | 1 | — | 0450-conversion.js |
| fuelFrom | 27534 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27537 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27556 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27558 | 5 | — | 0460-statistics-1.js |
| statNum | 27564 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27579 | 5 | — | 0460-statistics-1.js |
| statVal | 27588 | 4 | — | 0460-statistics-1.js |
| statPlain | 27599 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27620 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27632 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27643 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27656 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27663 | 4 | — | 0460-statistics-1.js |
| statMedian | 27673 | 1 | — | 0460-statistics-1.js |
| statSum | 27677 | 5 | — | 0460-statistics-1.js |
| statOne | 27683 | 17 | — | 0460-statistics-1.js |
| allSame | 27703 | 1 | — | 0460-statistics-1.js |
| statLine | 27706 | 17 | — | 0460-statistics-1.js |
| statR2 | 27725 | 10 | — | 0460-statistics-1.js |
| statModels | 27736 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27855 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27865 | 14 | — | 0460-statistics-1.js |
| slipKey | 27907 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27909 | 155 | — | 0460-statistics-1.js |
| importDecode | 28079 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28096 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28117 | 7 | — | 0460-statistics-1.js |
| importParse | 28125 | 33 | — | 0460-statistics-1.js |
| importFailText | 28158 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28169 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28184 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28259 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28284 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28290 | 2 | — | 0460-statistics-1.js |
| noteWord | 28293 | 1 | — | 0460-statistics-1.js |
| noteUses | 28295 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28304 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28955 | 9 | — | 0460-statistics-1.js |
| DISTS | 28965 | 7 | — | 0460-statistics-1.js |
| distCheck | 28974 | 7 | — | 0460-statistics-1.js |
| distPdf | 28982 | 14 | — | 0460-statistics-1.js |
| distMoments | 28997 | 7 | — | 0470-statistics-2.js |
| distRange | 29004 | 8 | — | 0470-statistics-2.js |
| distExpr | 29018 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29035 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29078 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29106 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29122 | 8 | — | 0470-statistics-2.js |
| tickNum | 29130 | 1 | — | 0470-statistics-2.js |
| binStep | 29134 | 10 | — | 0470-statistics-2.js |
| statPoly | 29145 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29166 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29168 | 1 | — | 0470-statistics-2.js |
| statsWith | 29172 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29178 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29878 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30241 | 1 | — | 0480-tools-1.js |
| toolMatches | 30242 | 6 | — | 0480-tools-1.js |
| toolTexts | 30253 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30266 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30275 | 4 | — | 0480-tools-1.js |
| toolMoment | 30284 | 1 | — | 0480-tools-1.js |
| toolCopy | 30285 | 1 | — | 0480-tools-1.js |
| toolKeep | 30286 | 1 | — | 0480-tools-1.js |
| toolMemo | 30288 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30289 | 1 | — | 0480-tools-1.js |
| itApi | 30290 | 8 | — | 0480-tools-1.js |
| loadCAD | 30299 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30305 | 4 | — | 0480-tools-1.js |
| cadApi | 30309 | 12 | — | 0480-tools-1.js |
| openCAD | 30321 | 4 | — | 0480-tools-1.js |
| pickCad | 30327 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30352 | 8 | — | 0480-tools-1.js |
| cadArrived | 30360 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30387 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30390 | 4 | — | 0480-tools-1.js |
| arApi | 30396 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30403 | 3 | — | 0480-tools-1.js |
| loadTech | 30409 | 4 | — | 0480-tools-1.js |
| jsonOf | 30413 | 1 | — | 0480-tools-1.js |
| techApi | 30414 | 23 | — | 0480-tools-1.js |
| openTech | 30437 | 3 | — | 0480-tools-1.js |
| addToolLine | 30442 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30453 | 1 | — | 0480-tools-1.js |
| itKindOf | 30458 | 15 | — | 0480-tools-1.js |
| itWork | 30473 | 4 | — | 0480-tools-1.js |
| itPreview | 30478 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30486 | 6 | — | 0480-tools-1.js |
| updateItBand | 30495 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30511 | 3 | — | 0480-tools-1.js |
| useTool | 30514 | 11 | — | 0480-tools-1.js |
| toolRow | 30525 | 5 | — | 0480-tools-1.js |
| openTools | 30530 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30573 | 2 | — | 0480-tools-1.js |
| PV | 30576 | 23 | — | 0480-tools-1.js |
| PHYS | 30601 | 144 | — | 0480-tools-1.js |
| sigDigits | 30746 | 8 | — | 0480-tools-1.js |
| sigRound | 30756 | 13 | — | 0480-tools-1.js |
| unitShow | 30770 | 1 | — | 0480-tools-1.js |
| supNum | 30771 | 1 | — | 0480-tools-1.js |
| unitDim | 30774 | 8 | — | 0480-tools-1.js |
| physValue | 30784 | 11 | — | 0480-tools-1.js |
| physParse | 30796 | 6 | — | 0480-tools-1.js |
| physSolve | 30803 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30843 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31040 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31041 | 1 | — | 0480-tools-1.js |
| prRng | 31044 | 5 | — | 0480-tools-1.js |
| prGcd | 31049 | 1 | — | 0480-tools-1.js |
| prQ | 31050 | 1 | — | 0480-tools-1.js |
| prQtext | 31051 | 1 | — | 0480-tools-1.js |
| prPoly | 31054 | 9 | — | 0480-tools-1.js |
| prMake | 31064 | 75 | — | 0480-tools-1.js |
| prSteps | 31140 | 1 | — | 0480-tools-1.js |
| prAsk | 31141 | 6 | — | 0480-tools-1.js |
| prAnswer | 31148 | 8 | — | 0480-tools-1.js |
| prParts | 31157 | 7 | — | 0480-tools-1.js |
| prJudge | 31165 | 23 | — | 0480-tools-1.js |
| prHint | 31189 | 11 | — | 0480-tools-1.js |
| prRedo | 31200 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31201 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31202 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31206 | 2 | — | 0480-tools-1.js |
| prIsIT | 31208 | 1 | — | 0480-tools-1.js |
| prSub | 31209 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31210 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31211 | 76 | — | 0480-tools-1.js |
| prAskIT | 31287 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31313 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31325 | 18 | — | 0480-tools-1.js |
| prHintIT | 31344 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31372 | 32 | — | 0480-tools-1.js |
| itGoName | 31520 | 6 | — | 0490-tools-2.js |
| itGo | 31526 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31531 | 23 | — | 0490-tools-2.js |
| openITIndex | 31554 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31568 | 13 | — | 0490-tools-2.js |
| prPrint | 31581 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31591 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31701 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31785 | 1 | — | 0490-tools-2.js |
| cardOf | 31794 | 1 | — | 0490-tools-2.js |
| levelName | 31795 | 1 | — | 0490-tools-2.js |
| openLearn | 31796 | 30 | — | 0490-tools-2.js |
| cardGraph | 31827 | 34 | — | 0490-tools-2.js |
| cardExample | 31862 | 18 | — | 0490-tools-2.js |
| cardSection | 31880 | 1 | — | 0490-tools-2.js |
| symLearned | 31897 | 1 | — | 0490-tools-2.js |
| symDictInto | 31898 | 26 | — | 0490-tools-2.js |
| symExample | 31926 | 5 | — | 0490-tools-2.js |
| symSlider | 31932 | 23 | — | 0490-tools-2.js |
| openSymCard | 31956 | 25 | — | 0490-tools-2.js |
| openSymPractice | 31983 | 33 | — | 0490-tools-2.js |
| openCard | 32017 | 34 | — | 0490-tools-2.js |
| autoArgs | 32052 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32062 | 27 | — | 0490-tools-2.js |
| keyWhere | 32093 | 8 | — | 0490-tools-2.js |
| howShown | 32101 | 1 | — | 0490-tools-2.js |
| howGo | 32102 | 1 | — | 0490-tools-2.js |
| howRow | 32103 | 9 | — | 0490-tools-2.js |
| cardForLine | 32113 | 24 | — | 0490-tools-2.js |
| cardKeys | 32138 | 1 | — | 0490-tools-2.js |
| cardHow | 32143 | 7 | — | 0490-tools-2.js |
| lsE | 32151 | 1 | — | 0490-tools-2.js |
| lsS | 32152 | 1 | — | 0490-tools-2.js |
| lessonFill | 32163 | 10 | — | 0490-tools-2.js |
| prHow | 32174 | 1 | — | 0490-tools-2.js |
| unitSheet | 32177 | 10 | — | 0490-tools-2.js |
| newestLine | 32190 | 1 | — | 0490-tools-2.js |
| openToolId | 32191 | 1 | — | 0490-tools-2.js |
| open3dTry | 32192 | 7 | — | 0490-tools-2.js |
| needLine | 32199 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32200 | 36 | — | 0490-tools-2.js |
| openAppCard | 32236 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32255 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32260 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32268 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32280 | 8 | — | 0500-lists.js |
| openLists | 32288 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32298 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32351 | 2 | — | 0510-result-actions.js |
| copyActs | 32353 | 1 | — | 0510-result-actions.js |
| valueSheet | 32354 | 6 | — | 0510-result-actions.js |
| resultSheet | 32362 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32376 | 7 | — | 0510-result-actions.js |
| keepResult | 32388 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32549 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32751 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32784 | 10 | — | 0520-settings.js |
| fitBar | 32798 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32809 | 10 | — | 0520-settings.js |
| precisionSheet | 32820 | 14 | — | 0520-settings.js |
| cycle | 32834 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32860 | 5 | — | 0530-about.js |
| shareApp | 32866 | 6 | — | 0530-about.js |
| sendFeedback | 32874 | 9 | — | 0530-about.js |
| openAbout | 32883 | 51 | — | 0530-about.js |
| loadLicenses | 32935 | 10 | — | 0530-about.js |
| openLicenses | 32945 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32978 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33015 | 5 | — | 0540-pro.js |
| openTerms | 33023 | 1 | — | 0540-pro.js |
| cautionLine | 33029 | 4 | — | 0540-pro.js |
| joinSentences | 33034 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33039 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33051 | 1 | — | 0540-pro.js |
| PRO_LINE | 33053 | 24 | — | 0540-pro.js |
| PRO_INFO | 33078 | 32 | — | 0540-pro.js |
| proFeatures | 33114 | 7 | — | 0540-pro.js |
| proIco | 33144 | 6 | — | 0540-pro.js |
| freeFeatures | 33151 | 6 | — | 0540-pro.js |
| openPro | 33157 | 7 | — | 0540-pro.js |
| proStrip | 33168 | 18 | — | 0540-pro.js |
| fillPro | 33186 | 78 | — | 0540-pro.js |
| buyPro | 33264 | 4 | — | 0540-pro.js |
| restorePro | 33268 | 5 | — | 0540-pro.js |
| proChanged | 33274 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33290 | 30 | — | 0550-export.js |
| plainNumber | 33321 | 5 | — | 0550-export.js |
| clearHistImport | 33334 | 4 | histImport | 0550-export.js |
| importHistory | 33338 | 6 | histImport | 0550-export.js |
| fitFormOk | 33358 | 1 | — | 0550-export.js |
| histArith | 33359 | 15 | — | 0550-export.js |
| histValueOk | 33374 | 1 | — | 0550-export.js |
| histDec | 33382 | 1 | — | 0550-export.js |
| histKindCell | 33388 | 1 | — | 0550-export.js |
| histSolFits | 33394 | 7 | — | 0550-export.js |
| histValueFits | 33404 | 13 | — | 0550-export.js |
| histToolFromFile | 33421 | 15 | — | 0550-export.js |
| histKeyExpr | 33437 | 1 | — | 0550-export.js |
| histFromComma | 33439 | 7 | — | 0550-export.js |
| histFromFile | 33450 | 6 | — | 0550-export.js |
| histExprFromFile | 33459 | 4 | — | 0550-export.js |
| histMinute | 33465 | 1 | — | 0550-export.js |
| histFileSame | 33478 | 21 | — | 0550-export.js |
| histAnswerKey | 33502 | 6 | — | 0550-export.js |
| histSameLine | 33508 | 7 | — | 0550-export.js |
| renumberRead | 33519 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33532 | 6 | — | 0550-export.js |
| parseHistoryFile | 33539 | 66 | — | 0550-export.js |
| histCsvKey | 33612 | 1 | — | 0550-export.js |
| readHistoryFile | 33621 | 66 | histPinned | 0550-export.js |
| historyFileText | 33691 | 1 | — | 0550-export.js |
| exportHistory | 33694 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33725 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33730 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33738 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33748 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33754 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33763 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33781 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33811 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33834 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33841 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33876 | 7 | — | 0570-back-pause.js |
| resetKeys | 33887 | 20 | — | 0570-back-pause.js |
| resetSheet | 33907 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33932 | 12 | — | 0570-back-pause.js |
| undoReady | 33946 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33950 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33952 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33955 | 7 | — | 0570-back-pause.js |
| resetAll | 33962 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33992 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33998 | 10 | — | 0570-back-pause.js |
| resetUndo | 34008 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34068 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34077 | 9 | — | 0570-back-pause.js |
| plainObj | 34086 | 1 | — | 0570-back-pause.js |
| nameOk | 34088 | 1 | — | 0570-back-pause.js |
| textOk | 34089 | 1 | — | 0570-back-pause.js |
| defVarOk | 34090 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34091 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34094 | 2 | — | 0570-back-pause.js |
| backupValue | 34097 | 50 | — | 0570-back-pause.js |
| backupCheck | 34150 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34199 | 4 | — | 0570-back-pause.js |
| utf8Size | 34224 | 10 | — | 0570-back-pause.js |
| megabytes | 34234 | 1 | — | 0570-back-pause.js |
| groupedInt | 34235 | 1 | — | 0570-back-pause.js |
| backupOver | 34237 | 35 | — | 0570-back-pause.js |
| backupData | 34273 | 23 | — | 0570-back-pause.js |
| backupExport | 34296 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34333 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34347 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34365 | 13 | — | 0570-back-pause.js |
| backupArrived | 34379 | 7 | — | 0570-back-pause.js |
| backupSheet | 34387 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 34413 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34462 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34463 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34496 | 3 | — | 0580-boot.js |
| activeSkin | 34499 | 1 | — | 0580-boot.js |
| skinFace | 34501 | 6 | — | 0580-boot.js |
| openSettingAt | 34508 | 8 | — | 0580-boot.js |
| openThemes | 34517 | 5 | — | 0580-boot.js |
| closeSkinTip | 34527 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34528 | 21 | skinTip | 0580-boot.js |
| tellBars | 34552 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34562 | 7 | — | 0580-boot.js |
| addKeyHint | 34570 | 4 | — | 0580-boot.js |
| syncKeyHints | 34574 | 6 | — | 0580-boot.js |
| fitKeyHints | 34582 | 13 | — | 0580-boot.js |
| applyTheme | 34596 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34627 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34651 | 20 | — | 0580-boot.js |
| chooseLanguage | 34674 | 5 | — | 0580-boot.js |
| langAutoLabel | 34680 | 5 | — | 0580-boot.js |
| langAutoNote | 34685 | 1 | — | 0580-boot.js |
| setLanguage | 34686 | 25 | — | 0580-boot.js |
| boot | 34735 | 28 | — | 0580-boot.js |
| startupMark | 34768 | 8 | — | 0580-boot.js |
| startEngine | 34776 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
