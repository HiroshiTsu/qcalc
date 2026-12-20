# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,848、ページの関数の一番上の関数 1,526、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21681 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29176 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28302 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23054 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21425 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4833 | 240 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26161 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24471 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15281 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32547 | 202 | settings | 0520-settings.js |
| liquidPaint | 20511 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23691 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8269 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30841 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19505 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12524 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17844 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15504 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18601 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20303 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29876 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27907 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24776 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30599 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16067 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15028 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14784 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13160 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19977 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4271 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10528 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1314 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2304 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26391 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1213 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10000 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1321 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1810 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2045 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24948 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7437 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2269 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25054 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28180 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1318 | 45 | 2 | keepLine, releaseKept |
| histSel | 1294 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1323 | 7 | 2 | liveCell, liveCellOff |
| page | 1605 | 7 | 2 | setPage, settingsChanged |
| sugData | 11413 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34476 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1294 | 4 | 2 | closeNews, showNews |
| fromBand | 1324 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4810 | 3 | 2 | commit, commitWork |
| skinTip | 34541 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1294 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1323 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1394 | 2 | 2 | autoFold, foldKeys |
| stopping | 4810 | 2 | 2 | commit, commitWork |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1294 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1322 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4810 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10859 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11413 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11413 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33329 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 25611 | 4 | 1 | digitsMark |
| histReveal | 1327 | 3 | 1 | revealHistLine |
| pinch | 1454 | 3 | 1 | bindPinch |
| olderJob | 7437 | 3 | 1 | renderHistory |
| engineName | 32848 | 3 | 1 | startEngine |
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
| commitWork | 4833 | 240 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5088 | 1 | — | 0100-giac-1.js |
| keptStale | 5089 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5091 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5095 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5102 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5146 | 19 | — | 0100-giac-1.js |
| releaseKept | 5167 | 31 | kept | 0100-giac-1.js |
| keptCut | 5203 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5251 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5275 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5285 | 16 | — | 0100-giac-1.js |
| definitionMade | 5301 | 27 | — | 0100-giac-1.js |
| setInput | 5329 | 8 | — | 0100-giac-1.js |
| ansResolved | 5343 | 13 | — | 0110-giac-2.js |
| ansAgain | 5361 | 22 | ansLater | 0110-giac-2.js |
| announce | 5406 | 7 | — | 0110-giac-2.js |
| formBoxes | 5439 | 1 | — | 0110-giac-2.js |
| cfRow | 5441 | 1 | — | 0110-giac-2.js |
| cfCol | 5442 | 1 | — | 0110-giac-2.js |
| cfOp | 5443 | 1 | — | 0110-giac-2.js |
| cfBig | 5444 | 1 | — | 0110-giac-2.js |
| cfT | 5445 | 1 | — | 0110-giac-2.js |
| cfLbl | 5446 | 1 | — | 0110-giac-2.js |
| textWidth | 5546 | 1 | — | 0110-giac-2.js |
| cfTeX | 5548 | 1 | — | 0110-giac-2.js |
| renderTeX | 5549 | 4 | — | 0110-giac-2.js |
| scanBox | 5557 | 11 | — | 0110-giac-2.js |
| boxText | 5569 | 5 | — | 0110-giac-2.js |
| isName | 5574 | 1 | — | 0110-giac-2.js |
| asUnknown | 5577 | 5 | — | 0110-giac-2.js |
| formUnknown | 5585 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5587 | 9 | — | 0110-giac-2.js |
| formVar | 5597 | 5 | — | 0110-giac-2.js |
| formValue | 5602 | 10 | — | 0110-giac-2.js |
| eqNames | 5613 | 4 | — | 0110-giac-2.js |
| countEq | 5617 | 1 | — | 0110-giac-2.js |
| formProblems | 5619 | 36 | — | 0110-giac-2.js |
| formMissing | 5656 | 9 | — | 0110-giac-2.js |
| openForm | 5666 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5787 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5849 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5873 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5923 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5927 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5962 | 7 | — | 0110-giac-2.js |
| showCellPos | 5969 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5974 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6002 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6012 | 1 | — | 0110-giac-2.js |
| buildEquations | 6013 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6047 | 2 | — | 0110-giac-2.js |
| removeEquation | 6049 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6060 | 6 | — | 0110-giac-2.js |
| eqSide | 6067 | 5 | — | 0110-giac-2.js |
| solveExpr | 6072 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6086 | 4 | — | 0110-giac-2.js |
| closeForm | 6090 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6102 | 4 | — | 0110-giac-2.js |
| focusBox | 6109 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6118 | 11 | — | 0110-giac-2.js |
| formEnter | 6132 | 17 | — | 0110-giac-2.js |
| formChanged | 6149 | 63 | — | 0110-giac-2.js |
| revealResult | 6216 | 14 | — | 0110-giac-2.js |
| formInsert | 6231 | 17 | — | 0110-giac-2.js |
| formCalculate | 6248 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6273 | 8 | — | 0110-giac-2.js |
| formRestore | 6281 | 8 | — | 0110-giac-2.js |
| formRemember | 6290 | 19 | — | 0110-giac-2.js |
| keepDraft | 6312 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6317 | 5 | — | 0110-giac-2.js |
| formStep | 6323 | 14 | — | 0110-giac-2.js |
| formClear | 6337 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6348 | 23 | — | 0110-giac-2.js |
| matrixCells | 6372 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6382 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6395 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6412 | 6 | — | 0110-giac-2.js |
| pasteValue | 6420 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6428 | 10 | — | 0110-giac-2.js |
| pastedValues | 6439 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6450 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6505 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6513 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6539 | 27 | — | 0110-giac-2.js |
| parseBlock | 6566 | 17 | — | 0110-giac-2.js |
| formPaste | 6583 | 42 | — | 0110-giac-2.js |
| splitTop | 6627 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6638 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6681 | 8 | — | 0110-giac-2.js |
| hasX | 6695 | 1 | — | 0110-giac-2.js |
| hasVar | 6696 | 1 | — | 0110-giac-2.js |
| r6 | 6697 | 1 | — | 0110-giac-2.js |
| eqVars | 6698 | 4 | — | 0110-giac-2.js |
| formGraphable | 6702 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6722 | 11 | — | 0110-giac-2.js |
| around | 6733 | 1 | — | 0110-giac-2.js |
| pairText | 6734 | 1 | — | 0110-giac-2.js |
| formGraph | 6735 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6819 | 11 | — | 0120-giac-3.js |
| plotSystem | 6831 | 15 | — | 0120-giac-3.js |
| matrixRows | 6857 | 15 | — | 0120-giac-3.js |
| graphRoute | 6872 | 32 | — | 0120-giac-3.js |
| graphOf | 6904 | 23 | — | 0120-giac-3.js |
| graphLabel | 6928 | 2 | — | 0120-giac-3.js |
| plottable | 6935 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6944 | 1 | — | 0120-giac-3.js |
| beforeClose | 6946 | 4 | — | 0120-giac-3.js |
| selectBox | 6952 | 17 | — | 0120-giac-3.js |
| firstPart | 6971 | 5 | — | 0120-giac-3.js |
| lineRefs | 6983 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6984 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7006 | 16 | — | 0120-giac-3.js |
| insertText | 7025 | 7 | — | 0120-giac-3.js |
| wrapValue | 7032 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7046 | 7 | — | 0120-giac-3.js |
| roundHowText | 7054 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7060 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7085 | 4 | — | 0120-giac-3.js |
| halfUlp | 7090 | 5 | — | 0120-giac-3.js |
| applyUnc | 7097 | 9 | — | 0120-giac-3.js |
| settlePM | 7110 | 1 | — | 0120-giac-3.js |
| settleUnc | 7115 | 14 | — | 0120-giac-3.js |
| pmRight | 7147 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7148 | 1 | — | 0120-giac-3.js |
| lossKind | 7149 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7164 | 1 | — | 0120-giac-3.js |
| lossFound | 7167 | 17 | — | 0120-giac-3.js |
| settleLoss | 7186 | 31 | — | 0120-giac-3.js |
| lossPreview | 7219 | 6 | — | 0120-giac-3.js |
| decParts | 7226 | 6 | — | 0120-giac-3.js |
| sigDigits | 7233 | 1 | — | 0120-giac-3.js |
| roundSig | 7235 | 12 | — | 0120-giac-3.js |
| decAgree | 7248 | 7 | — | 0120-giac-3.js |
| curPrecision | 7256 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7260 | 1 | — | 0120-giac-3.js |
| ansBack | 7276 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7290 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7292 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7296 | 5 | — | 0120-giac-3.js |
| refApprox | 7302 | 10 | — | 0120-giac-3.js |
| refineRefs | 7316 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7347 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7359 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7365 | 4 | — | 0120-giac-3.js |
| insertResult | 7370 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7404 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7413 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7415 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7421 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7422 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7430 | 1 | — | 0120-giac-3.js |
| renderHistory | 7438 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7477 | 4 | — | 0120-giac-3.js |
| drawOlder | 7481 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7496 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7500 | 12 | — | 0120-giac-3.js |
| historyItem | 7513 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7567 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7593 | 16 | — | 0120-giac-3.js |
| oneItems | 7614 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7615 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7616 | 11 | — | 0120-giac-3.js |
| oneLines | 7627 | 14 | — | 0120-giac-3.js |
| edgeFade | 7643 | 6 | — | 0120-giac-3.js |
| fadeSel | 7653 | 1 | — | 0120-giac-3.js |
| fadesIn | 7654 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7667 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7676 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7702 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7753 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7754 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7762 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7794 | 89 | — | 0120-giac-3.js |
| functionOfX | 7886 | 8 | — | 0120-giac-3.js |
| outerParens | 7895 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7914 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7973 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7983 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7993 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8006 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8010 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8022 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8033 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8036 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8056 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8062 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8063 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8070 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8097 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8117 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8227 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8269 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8458 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8523 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8555 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8575 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9687 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9699 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9722 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9725 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9729 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9746 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9747 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9759 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9770 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9832 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9871 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9984 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10026 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10033 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10034 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10047 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10048 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10049 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10055 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10081 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10089 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10155 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10197 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10206 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10215 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10224 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10234 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10248 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10264 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10269 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10281 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10282 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10283 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10284 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10288 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10291 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10299 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10300 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10312 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10313 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10315 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10343 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10358 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10359 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10369 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10382 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10416 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10428 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10520 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10529 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10546 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10555 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10576 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10582 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10603 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10609 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10619 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10634 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10666 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10671 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10708 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10721 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10765 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10832 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10840 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10860 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10865 | 14 | — | 0160-examples.js |
| runStarter | 10879 | 6 | nextOpts | 0160-examples.js |
| useExample | 11027 | 5 | — | 0160-examples.js |
| openExamples | 11032 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11066 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11101 | 7 | — | 0170-catalogs.js |
| catName | 11145 | 1 | — | 0170-catalogs.js |
| openCatalog | 11280 | 73 | — | 0170-catalogs.js |
| catalogRow | 11353 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11386 | 11 | — | 0170-catalogs.js |
| useItem | 11397 | 5 | — | 0170-catalogs.js |
| unitText | 11439 | 5 | — | 0170-catalogs.js |
| loadSugData | 11444 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11451 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11479 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11490 | 15 | — | 0170-catalogs.js |
| unitsIn | 11507 | 14 | — | 0170-catalogs.js |
| unitNote | 11521 | 1 | — | 0170-catalogs.js |
| conversionChips | 11523 | 13 | — | 0170-catalogs.js |
| nameChips | 11538 | 40 | — | 0170-catalogs.js |
| unitCategory | 11579 | 4 | — | 0170-catalogs.js |
| showSuggest | 11583 | 11 | — | 0170-catalogs.js |
| applySuggest | 11595 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11616 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11656 | 62 | — | 0170-catalogs.js |
| argContext | 11723 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11741 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11776 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11804 | 1 | — | 0180-plot.js |
| topParts | 11806 | 12 | — | 0180-plot.js |
| topEquals | 11819 | 9 | — | 0180-plot.js |
| lineItems | 11831 | 28 | — | 0180-plot.js |
| equal2dKey | 11863 | 1 | — | 0180-plot.js |
| equal2dFor | 11864 | 9 | — | 0180-plot.js |
| plotItems | 11873 | 7 | — | 0180-plot.js |
| boxKind | 11881 | 1 | — | 0180-plot.js |
| tRange | 11883 | 1 | — | 0180-plot.js |
| sampleCurve | 11885 | 27 | — | 0180-plot.js |
| marchCells | 11914 | 48 | — | 0180-plot.js |
| gridAxis | 11962 | 1 | — | 0180-plot.js |
| computeImplicit | 11964 | 45 | — | 0180-plot.js |
| implicitWindow | 12010 | 8 | — | 0180-plot.js |
| shownExpr | 12021 | 1 | — | 0180-plot.js |
| setItems | 12022 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12059 | 1 | — | 0190-sliders.js |
| sliderLetters | 12061 | 13 | — | 0190-sliders.js |
| withSliders | 12075 | 4 | — | 0190-sliders.js |
| sliderOf | 12082 | 9 | — | 0190-sliders.js |
| sliderSet | 12091 | 5 | — | 0190-sliders.js |
| sliderNum | 12097 | 5 | — | 0190-sliders.js |
| sliderValues | 12102 | 5 | — | 0190-sliders.js |
| sliderShown | 12107 | 1 | — | 0190-sliders.js |
| sliderBox | 12110 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12236 | 22 | — | 0190-sliders.js |
| sliderGif | 12260 | 39 | — | 0190-sliders.js |
| frameWithBand | 12300 | 12 | — | 0190-sliders.js |
| closedCurve | 12314 | 6 | — | 0190-sliders.js |
| selfCrossings | 12326 | 35 | — | 0190-sliders.js |
| crossesItself | 12361 | 38 | — | 0190-sliders.js |
| overlapShare | 12402 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12438 | 1 | — | 0190-sliders.js |
| curveValue | 12439 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12453 | 23 | — | 0190-sliders.js |
| computeCurves | 12476 | 9 | — | 0190-sliders.js |
| curvesBox | 12486 | 8 | — | 0190-sliders.js |
| drawCurves | 12494 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12514 | 10 | — | 0190-sliders.js |
| openPlot | 12524 | 174 | — | 0190-sliders.js |
| openPlotWith | 12706 | 30 | — | 0190-sliders.js |
| askEngine | 12742 | 4 | — | 0190-sliders.js |
| numValue | 12750 | 4 | — | 0190-sliders.js |
| exactText | 12755 | 4 | — | 0190-sliders.js |
| applyPending | 12760 | 35 | — | 0190-sliders.js |
| compute | 12795 | 84 | — | 0190-sliders.js |
| autoView | 12879 | 50 | — | 0190-sliders.js |
| ctlRoom | 12930 | 4 | — | 0190-sliders.js |
| withoutRoom | 12935 | 5 | — | 0190-sliders.js |
| gifRoom | 12941 | 5 | — | 0190-sliders.js |
| niceStep | 12946 | 6 | — | 0190-sliders.js |
| engineNum | 12953 | 3 | — | 0190-sliders.js |
| fmt | 12957 | 7 | — | 0190-sliders.js |
| gridValues | 12966 | 8 | — | 0190-sliders.js |
| viewOk | 12975 | 4 | — | 0190-sliders.js |
| draw | 12979 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13090 | 27 | — | 0190-sliders.js |
| shortValue | 13119 | 10 | — | 0190-sliders.js |
| zoom | 13129 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13160 | 134 | — | 0190-sliders.js |
| showPoint | 13294 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13320 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13366 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13367 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13372 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13388 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13392 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13393 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13408 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13434 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13441 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13456 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13501 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13502 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13504 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13513 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13524 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13535 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13546 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13570 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13583 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13604 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13611 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13618 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13637 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13657 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13670 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13697 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13699 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13704 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13725 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13727 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13746 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13769 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13775 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13782 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13801 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13827 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13839 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13852 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13859 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13860 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13862 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13863 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13869 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13886 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13913 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13980 | 56 | — | 0230-area.js |
| syncAreaBox | 14037 | 8 | — | 0230-area.js |
| setAreaOpen | 14047 | 11 | — | 0230-area.js |
| revToggled | 14060 | 11 | — | 0230-area.js |
| revFailed | 14079 | 6 | — | 0230-area.js |
| revLit | 14085 | 1 | — | 0230-area.js |
| revTo3d | 14086 | 25 | — | 0230-area.js |
| revHint | 14113 | 5 | — | 0230-area.js |
| revReady | 14120 | 7 | — | 0230-area.js |
| buildShapes | 14131 | 27 | — | 0230-area.js |
| buildShapes2d | 14158 | 1 | — | 0230-area.js |
| drawShape2d | 14161 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14172 | 19 | — | 0230-area.js |
| areaG | 14191 | 1 | — | 0230-area.js |
| areaTyped | 14195 | 1 | — | 0230-area.js |
| areaPairChanged | 14196 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14263 | 16 | — | 0230-area.js |
| findCrossings | 14281 | 32 | — | 0230-area.js |
| niceNumber | 14315 | 14 | — | 0230-area.js |
| short | 14329 | 1 | — | 0230-area.js |
| numberPart | 14331 | 4 | — | 0230-area.js |
| splitRoots | 14336 | 8 | — | 0230-area.js |
| computeArea | 14347 | 9 | — | 0230-area.js |
| areaKey | 14357 | 4 | — | 0230-area.js |
| showAreaMode | 14361 | 7 | — | 0230-area.js |
| setAreaMode | 14368 | 11 | — | 0230-area.js |
| revealArea | 14380 | 9 | — | 0230-area.js |
| computeAreaOnly | 14390 | 72 | — | 0230-area.js |
| numberPartVec | 14462 | 1 | — | 0230-area.js |
| seriesY | 14465 | 11 | — | 0230-area.js |
| drawArea | 14476 | 88 | — | 0230-area.js |
| fmtK | 14565 | 5 | — | 0230-area.js |
| revState | 14571 | 4 | — | 0230-area.js |
| revUndoable | 14575 | 12 | — | 0230-area.js |
| revRestore | 14587 | 7 | — | 0230-area.js |
| revOpen | 14595 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14614 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14615 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14617 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14620 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14629 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14632 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14644 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14678 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14685 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14693 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14713 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14723 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14727 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14782 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14784 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14922 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14949 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15028 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15170 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15202 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15215 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15231 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15232 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15234 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15246 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15259 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15266 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15270 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15281 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15487 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15504 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15670 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15688 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15691 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15715 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15735 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15742 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15767 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15780 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15846 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15959 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15994 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16007 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16036 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16058 | 1 | — | 0260-volume.js |
| shapeTo3d | 16060 | 7 | — | 0260-volume.js |
| buildVolume3d | 16067 | 141 | — | 0260-volume.js |
| volumeAuto | 16210 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16222 | 5 | — | 0260-volume.js |
| drawSphere | 16229 | 25 | — | 0260-volume.js |
| clearVolume | 16255 | 8 | — | 0260-volume.js |
| setVolumeShade | 16265 | 14 | — | 0260-volume.js |
| solidNow | 16287 | 7 | — | 0260-volume.js |
| showSolidValues | 16294 | 17 | — | 0260-volume.js |
| solidRefresh | 16312 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16317 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16324 | 30 | — | 0260-volume.js |
| volumeSetup | 16355 | 10 | — | 0260-volume.js |
| realRegion | 16375 | 9 | — | 0260-volume.js |
| findRealRegion | 16384 | 58 | — | 0260-volume.js |
| signChanges | 16443 | 9 | — | 0260-volume.js |
| polar | 16452 | 1 | — | 0260-volume.js |
| regionExpr | 16455 | 6 | — | 0260-volume.js |
| regionNumeric | 16463 | 10 | — | 0260-volume.js |
| regionDigits | 16474 | 1 | — | 0260-volume.js |
| regionExact | 16480 | 1 | — | 0260-volume.js |
| regionIntegral | 16483 | 9 | — | 0260-volume.js |
| aboutValue | 16493 | 1 | — | 0260-volume.js |
| computeVolume | 16496 | 32 | — | 0260-volume.js |
| encOffer | 16531 | 9 | — | 0260-volume.js |
| computeSurface | 16542 | 64 | — | 0260-volume.js |
| encD | 16629 | 1 | — | 0260-volume.js |
| encGrid | 16631 | 5 | — | 0260-volume.js |
| encParts | 16637 | 22 | — | 0260-volume.js |
| encEdge | 16661 | 14 | — | 0260-volume.js |
| nearSimples | 16676 | 12 | — | 0260-volume.js |
| nearSimple | 16688 | 1 | — | 0260-volume.js |
| shiftSq | 16690 | 1 | — | 0260-volume.js |
| encValues | 16692 | 1 | — | 0260-volume.js |
| encRound | 16694 | 39 | — | 0260-volume.js |
| encRect | 16735 | 33 | — | 0260-volume.js |
| encSum | 16770 | 28 | — | 0260-volume.js |
| encNumeric | 16800 | 6 | — | 0260-volume.js |
| encText | 16807 | 12 | — | 0260-volume.js |
| encExpr | 16821 | 13 | — | 0260-volume.js |
| encIntegral | 16836 | 20 | — | 0260-volume.js |
| encRegion | 16859 | 34 | — | 0260-volume.js |
| computeEnclosed | 16894 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16983 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16984 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16998 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17015 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17017 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17116 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17188 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17205 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17205 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17207 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17214 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17229 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17237 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17243 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17277 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17287 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17298 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17382 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17388 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17406 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17479 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17481 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17490 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17515 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17546 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17612 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17632 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17645 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17656 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17657 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17663 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17713 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17714 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17720 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17744 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17753 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17784 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17791 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17794 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17801 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17819 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17823 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17838 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17843 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17844 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18019 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18032 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18082 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18090 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18106 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18140 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18158 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18159 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18166 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18172 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18184 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18189 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18204 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18223 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18244 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18294 | 10 | — | 0290-3d-plot-1.js |
| labText | 18305 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18308 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18309 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18320 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18335 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18340 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18359 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18374 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18403 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18405 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18407 | 1 | — | 0290-3d-plot-1.js |
| digits | 18409 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18419 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18423 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18430 | 29 | — | 0290-3d-plot-1.js |
| digText | 18460 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18469 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18471 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18473 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18477 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18489 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18569 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18578 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18594 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18601 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18765 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18792 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18821 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18842 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18854 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18867 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18880 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18940 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18943 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18972 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19050 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19081 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19123 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19169 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19176 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19182 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19191 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19196 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19202 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19203 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19204 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19208 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19209 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19210 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19218 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19270 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19294 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19351 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19381 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19412 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19436 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19443 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19498 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19505 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19716 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19735 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19778 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19781 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19782 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19784 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19788 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19794 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19909 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19957 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19977 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20112 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20125 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20182 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20303 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20468 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20511 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20711 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20732 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20734 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20745 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20764 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20795 | 1 | — | 0310-3d-plot-3.js |
| pp | 20797 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20800 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20807 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20817 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20824 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20862 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20902 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20910 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20917 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20947 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20949 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20956 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20973 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20987 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21062 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21177 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21247 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21276 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21329 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21354 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21413 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21425 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21677 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21681 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22464 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22477 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22498 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22529 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22749 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22750 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22752 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22761 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22762 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22764 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22767 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22768 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22774 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22785 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22786 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22799 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22832 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22844 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22864 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22887 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22911 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22932 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22947 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22967 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22992 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23002 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23025 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23054 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23576 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23582 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23584 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23603 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23661 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23665 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23671 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23679 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23691 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23891 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23894 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23897 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23898 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23899 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23925 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23932 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23944 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23953 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23973 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23996 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24002 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24006 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24025 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24063 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24107 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24141 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24143 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24144 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24150 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24152 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24164 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24177 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24189 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24200 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24219 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24232 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24254 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24261 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24273 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24278 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24323 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24351 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24366 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24403 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24471 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24680 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24705 | 14 | — | 0380-user-definitions.js |
| noteNames | 24720 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24736 | 26 | — | 0380-user-definitions.js |
| renameDef | 24766 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24775 | 1 | — | 0380-user-definitions.js |
| openDefs | 24776 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 24923 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24931 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24949 | 9 | — | 0390-exchange-rates.js |
| openRates | 24958 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24992 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24999 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25010 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25020 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25055 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25070 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25081 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25092 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 25102 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25138 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25151 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25158 | 12 | — | 0400-history-search-selection.js |
| selMore | 25170 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25200 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25205 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25216 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25220 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25233 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25238 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25263 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25288 | 12 | — | 0410-memory-keys.js |
| showMemory | 25300 | 4 | — | 0410-memory-keys.js |
| memOp | 25304 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25356 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25373 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25383 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25389 | 5 | — | 0420-what-is-new.js |
| closeNews | 25396 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25397 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25442 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25465 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25466 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25469 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25480 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25482 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25511 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25521 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25526 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25535 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25585 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25587 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25603 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25612 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25620 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25637 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25659 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25677 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25684 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25700 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25703 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25709 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25718 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25728 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25739 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25762 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25783 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25784 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25798 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25804 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25810 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25825 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 25929 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 25936 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25964 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25970 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25979 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 25986 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25995 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26000 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26005 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26006 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26007 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26016 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26021 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26032 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26039 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26063 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26066 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26083 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26114 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26121 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26124 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26127 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26131 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26142 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26161 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26376 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26394 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26396 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26404 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26407 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26416 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26423 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26430 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26458 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26459 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26463 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26475 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26489 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26551 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26584 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26673 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26686 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26719 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26782 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26784 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26820 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26827 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26829 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26830 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26832 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26832 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26833 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26835 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26837 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26838 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26841 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26845 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26845 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26847 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26848 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26849 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26851 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26853 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26866 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26872 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26875 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26876 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26880 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 26941 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26951 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26961 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27064 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27139 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27189 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27262 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27302 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27307 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27313 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27371 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27378 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27380 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27400 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27401 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27402 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27404 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27407 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27408 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27454 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27469 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27473 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27479 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27485 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27531 | 1 | — | 0450-conversion.js |
| fuelFrom | 27532 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27535 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27554 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27556 | 5 | — | 0460-statistics-1.js |
| statNum | 27562 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27577 | 5 | — | 0460-statistics-1.js |
| statVal | 27586 | 4 | — | 0460-statistics-1.js |
| statPlain | 27597 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27618 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27630 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27641 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27654 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27661 | 4 | — | 0460-statistics-1.js |
| statMedian | 27671 | 1 | — | 0460-statistics-1.js |
| statSum | 27675 | 5 | — | 0460-statistics-1.js |
| statOne | 27681 | 17 | — | 0460-statistics-1.js |
| allSame | 27701 | 1 | — | 0460-statistics-1.js |
| statLine | 27704 | 17 | — | 0460-statistics-1.js |
| statR2 | 27723 | 10 | — | 0460-statistics-1.js |
| statModels | 27734 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27853 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27863 | 14 | — | 0460-statistics-1.js |
| slipKey | 27905 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27907 | 155 | — | 0460-statistics-1.js |
| importDecode | 28077 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28094 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28115 | 7 | — | 0460-statistics-1.js |
| importParse | 28123 | 33 | — | 0460-statistics-1.js |
| importFailText | 28156 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28167 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28182 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28257 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28282 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28288 | 2 | — | 0460-statistics-1.js |
| noteWord | 28291 | 1 | — | 0460-statistics-1.js |
| noteUses | 28293 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28302 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28953 | 9 | — | 0460-statistics-1.js |
| DISTS | 28963 | 7 | — | 0460-statistics-1.js |
| distCheck | 28972 | 7 | — | 0460-statistics-1.js |
| distPdf | 28980 | 14 | — | 0460-statistics-1.js |
| distMoments | 28995 | 7 | — | 0470-statistics-2.js |
| distRange | 29002 | 8 | — | 0470-statistics-2.js |
| distExpr | 29016 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29033 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29076 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29104 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29120 | 8 | — | 0470-statistics-2.js |
| tickNum | 29128 | 1 | — | 0470-statistics-2.js |
| binStep | 29132 | 10 | — | 0470-statistics-2.js |
| statPoly | 29143 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29164 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29166 | 1 | — | 0470-statistics-2.js |
| statsWith | 29170 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29176 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29876 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30239 | 1 | — | 0480-tools-1.js |
| toolMatches | 30240 | 6 | — | 0480-tools-1.js |
| toolTexts | 30251 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30264 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30273 | 4 | — | 0480-tools-1.js |
| toolMoment | 30282 | 1 | — | 0480-tools-1.js |
| toolCopy | 30283 | 1 | — | 0480-tools-1.js |
| toolKeep | 30284 | 1 | — | 0480-tools-1.js |
| toolMemo | 30286 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30287 | 1 | — | 0480-tools-1.js |
| itApi | 30288 | 8 | — | 0480-tools-1.js |
| loadCAD | 30297 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30303 | 4 | — | 0480-tools-1.js |
| cadApi | 30307 | 12 | — | 0480-tools-1.js |
| openCAD | 30319 | 4 | — | 0480-tools-1.js |
| pickCad | 30325 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30350 | 8 | — | 0480-tools-1.js |
| cadArrived | 30358 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30385 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30388 | 4 | — | 0480-tools-1.js |
| arApi | 30394 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30401 | 3 | — | 0480-tools-1.js |
| loadTech | 30407 | 4 | — | 0480-tools-1.js |
| jsonOf | 30411 | 1 | — | 0480-tools-1.js |
| techApi | 30412 | 23 | — | 0480-tools-1.js |
| openTech | 30435 | 3 | — | 0480-tools-1.js |
| addToolLine | 30440 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30451 | 1 | — | 0480-tools-1.js |
| itKindOf | 30456 | 15 | — | 0480-tools-1.js |
| itWork | 30471 | 4 | — | 0480-tools-1.js |
| itPreview | 30476 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30484 | 6 | — | 0480-tools-1.js |
| updateItBand | 30493 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30509 | 3 | — | 0480-tools-1.js |
| useTool | 30512 | 11 | — | 0480-tools-1.js |
| toolRow | 30523 | 5 | — | 0480-tools-1.js |
| openTools | 30528 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30571 | 2 | — | 0480-tools-1.js |
| PV | 30574 | 23 | — | 0480-tools-1.js |
| PHYS | 30599 | 144 | — | 0480-tools-1.js |
| sigDigits | 30744 | 8 | — | 0480-tools-1.js |
| sigRound | 30754 | 13 | — | 0480-tools-1.js |
| unitShow | 30768 | 1 | — | 0480-tools-1.js |
| supNum | 30769 | 1 | — | 0480-tools-1.js |
| unitDim | 30772 | 8 | — | 0480-tools-1.js |
| physValue | 30782 | 11 | — | 0480-tools-1.js |
| physParse | 30794 | 6 | — | 0480-tools-1.js |
| physSolve | 30801 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30841 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31038 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31039 | 1 | — | 0480-tools-1.js |
| prRng | 31042 | 5 | — | 0480-tools-1.js |
| prGcd | 31047 | 1 | — | 0480-tools-1.js |
| prQ | 31048 | 1 | — | 0480-tools-1.js |
| prQtext | 31049 | 1 | — | 0480-tools-1.js |
| prPoly | 31052 | 9 | — | 0480-tools-1.js |
| prMake | 31062 | 75 | — | 0480-tools-1.js |
| prSteps | 31138 | 1 | — | 0480-tools-1.js |
| prAsk | 31139 | 6 | — | 0480-tools-1.js |
| prAnswer | 31146 | 8 | — | 0480-tools-1.js |
| prParts | 31155 | 7 | — | 0480-tools-1.js |
| prJudge | 31163 | 23 | — | 0480-tools-1.js |
| prHint | 31187 | 11 | — | 0480-tools-1.js |
| prRedo | 31198 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31199 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31200 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31204 | 2 | — | 0480-tools-1.js |
| prIsIT | 31206 | 1 | — | 0480-tools-1.js |
| prSub | 31207 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31208 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31209 | 76 | — | 0480-tools-1.js |
| prAskIT | 31285 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31311 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31323 | 18 | — | 0480-tools-1.js |
| prHintIT | 31342 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31370 | 32 | — | 0480-tools-1.js |
| itGoName | 31518 | 6 | — | 0490-tools-2.js |
| itGo | 31524 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31529 | 23 | — | 0490-tools-2.js |
| openITIndex | 31552 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31566 | 13 | — | 0490-tools-2.js |
| prPrint | 31579 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31589 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31699 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31783 | 1 | — | 0490-tools-2.js |
| cardOf | 31792 | 1 | — | 0490-tools-2.js |
| levelName | 31793 | 1 | — | 0490-tools-2.js |
| openLearn | 31794 | 30 | — | 0490-tools-2.js |
| cardGraph | 31825 | 34 | — | 0490-tools-2.js |
| cardExample | 31860 | 18 | — | 0490-tools-2.js |
| cardSection | 31878 | 1 | — | 0490-tools-2.js |
| symLearned | 31895 | 1 | — | 0490-tools-2.js |
| symDictInto | 31896 | 26 | — | 0490-tools-2.js |
| symExample | 31924 | 5 | — | 0490-tools-2.js |
| symSlider | 31930 | 23 | — | 0490-tools-2.js |
| openSymCard | 31954 | 25 | — | 0490-tools-2.js |
| openSymPractice | 31981 | 33 | — | 0490-tools-2.js |
| openCard | 32015 | 34 | — | 0490-tools-2.js |
| autoArgs | 32050 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32060 | 27 | — | 0490-tools-2.js |
| keyWhere | 32091 | 8 | — | 0490-tools-2.js |
| howShown | 32099 | 1 | — | 0490-tools-2.js |
| howGo | 32100 | 1 | — | 0490-tools-2.js |
| howRow | 32101 | 9 | — | 0490-tools-2.js |
| cardForLine | 32111 | 24 | — | 0490-tools-2.js |
| cardKeys | 32136 | 1 | — | 0490-tools-2.js |
| cardHow | 32141 | 7 | — | 0490-tools-2.js |
| lsE | 32149 | 1 | — | 0490-tools-2.js |
| lsS | 32150 | 1 | — | 0490-tools-2.js |
| lessonFill | 32161 | 10 | — | 0490-tools-2.js |
| prHow | 32172 | 1 | — | 0490-tools-2.js |
| unitSheet | 32175 | 10 | — | 0490-tools-2.js |
| newestLine | 32188 | 1 | — | 0490-tools-2.js |
| openToolId | 32189 | 1 | — | 0490-tools-2.js |
| open3dTry | 32190 | 7 | — | 0490-tools-2.js |
| needLine | 32197 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32198 | 36 | — | 0490-tools-2.js |
| openAppCard | 32234 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32253 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32258 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32266 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32278 | 8 | — | 0500-lists.js |
| openLists | 32286 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32296 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32349 | 2 | — | 0510-result-actions.js |
| copyActs | 32351 | 1 | — | 0510-result-actions.js |
| valueSheet | 32352 | 6 | — | 0510-result-actions.js |
| resultSheet | 32360 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32374 | 7 | — | 0510-result-actions.js |
| keepResult | 32386 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32547 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32749 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32782 | 10 | — | 0520-settings.js |
| fitBar | 32796 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32807 | 10 | — | 0520-settings.js |
| precisionSheet | 32818 | 14 | — | 0520-settings.js |
| cycle | 32832 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32858 | 5 | — | 0530-about.js |
| shareApp | 32864 | 6 | — | 0530-about.js |
| sendFeedback | 32872 | 9 | — | 0530-about.js |
| openAbout | 32881 | 51 | — | 0530-about.js |
| loadLicenses | 32933 | 10 | — | 0530-about.js |
| openLicenses | 32943 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32976 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33013 | 5 | — | 0540-pro.js |
| openTerms | 33021 | 1 | — | 0540-pro.js |
| cautionLine | 33027 | 4 | — | 0540-pro.js |
| joinSentences | 33032 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33037 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33049 | 1 | — | 0540-pro.js |
| PRO_LINE | 33051 | 24 | — | 0540-pro.js |
| PRO_INFO | 33076 | 32 | — | 0540-pro.js |
| proFeatures | 33112 | 7 | — | 0540-pro.js |
| proIco | 33142 | 6 | — | 0540-pro.js |
| freeFeatures | 33149 | 6 | — | 0540-pro.js |
| openPro | 33155 | 7 | — | 0540-pro.js |
| proStrip | 33166 | 18 | — | 0540-pro.js |
| fillPro | 33184 | 78 | — | 0540-pro.js |
| buyPro | 33262 | 4 | — | 0540-pro.js |
| restorePro | 33266 | 5 | — | 0540-pro.js |
| proChanged | 33272 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33288 | 30 | — | 0550-export.js |
| plainNumber | 33319 | 5 | — | 0550-export.js |
| clearHistImport | 33332 | 4 | histImport | 0550-export.js |
| importHistory | 33336 | 6 | histImport | 0550-export.js |
| fitFormOk | 33356 | 1 | — | 0550-export.js |
| histArith | 33357 | 16 | — | 0550-export.js |
| histValueOk | 33373 | 1 | — | 0550-export.js |
| histDec | 33381 | 1 | — | 0550-export.js |
| histKindCell | 33387 | 1 | — | 0550-export.js |
| histSolFits | 33393 | 7 | — | 0550-export.js |
| histValueFits | 33403 | 14 | — | 0550-export.js |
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
| defineAll | 34417 | 12 | — | 0570-back-pause.js |
| backupApply | 34429 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34477 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34478 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34511 | 3 | — | 0580-boot.js |
| activeSkin | 34514 | 1 | — | 0580-boot.js |
| skinFace | 34516 | 6 | — | 0580-boot.js |
| openSettingAt | 34523 | 8 | — | 0580-boot.js |
| openThemes | 34532 | 5 | — | 0580-boot.js |
| closeSkinTip | 34542 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34543 | 21 | skinTip | 0580-boot.js |
| tellBars | 34567 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34577 | 7 | — | 0580-boot.js |
| addKeyHint | 34585 | 4 | — | 0580-boot.js |
| syncKeyHints | 34589 | 6 | — | 0580-boot.js |
| fitKeyHints | 34597 | 13 | — | 0580-boot.js |
| applyTheme | 34611 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34642 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34666 | 20 | — | 0580-boot.js |
| chooseLanguage | 34689 | 5 | — | 0580-boot.js |
| langAutoLabel | 34695 | 5 | — | 0580-boot.js |
| langAutoNote | 34700 | 1 | — | 0580-boot.js |
| setLanguage | 34701 | 25 | — | 0580-boot.js |
| boot | 34750 | 28 | — | 0580-boot.js |
| startupMark | 34783 | 8 | — | 0580-boot.js |
| startEngine | 34791 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
