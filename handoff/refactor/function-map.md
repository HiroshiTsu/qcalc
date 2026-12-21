# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,586、ページの関数の一番上の関数 1,561、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22013 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29725 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28786 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23386 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21757 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4913 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26646 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24803 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15613 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33149 | 202 | settings | 0520-settings.js |
| liquidPaint | 20843 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24023 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8505 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31427 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19837 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12856 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18176 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15836 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18933 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20635 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30459 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28392 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25108 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31185 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16399 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10715 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15360 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15116 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13492 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20309 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10863 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1387 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2377 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26876 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1285 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10238 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1394 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1883 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2118 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25280 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7662 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2342 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25408 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28665 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1391 | 45 | 2 | keepLine, releaseKept |
| histSel | 1367 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1396 | 7 | 2 | liveCell, liveCellOff |
| page | 1678 | 7 | 2 | setPage, settingsChanged |
| sugData | 11740 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35214 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1367 | 4 | 2 | closeNews, showNews |
| memory | 1369 | 4 | 2 | memAdd, memOp |
| fromBand | 1397 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4890 | 3 | 2 | commit, commitWork |
| stopping | 4890 | 3 | 2 | commit, commitWork |
| skinTip | 35279 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1367 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1396 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1467 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1367 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1395 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4890 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11202 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11740 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11740 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33943 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 46 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2945 | 11 | 1 | startEngine |
| ansNos | 1302 | 8 | 1 | setAnsNos |
| PRO | 878 | 6 | 1 | proChanged |
| keysFolded | 1927 | 6 | 1 | foldKeys |
| dualKeys | 1883 | 5 | 1 | applyDualKeys |
| histTouching | 1410 | 4 | 1 | histTouchEnd |
| rpnKeys | 1836 | 4 | 1 | buildKeypad |
| digitsSeen | 26091 | 4 | 1 | digitsMark |
| histReveal | 1400 | 3 | 1 | revealHistLine |
| pinch | 1527 | 3 | 1 | bindPinch |
| olderJob | 7662 | 3 | 1 | renderHistory |
| engineName | 33450 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1395 | 2 | 1 | showPreview |
| progEl | 2055 | 2 | 1 | progBand |
| previewTimer | 2945 | 2 | 1 | exprChanged |
| busyTimer | 4890 | 2 | 1 | commitWork |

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
| deviceLocale | 654 | 4 | — | 0050-number-format.js |
| localeFormat | 661 | 11 | — | 0050-number-format.js |
| groupLike | 679 | 14 | — | 0050-number-format.js |
| applyNumFmt | 694 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 713 | 13 | — | 0050-number-format.js |
| isDigit | 726 | 1 | — | 0050-number-format.js |
| ungroupDots | 732 | 4 | — | 0050-number-format.js |
| toInternal | 736 | 10 | — | 0050-number-format.js |
| toDisplay | 747 | 8 | — | 0050-number-format.js |
| mathSource | 758 | 13 | — | 0050-number-format.js |
| commaMath | 772 | 17 | — | 0050-number-format.js |
| decSign | 790 | 1 | — | 0050-number-format.js |
| digitSpaces | 802 | 20 | — | 0050-number-format.js |
| groupedRun | 825 | 11 | — | 0050-number-format.js |
| formatProblem | 837 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 879 | 8 | — | 0060-pro.js |
| proOffered | 887 | 1 | — | 0060-pro.js |
| hasPro | 888 | 1 | — | 0060-pro.js |
| proGate | 959 | 6 | — | 0060-pro.js |
| maxPrecision | 965 | 1 | — | 0060-pro.js |
| try3dLeft | 975 | 4 | — | 0060-pro.js |
| can3d | 979 | 1 | — | 0060-pro.js |
| may3d | 981 | 1 | — | 0060-pro.js |
| open3dOk | 983 | 6 | — | 0060-pro.js |
| startTry3d | 989 | 6 | — | 0060-pro.js |
| endTry3d | 996 | 7 | — | 0060-pro.js |
| showTry3d | 1003 | 1 | — | 0060-pro.js |
| trycadLeft | 1008 | 1 | — | 0060-pro.js |
| trycadMark | 1012 | 1 | — | 0060-pro.js |
| trycadWasOn | 1013 | 1 | — | 0060-pro.js |
| cadOk | 1014 | 12 | — | 0060-pro.js |
| endTrycad | 1026 | 6 | — | 0060-pro.js |
| left3d | 1034 | 6 | — | 0060-pro.js |
| reviewApi | 1064 | 4 | — | 0060-pro.js |
| reviewRec | 1068 | 1 | — | 0060-pro.js |
| installTime | 1076 | 6 | — | 0060-pro.js |
| reviewWhy | 1083 | 17 | — | 0060-pro.js |
| reviewMoment | 1101 | 6 | — | 0060-pro.js |
| askReview | 1107 | 6 | — | 0060-pro.js |
| reviewNote | 1113 | 1 | — | 0060-pro.js |
| noteUse | 1119 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1124 | 8 | — | 0060-pro.js |
| reviewDone | 1133 | 7 | — | 0060-pro.js |
| decimalsOnly | 1147 | 1 | — | 0060-pro.js |
| optsFor | 1148 | 4 | — | 0060-pro.js |
| addNotes | 1155 | 4 | — | 0060-pro.js |
| exactBeside | 1162 | 4 | — | 0060-pro.js |
| plainerForms | 1166 | 16 | — | 0060-pro.js |
| engineOpts | 1182 | 7 | — | 0060-pro.js |
| timeLimit | 1192 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1210 | 14 | — | 0070-history.js |
| histLineCheck | 1250 | 16 | — | 0070-history.js |
| validAnsNo | 1266 | 1 | — | 0070-history.js |
| histNoOf | 1284 | 1 | — | 0070-history.js |
| numberLines | 1287 | 6 | histNo | 0070-history.js |
| ansSkip | 1301 | 1 | — | 0070-history.js |
| setAnsNos | 1310 | 4 | ansNos | 0070-history.js |
| ansOf | 1316 | 13 | — | 0070-history.js |
| ansFollowHistory | 1331 | 12 | — | 0070-history.js |
| ansNowIndex | 1344 | 6 | — | 0070-history.js |
| saveHistoryNow | 1357 | 1 | — | 0070-history.js |
| trimHistory | 1360 | 6 | — | 0070-history.js |
| clip | 1372 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1421 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1427 | 1 | — | 0080-elements-1.js |
| histUser | 1428 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1429 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1455 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1470 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1481 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1503 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1509 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1528 | 1 | — | 0080-elements-1.js |
| pinchApply | 1531 | 9 | — | 0080-elements-1.js |
| freezeLong | 1544 | 9 | — | 0080-elements-1.js |
| thawLong | 1553 | 1 | — | 0080-elements-1.js |
| bindPinch | 1554 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1664 | 1 | — | 0080-elements-1.js |
| makeKey | 1703 | 44 | — | 0080-elements-1.js |
| bindPress | 1750 | 26 | — | 0080-elements-1.js |
| openVarPop | 1779 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1793 | 1 | — | 0080-elements-1.js |
| symPage | 1797 | 22 | — | 0080-elements-1.js |
| symFields | 1820 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1837 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1885 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1908 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1909 | 12 | — | 0080-elements-1.js |
| foldKeys | 1928 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1944 | 35 | — | 0080-elements-1.js |
| setPage | 1979 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1992 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2005 | 9 | — | 0080-elements-1.js |
| progOn | 2025 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2026 | 4 | — | 0080-elements-1.js |
| progType | 2031 | 7 | — | 0080-elements-1.js |
| progInt | 2039 | 5 | — | 0080-elements-1.js |
| progParts | 2044 | 11 | — | 0080-elements-1.js |
| progBand | 2056 | 10 | progEl | 0080-elements-1.js |
| progSave | 2066 | 1 | — | 0080-elements-1.js |
| rpnClean | 2082 | 9 | — | 0080-elements-1.js |
| rpnItem | 2092 | 8 | — | 0080-elements-1.js |
| rpnLine | 2101 | 1 | — | 0080-elements-1.js |
| rpnFill | 2103 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2110 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2117 | 1 | — | 0080-elements-1.js |
| rpnSave | 2119 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2120 | 1 | — | 0080-elements-1.js |
| rpnKey | 2124 | 7 | — | 0080-elements-1.js |
| rpnArg | 2134 | 14 | — | 0080-elements-1.js |
| rpnWork | 2151 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2161 | 1 | — | 0080-elements-1.js |
| rpnTake | 2162 | 15 | — | 0080-elements-1.js |
| rpnOp | 2177 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2202 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2213 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2224 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2230 | 7 | — | 0080-elements-1.js |
| rpnShown | 2241 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2254 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2285 | 6 | — | 0080-elements-1.js |
| progRefresh | 2292 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2297 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2343 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2348 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2366 | 8 | — | 0080-elements-1.js |
| tgt | 2378 | 1 | — | 0080-elements-1.js |
| targetChanged | 2379 | 1 | — | 0080-elements-1.js |
| boxSelected | 2381 | 1 | — | 0080-elements-1.js |
| insert | 2382 | 32 | — | 0080-elements-1.js |
| naturalKey | 2419 | 17 | — | 0080-elements-1.js |
| naturalMove | 2438 | 11 | — | 0080-elements-1.js |
| mlOn | 2456 | 1 | — | 0080-elements-1.js |
| mlLoad | 2457 | 10 | — | 0080-elements-1.js |
| mlSetup | 2468 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2497 | 1 | — | 0080-elements-1.js |
| mlFromField | 2500 | 12 | — | 0080-elements-1.js |
| mlChanged | 2513 | 12 | — | 0080-elements-1.js |
| mlTidy | 2528 | 5 | — | 0080-elements-1.js |
| mlWords | 2534 | 5 | — | 0080-elements-1.js |
| mlTeX | 2544 | 15 | — | 0080-elements-1.js |
| mlInsert | 2560 | 11 | — | 0080-elements-1.js |
| mlAction | 2572 | 9 | — | 0080-elements-1.js |
| action | 2581 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2671 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2789 | 14 | — | 0080-elements-1.js |
| autosize | 2803 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2825 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2832 | 15 | — | 0080-elements-1.js |
| revealX | 2847 | 15 | — | 0080-elements-1.js |
| focusExpr | 2862 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2880 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2912 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2928 | 7 | — | 0090-elements-2.js |
| normalizeField | 2935 | 7 | — | 0090-elements-2.js |
| noteField | 2952 | 9 | — | 0090-elements-2.js |
| stepField | 2961 | 13 | — | 0090-elements-2.js |
| syncTyping | 2976 | 1 | — | 0090-elements-2.js |
| exprChanged | 2977 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2998 | 1 | — | 0090-elements-2.js |
| updateMathView | 3002 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3032 | 8 | — | 0090-elements-2.js |
| mathMarks | 3043 | 9 | — | 0090-elements-2.js |
| naturalSource | 3055 | 8 | — | 0090-elements-2.js |
| revealAt | 3063 | 10 | — | 0090-elements-2.js |
| revealIn | 3074 | 5 | — | 0090-elements-2.js |
| inputNotes | 3108 | 72 | — | 0090-elements-2.js |
| withNotes | 3181 | 10 | — | 0090-elements-2.js |
| previewFor | 3193 | 25 | — | 0090-elements-2.js |
| runPreview | 3218 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3255 | 16 | — | 0090-elements-2.js |
| shownText | 3272 | 6 | — | 0090-elements-2.js |
| displayResult | 3278 | 6 | — | 0090-elements-2.js |
| copyResultText | 3286 | 5 | — | 0090-elements-2.js |
| latexOf | 3294 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3328 | 20 | — | 0090-elements-2.js |
| ungroupText | 3350 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3356 | 4 | — | 0090-elements-2.js |
| resultText | 3360 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3371 | 40 | — | 0090-elements-2.js |
| supText | 3424 | 1 | — | 0090-elements-2.js |
| topApprox | 3426 | 13 | — | 0090-elements-2.js |
| resultLines | 3440 | 7 | — | 0090-elements-2.js |
| hasUnits | 3448 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3453 | 7 | — | 0090-elements-2.js |
| numberNodes | 3463 | 41 | — | 0090-elements-2.js |
| plainInto | 3505 | 13 | — | 0090-elements-2.js |
| groupText | 3524 | 14 | — | 0090-elements-2.js |
| mathWords | 3542 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3606 | 8 | — | 0090-elements-2.js |
| mjLoad | 3620 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3640 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3677 | 7 | — | 0090-elements-2.js |
| showResult | 3684 | 20 | — | 0090-elements-2.js |
| fitLines | 3706 | 27 | — | 0090-elements-2.js |
| mathResult | 3739 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3879 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3880 | 6 | — | 0090-elements-2.js |
| endsOpen | 3887 | 1 | — | 0090-elements-2.js |
| localMessage | 3888 | 13 | — | 0090-elements-2.js |
| sayable | 3909 | 1 | — | 0090-elements-2.js |
| POLE | 3910 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3911 | 1 | — | 0090-elements-2.js |
| typedCall | 3913 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3924 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3937 | 1 | — | 0100-giac-1.js |
| casKind | 3938 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3957 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3969 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3979 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3989 | 10 | — | 0100-giac-1.js |
| casHint | 4001 | 13 | — | 0100-giac-1.js |
| casLoad | 4017 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4021 | 9 | — | 0100-giac-1.js |
| casFailText | 4032 | 1 | — | 0100-giac-1.js |
| casPlain | 4039 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4040 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4045 | 6 | — | 0100-giac-1.js |
| casSame | 4052 | 5 | — | 0100-giac-1.js |
| casNum | 4073 | 6 | — | 0100-giac-1.js |
| casClose | 4081 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4086 | 1 | — | 0100-giac-1.js |
| listOf | 4087 | 1 | — | 0100-giac-1.js |
| casCheck | 4088 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4196 | 5 | — | 0100-giac-1.js |
| casDefinite | 4206 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4258 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4290 | 23 | — | 0100-giac-1.js |
| topSplit | 4314 | 9 | — | 0100-giac-1.js |
| casAngled | 4329 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4335 | 12 | — | 0100-giac-1.js |
| casTry | 4347 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4482 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4501 | 65 | — | 0100-giac-1.js |
| topArgs | 4567 | 10 | — | 0100-giac-1.js |
| engineForm | 4581 | 77 | — | 0100-giac-1.js |
| exactAgain | 4669 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4680 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4717 | 15 | — | 0100-giac-1.js |
| quantityName | 4732 | 1 | — | 0100-giac-1.js |
| dimText | 4734 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4746 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4751 | 25 | — | 0100-giac-1.js |
| showPreview | 4784 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4796 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4797 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4798 | 36 | — | 0100-giac-1.js |
| inchHint | 4837 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4848 | 1 | — | 0100-giac-1.js |
| symbolNote | 4851 | 20 | — | 0100-giac-1.js |
| inchNote | 4871 | 11 | — | 0100-giac-1.js |
| cutMessage | 4883 | 6 | — | 0100-giac-1.js |
| commit | 4901 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4913 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5178 | 1 | — | 0100-giac-1.js |
| keptStale | 5179 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5181 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5185 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5192 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5236 | 19 | — | 0100-giac-1.js |
| releaseKept | 5257 | 31 | kept | 0100-giac-1.js |
| keptCut | 5293 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5341 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5364 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5374 | 16 | — | 0100-giac-1.js |
| definitionMade | 5390 | 27 | — | 0100-giac-1.js |
| setInput | 5417 | 8 | — | 0100-giac-1.js |
| ansResolved | 5431 | 13 | — | 0110-giac-2.js |
| ansAgain | 5449 | 22 | ansLater | 0110-giac-2.js |
| announce | 5494 | 7 | — | 0110-giac-2.js |
| formBoxes | 5527 | 1 | — | 0110-giac-2.js |
| cfRow | 5529 | 1 | — | 0110-giac-2.js |
| cfCol | 5530 | 1 | — | 0110-giac-2.js |
| cfOp | 5531 | 1 | — | 0110-giac-2.js |
| cfBig | 5532 | 1 | — | 0110-giac-2.js |
| cfT | 5533 | 1 | — | 0110-giac-2.js |
| cfLbl | 5534 | 1 | — | 0110-giac-2.js |
| textWidth | 5634 | 1 | — | 0110-giac-2.js |
| cfTeX | 5636 | 1 | — | 0110-giac-2.js |
| renderTeX | 5637 | 4 | — | 0110-giac-2.js |
| scanBox | 5645 | 11 | — | 0110-giac-2.js |
| boxText | 5657 | 5 | — | 0110-giac-2.js |
| isName | 5662 | 1 | — | 0110-giac-2.js |
| asUnknown | 5665 | 5 | — | 0110-giac-2.js |
| formUnknown | 5673 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5675 | 9 | — | 0110-giac-2.js |
| formVar | 5685 | 5 | — | 0110-giac-2.js |
| formValue | 5690 | 10 | — | 0110-giac-2.js |
| eqNames | 5701 | 4 | — | 0110-giac-2.js |
| countEq | 5705 | 1 | — | 0110-giac-2.js |
| formProblems | 5707 | 36 | — | 0110-giac-2.js |
| formMissing | 5744 | 9 | — | 0110-giac-2.js |
| openForm | 5754 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5875 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5937 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5961 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6011 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6015 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6050 | 7 | — | 0110-giac-2.js |
| showCellPos | 6057 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6062 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6090 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6100 | 1 | — | 0110-giac-2.js |
| buildEquations | 6101 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6135 | 2 | — | 0110-giac-2.js |
| removeEquation | 6137 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6148 | 6 | — | 0110-giac-2.js |
| eqSide | 6155 | 5 | — | 0110-giac-2.js |
| solveExpr | 6160 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6174 | 4 | — | 0110-giac-2.js |
| closeForm | 6178 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6190 | 4 | — | 0110-giac-2.js |
| focusBox | 6197 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6206 | 11 | — | 0110-giac-2.js |
| formEnter | 6220 | 17 | — | 0110-giac-2.js |
| formChanged | 6237 | 63 | — | 0110-giac-2.js |
| revealResult | 6304 | 14 | — | 0110-giac-2.js |
| formInsert | 6319 | 17 | — | 0110-giac-2.js |
| formCalculate | 6336 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6361 | 8 | — | 0110-giac-2.js |
| formRestore | 6369 | 8 | — | 0110-giac-2.js |
| formRemember | 6378 | 19 | — | 0110-giac-2.js |
| keepDraft | 6400 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6405 | 5 | — | 0110-giac-2.js |
| formStep | 6411 | 14 | — | 0110-giac-2.js |
| formClear | 6425 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6436 | 23 | — | 0110-giac-2.js |
| matrixCells | 6460 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6470 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6483 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6500 | 11 | — | 0110-giac-2.js |
| pasteValue | 6513 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6521 | 10 | — | 0110-giac-2.js |
| pastedValues | 6532 | 12 | — | 0110-giac-2.js |
| pasteText | 6546 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6552 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6619 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6628 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6657 | 27 | — | 0110-giac-2.js |
| parseBlock | 6684 | 17 | — | 0110-giac-2.js |
| formPaste | 6701 | 42 | — | 0110-giac-2.js |
| splitTop | 6745 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6756 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6799 | 8 | — | 0110-giac-2.js |
| hasX | 6813 | 1 | — | 0110-giac-2.js |
| hasVar | 6814 | 1 | — | 0110-giac-2.js |
| r6 | 6815 | 1 | — | 0110-giac-2.js |
| eqVars | 6816 | 4 | — | 0110-giac-2.js |
| formGraphable | 6820 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6840 | 11 | — | 0110-giac-2.js |
| around | 6851 | 1 | — | 0110-giac-2.js |
| pairText | 6852 | 1 | — | 0110-giac-2.js |
| formGraph | 6853 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6937 | 11 | — | 0120-giac-3.js |
| plotSystem | 6949 | 15 | — | 0120-giac-3.js |
| matrixRows | 6975 | 15 | — | 0120-giac-3.js |
| graphRoute | 6990 | 32 | — | 0120-giac-3.js |
| graphOf | 7022 | 23 | — | 0120-giac-3.js |
| graphLabel | 7046 | 2 | — | 0120-giac-3.js |
| plottable | 7053 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7062 | 1 | — | 0120-giac-3.js |
| beforeClose | 7064 | 4 | — | 0120-giac-3.js |
| selectBox | 7070 | 17 | — | 0120-giac-3.js |
| firstPart | 7089 | 5 | — | 0120-giac-3.js |
| referenceParts | 7105 | 5 | — | 0120-giac-3.js |
| referenceText | 7110 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7111 | 1 | — | 0120-giac-3.js |
| lineRefs | 7112 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7113 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7135 | 18 | — | 0120-giac-3.js |
| insertText | 7156 | 7 | — | 0120-giac-3.js |
| wrapValue | 7163 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7177 | 7 | — | 0120-giac-3.js |
| roundHowText | 7185 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7191 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7216 | 4 | — | 0120-giac-3.js |
| halfUlp | 7221 | 5 | — | 0120-giac-3.js |
| keptValue | 7233 | 7 | — | 0120-giac-3.js |
| applyUnc | 7242 | 10 | — | 0120-giac-3.js |
| settlePM | 7256 | 1 | — | 0120-giac-3.js |
| settleUnc | 7261 | 21 | — | 0120-giac-3.js |
| pmRight | 7300 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7301 | 1 | — | 0120-giac-3.js |
| lossKind | 7302 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7317 | 1 | — | 0120-giac-3.js |
| lossFound | 7320 | 17 | — | 0120-giac-3.js |
| settleLoss | 7339 | 31 | — | 0120-giac-3.js |
| lossPreview | 7372 | 6 | — | 0120-giac-3.js |
| decParts | 7380 | 6 | — | 0120-giac-3.js |
| sigDigits | 7387 | 1 | — | 0120-giac-3.js |
| roundSig | 7389 | 12 | — | 0120-giac-3.js |
| decAgree | 7402 | 7 | — | 0120-giac-3.js |
| curPrecision | 7410 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7414 | 1 | — | 0120-giac-3.js |
| ansBack | 7430 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7449 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7452 | 1 | — | 0120-giac-3.js |
| bigTried | 7453 | 1 | — | 0120-giac-3.js |
| hpGet | 7454 | 1 | — | 0120-giac-3.js |
| selUnc | 7458 | 5 | — | 0120-giac-3.js |
| lineUsable | 7464 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7466 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7470 | 5 | — | 0120-giac-3.js |
| refApprox | 7476 | 10 | — | 0120-giac-3.js |
| refineRefs | 7490 | 30 | — | 0120-giac-3.js |
| lineAgain | 7525 | 1 | — | 0120-giac-3.js |
| bigExact | 7526 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7568 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7580 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7586 | 4 | — | 0120-giac-3.js |
| insertResult | 7591 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7629 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7638 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7640 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7646 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7647 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7655 | 1 | — | 0120-giac-3.js |
| renderHistory | 7663 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7702 | 4 | — | 0120-giac-3.js |
| drawOlder | 7706 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7721 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7725 | 12 | — | 0120-giac-3.js |
| historyItem | 7738 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7801 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7827 | 16 | — | 0120-giac-3.js |
| oneItems | 7848 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7849 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7850 | 11 | — | 0120-giac-3.js |
| oneLines | 7861 | 14 | — | 0120-giac-3.js |
| edgeFade | 7877 | 6 | — | 0120-giac-3.js |
| fadeSel | 7887 | 1 | — | 0120-giac-3.js |
| fadesIn | 7888 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7901 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7910 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7936 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7987 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7988 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7996 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8030 | 89 | — | 0120-giac-3.js |
| functionOfX | 8122 | 8 | — | 0120-giac-3.js |
| outerParens | 8131 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8150 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8209 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8219 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8229 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8242 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8246 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8258 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8269 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8272 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8292 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8298 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8299 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8306 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8333 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8353 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8463 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8505 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8694 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8759 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8791 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8811 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9923 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9935 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9958 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9961 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9965 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9982 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9983 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9995 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10006 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10068 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10107 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10222 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10264 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10271 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10272 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10285 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10286 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10287 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10293 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10319 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10327 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10393 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10435 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10444 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10453 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10462 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10472 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10486 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10502 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10507 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10519 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10520 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10521 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10522 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10523 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10527 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10530 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10541 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10542 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10557 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10571 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10572 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10574 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10609 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10625 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10643 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10644 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10655 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10668 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10702 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10715 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10855 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10864 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10881 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10890 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10911 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10917 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10938 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10944 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10954 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10969 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11001 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11006 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11045 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11064 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11108 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11175 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11183 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11203 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11208 | 14 | — | 0160-examples.js |
| runStarter | 11222 | 6 | nextOpts | 0160-examples.js |
| useExample | 11370 | 5 | — | 0160-examples.js |
| openExamples | 11375 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11409 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11444 | 7 | — | 0170-catalogs.js |
| catName | 11488 | 1 | — | 0170-catalogs.js |
| openCatalog | 11607 | 73 | — | 0170-catalogs.js |
| catalogRow | 11680 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11713 | 11 | — | 0170-catalogs.js |
| useItem | 11724 | 5 | — | 0170-catalogs.js |
| unitText | 11766 | 5 | — | 0170-catalogs.js |
| loadSugData | 11771 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11778 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11806 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11822 | 15 | — | 0170-catalogs.js |
| unitsIn | 11839 | 14 | — | 0170-catalogs.js |
| unitNote | 11853 | 1 | — | 0170-catalogs.js |
| conversionChips | 11855 | 13 | — | 0170-catalogs.js |
| nameChips | 11870 | 40 | — | 0170-catalogs.js |
| unitCategory | 11911 | 4 | — | 0170-catalogs.js |
| showSuggest | 11915 | 11 | — | 0170-catalogs.js |
| applySuggest | 11927 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11948 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11988 | 62 | — | 0170-catalogs.js |
| argContext | 12055 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12073 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12108 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12136 | 1 | — | 0180-plot.js |
| topParts | 12138 | 12 | — | 0180-plot.js |
| topEquals | 12151 | 9 | — | 0180-plot.js |
| lineItems | 12163 | 28 | — | 0180-plot.js |
| equal2dKey | 12195 | 1 | — | 0180-plot.js |
| equal2dFor | 12196 | 9 | — | 0180-plot.js |
| plotItems | 12205 | 7 | — | 0180-plot.js |
| boxKind | 12213 | 1 | — | 0180-plot.js |
| tRange | 12215 | 1 | — | 0180-plot.js |
| sampleCurve | 12217 | 27 | — | 0180-plot.js |
| marchCells | 12246 | 48 | — | 0180-plot.js |
| gridAxis | 12294 | 1 | — | 0180-plot.js |
| computeImplicit | 12296 | 45 | — | 0180-plot.js |
| implicitWindow | 12342 | 8 | — | 0180-plot.js |
| shownExpr | 12353 | 1 | — | 0180-plot.js |
| setItems | 12354 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12391 | 1 | — | 0190-sliders.js |
| sliderLetters | 12393 | 13 | — | 0190-sliders.js |
| withSliders | 12407 | 4 | — | 0190-sliders.js |
| sliderOf | 12414 | 9 | — | 0190-sliders.js |
| sliderSet | 12423 | 5 | — | 0190-sliders.js |
| sliderNum | 12429 | 5 | — | 0190-sliders.js |
| sliderValues | 12434 | 5 | — | 0190-sliders.js |
| sliderShown | 12439 | 1 | — | 0190-sliders.js |
| sliderBox | 12442 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12568 | 22 | — | 0190-sliders.js |
| sliderGif | 12592 | 39 | — | 0190-sliders.js |
| frameWithBand | 12632 | 12 | — | 0190-sliders.js |
| closedCurve | 12646 | 6 | — | 0190-sliders.js |
| selfCrossings | 12658 | 35 | — | 0190-sliders.js |
| crossesItself | 12693 | 38 | — | 0190-sliders.js |
| overlapShare | 12734 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12770 | 1 | — | 0190-sliders.js |
| curveValue | 12771 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12785 | 23 | — | 0190-sliders.js |
| computeCurves | 12808 | 9 | — | 0190-sliders.js |
| curvesBox | 12818 | 8 | — | 0190-sliders.js |
| drawCurves | 12826 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12846 | 10 | — | 0190-sliders.js |
| openPlot | 12856 | 174 | — | 0190-sliders.js |
| openPlotWith | 13038 | 30 | — | 0190-sliders.js |
| askEngine | 13074 | 4 | — | 0190-sliders.js |
| numValue | 13082 | 4 | — | 0190-sliders.js |
| exactText | 13087 | 4 | — | 0190-sliders.js |
| applyPending | 13092 | 35 | — | 0190-sliders.js |
| compute | 13127 | 84 | — | 0190-sliders.js |
| autoView | 13211 | 50 | — | 0190-sliders.js |
| ctlRoom | 13262 | 4 | — | 0190-sliders.js |
| withoutRoom | 13267 | 5 | — | 0190-sliders.js |
| gifRoom | 13273 | 5 | — | 0190-sliders.js |
| niceStep | 13278 | 6 | — | 0190-sliders.js |
| engineNum | 13285 | 3 | — | 0190-sliders.js |
| fmt | 13289 | 7 | — | 0190-sliders.js |
| gridValues | 13298 | 8 | — | 0190-sliders.js |
| viewOk | 13307 | 4 | — | 0190-sliders.js |
| draw | 13311 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13422 | 27 | — | 0190-sliders.js |
| shortValue | 13451 | 10 | — | 0190-sliders.js |
| zoom | 13461 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13492 | 134 | — | 0190-sliders.js |
| showPoint | 13626 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13652 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13698 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13699 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13704 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13720 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13724 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13725 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13740 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13766 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13773 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13788 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13829 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13833 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13834 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13836 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13845 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13856 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13867 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13878 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13902 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13915 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13936 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13943 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13950 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13969 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13989 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14002 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14029 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14031 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14036 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14049 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14059 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14078 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14101 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14107 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14114 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14133 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14159 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14171 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14184 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14191 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14192 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14194 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14195 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14201 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14218 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14245 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14312 | 56 | — | 0230-area.js |
| syncAreaBox | 14369 | 8 | — | 0230-area.js |
| setAreaOpen | 14379 | 11 | — | 0230-area.js |
| revToggled | 14392 | 11 | — | 0230-area.js |
| revFailed | 14411 | 6 | — | 0230-area.js |
| revLit | 14417 | 1 | — | 0230-area.js |
| revTo3d | 14418 | 25 | — | 0230-area.js |
| revHint | 14445 | 5 | — | 0230-area.js |
| revReady | 14452 | 7 | — | 0230-area.js |
| buildShapes | 14463 | 27 | — | 0230-area.js |
| buildShapes2d | 14490 | 1 | — | 0230-area.js |
| drawShape2d | 14493 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14504 | 19 | — | 0230-area.js |
| areaG | 14523 | 1 | — | 0230-area.js |
| areaTyped | 14527 | 1 | — | 0230-area.js |
| areaPairChanged | 14528 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14595 | 16 | — | 0230-area.js |
| findCrossings | 14613 | 32 | — | 0230-area.js |
| niceNumber | 14647 | 14 | — | 0230-area.js |
| short | 14661 | 1 | — | 0230-area.js |
| numberPart | 14663 | 4 | — | 0230-area.js |
| splitRoots | 14668 | 8 | — | 0230-area.js |
| computeArea | 14679 | 9 | — | 0230-area.js |
| areaKey | 14689 | 4 | — | 0230-area.js |
| showAreaMode | 14693 | 7 | — | 0230-area.js |
| setAreaMode | 14700 | 11 | — | 0230-area.js |
| revealArea | 14712 | 9 | — | 0230-area.js |
| computeAreaOnly | 14722 | 72 | — | 0230-area.js |
| numberPartVec | 14794 | 1 | — | 0230-area.js |
| seriesY | 14797 | 11 | — | 0230-area.js |
| drawArea | 14808 | 88 | — | 0230-area.js |
| fmtK | 14897 | 5 | — | 0230-area.js |
| revState | 14903 | 4 | — | 0230-area.js |
| revUndoable | 14907 | 12 | — | 0230-area.js |
| revRestore | 14919 | 7 | — | 0230-area.js |
| revOpen | 14927 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14946 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14947 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14949 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14952 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14961 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14964 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14976 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15010 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15017 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15025 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15045 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15055 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15059 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15114 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15116 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15254 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15281 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15360 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15502 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15534 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15547 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15563 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15564 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15566 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15578 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15591 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15598 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15602 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15613 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15819 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15836 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16002 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16020 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16023 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16047 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16067 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16074 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16099 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16112 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16178 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16291 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16326 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16339 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16368 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16390 | 1 | — | 0260-volume.js |
| shapeTo3d | 16392 | 7 | — | 0260-volume.js |
| buildVolume3d | 16399 | 141 | — | 0260-volume.js |
| volumeAuto | 16542 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16554 | 5 | — | 0260-volume.js |
| drawSphere | 16561 | 25 | — | 0260-volume.js |
| clearVolume | 16587 | 8 | — | 0260-volume.js |
| setVolumeShade | 16597 | 14 | — | 0260-volume.js |
| solidNow | 16619 | 7 | — | 0260-volume.js |
| showSolidValues | 16626 | 17 | — | 0260-volume.js |
| solidRefresh | 16644 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16649 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16656 | 30 | — | 0260-volume.js |
| volumeSetup | 16687 | 10 | — | 0260-volume.js |
| realRegion | 16707 | 9 | — | 0260-volume.js |
| findRealRegion | 16716 | 58 | — | 0260-volume.js |
| signChanges | 16775 | 9 | — | 0260-volume.js |
| polar | 16784 | 1 | — | 0260-volume.js |
| regionExpr | 16787 | 6 | — | 0260-volume.js |
| regionNumeric | 16795 | 10 | — | 0260-volume.js |
| regionDigits | 16806 | 1 | — | 0260-volume.js |
| regionExact | 16812 | 1 | — | 0260-volume.js |
| regionIntegral | 16815 | 9 | — | 0260-volume.js |
| aboutValue | 16825 | 1 | — | 0260-volume.js |
| computeVolume | 16828 | 32 | — | 0260-volume.js |
| encOffer | 16863 | 9 | — | 0260-volume.js |
| computeSurface | 16874 | 64 | — | 0260-volume.js |
| encD | 16961 | 1 | — | 0260-volume.js |
| encGrid | 16963 | 5 | — | 0260-volume.js |
| encParts | 16969 | 22 | — | 0260-volume.js |
| encEdge | 16993 | 14 | — | 0260-volume.js |
| nearSimples | 17008 | 12 | — | 0260-volume.js |
| nearSimple | 17020 | 1 | — | 0260-volume.js |
| shiftSq | 17022 | 1 | — | 0260-volume.js |
| encValues | 17024 | 1 | — | 0260-volume.js |
| encRound | 17026 | 39 | — | 0260-volume.js |
| encRect | 17067 | 33 | — | 0260-volume.js |
| encSum | 17102 | 28 | — | 0260-volume.js |
| encNumeric | 17132 | 6 | — | 0260-volume.js |
| encText | 17139 | 12 | — | 0260-volume.js |
| encExpr | 17153 | 13 | — | 0260-volume.js |
| encIntegral | 17168 | 20 | — | 0260-volume.js |
| encRegion | 17191 | 34 | — | 0260-volume.js |
| computeEnclosed | 17226 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17315 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17316 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17330 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17347 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17349 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17448 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17520 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17537 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17537 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17539 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17546 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17561 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17569 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17575 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17609 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17619 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17630 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17714 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17720 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17738 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17811 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17813 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17822 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17847 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17878 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17944 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17964 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17977 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17988 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17989 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17995 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18045 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18046 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18052 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18076 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18085 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18116 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18123 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18126 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18133 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18151 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18155 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18170 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18175 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18176 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18351 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18364 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18414 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18422 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18438 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18472 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18490 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18491 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18498 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18504 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18516 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18521 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18536 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18555 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18576 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18626 | 10 | — | 0290-3d-plot-1.js |
| labText | 18637 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18640 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18641 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18652 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18667 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18672 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18691 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18706 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18735 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18737 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18739 | 1 | — | 0290-3d-plot-1.js |
| digits | 18741 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18751 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18755 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18762 | 29 | — | 0290-3d-plot-1.js |
| digText | 18792 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18801 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18803 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18805 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18809 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18821 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18901 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18910 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18926 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18933 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19097 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19124 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19153 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19174 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19186 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19199 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19212 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19272 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19275 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19304 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19382 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19413 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19455 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19501 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19508 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19514 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19523 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19528 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19534 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19535 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19536 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19540 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19541 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19542 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19550 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19602 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19626 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19683 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19713 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19744 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19768 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19775 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19830 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19837 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20048 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20067 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20110 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20113 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20114 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20116 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20120 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20126 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20241 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20289 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20309 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20444 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20457 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20514 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20635 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20800 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20843 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21043 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21064 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21066 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21077 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21096 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21127 | 1 | — | 0310-3d-plot-3.js |
| pp | 21129 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21132 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21139 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21149 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21156 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21194 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21234 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21242 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21249 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21279 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21281 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21288 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21305 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21319 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21394 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21509 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21579 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21608 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21661 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21686 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21745 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21757 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22009 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22013 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22796 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22809 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22830 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22861 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23081 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23082 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23084 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23093 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23094 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23096 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23099 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23100 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23106 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23117 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23118 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23131 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23164 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23176 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23196 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23219 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23243 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23264 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23279 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23299 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23324 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23334 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23357 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23386 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23908 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23914 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23916 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23935 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23993 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23997 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24003 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24011 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24023 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24223 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24226 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24229 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24230 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24231 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24257 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24264 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24276 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24285 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24305 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24328 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24334 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24338 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24357 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24395 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24439 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24473 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24475 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24476 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24482 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24484 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24496 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24509 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24521 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24532 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24551 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24564 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24586 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24593 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24605 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24610 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24655 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24683 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24698 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24735 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24803 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25012 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25037 | 14 | — | 0380-user-definitions.js |
| noteNames | 25052 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25068 | 26 | — | 0380-user-definitions.js |
| renameDef | 25098 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25107 | 1 | — | 0380-user-definitions.js |
| openDefs | 25108 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25255 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25263 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25281 | 9 | — | 0390-exchange-rates.js |
| openRates | 25290 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25324 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25334 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25335 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25344 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25355 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25365 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25409 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25429 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25440 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25453 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25466 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25467 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25502 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25503 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25517 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25538 | 17 | — | 0400-history-search-selection.js |
| valueNumber | 25556 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25563 | 12 | — | 0400-history-search-selection.js |
| selMore | 25575 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25645 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25650 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25661 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25666 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25683 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25692 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25717 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25742 | 12 | — | 0410-memory-keys.js |
| showMemory | 25754 | 6 | — | 0410-memory-keys.js |
| memOp | 25766 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25783 | 3 | — | 0410-memory-keys.js |
| memAdd | 25786 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25836 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25853 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25863 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25869 | 5 | — | 0420-what-is-new.js |
| closeNews | 25876 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25877 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25922 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25945 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25946 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25949 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25960 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25962 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25991 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26001 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26006 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26015 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26065 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26067 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26083 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26092 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26101 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26119 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26141 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26159 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26168 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26185 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26188 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26194 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26203 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26213 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26224 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26247 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26268 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26269 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26283 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26289 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26295 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26310 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26414 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26421 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26449 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26455 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26464 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26471 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26480 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26485 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26490 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26491 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26492 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26501 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26506 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26517 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26524 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26548 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26551 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26568 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26599 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26606 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26609 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26612 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26616 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26627 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26646 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26861 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26879 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26881 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26889 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26892 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26901 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26908 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26915 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26943 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26944 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26948 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26960 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26974 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27036 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27069 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27158 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27171 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27204 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27267 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27269 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27305 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27312 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27314 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27315 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27317 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27317 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27318 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27320 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27322 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27323 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27326 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27330 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27330 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27332 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27333 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27334 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27336 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27338 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27351 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27357 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27360 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27361 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27365 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27426 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27436 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27446 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27549 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27624 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27674 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27747 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27787 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27792 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27798 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27856 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27863 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27865 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27885 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27886 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27887 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27889 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27892 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27893 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27939 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27954 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27958 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27964 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27970 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28016 | 1 | — | 0450-conversion.js |
| fuelFrom | 28017 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28020 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28039 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28041 | 5 | — | 0460-statistics-1.js |
| statNum | 28047 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28062 | 5 | — | 0460-statistics-1.js |
| statVal | 28071 | 4 | — | 0460-statistics-1.js |
| statPlain | 28082 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28103 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28115 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28126 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28139 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28146 | 4 | — | 0460-statistics-1.js |
| statMedian | 28156 | 1 | — | 0460-statistics-1.js |
| statSum | 28160 | 5 | — | 0460-statistics-1.js |
| statOne | 28166 | 17 | — | 0460-statistics-1.js |
| allSame | 28186 | 1 | — | 0460-statistics-1.js |
| statLine | 28189 | 17 | — | 0460-statistics-1.js |
| statR2 | 28208 | 10 | — | 0460-statistics-1.js |
| statModels | 28219 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28338 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28348 | 14 | — | 0460-statistics-1.js |
| slipKey | 28390 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28392 | 155 | — | 0460-statistics-1.js |
| importDecode | 28562 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28579 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28600 | 7 | — | 0460-statistics-1.js |
| importParse | 28608 | 33 | — | 0460-statistics-1.js |
| importFailText | 28641 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28652 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28667 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28742 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28766 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28772 | 2 | — | 0460-statistics-1.js |
| noteWord | 28775 | 1 | — | 0460-statistics-1.js |
| noteUses | 28777 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28786 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29437 | 9 | — | 0460-statistics-1.js |
| DISTS | 29447 | 7 | — | 0460-statistics-1.js |
| distCheck | 29456 | 7 | — | 0460-statistics-1.js |
| distPdf | 29464 | 14 | — | 0460-statistics-1.js |
| distMoments | 29496 | 7 | — | 0470-statistics-2.js |
| distRange | 29503 | 8 | — | 0470-statistics-2.js |
| distExpr | 29517 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29534 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29577 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29605 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29621 | 8 | — | 0470-statistics-2.js |
| tickNum | 29629 | 1 | — | 0470-statistics-2.js |
| binStep | 29633 | 10 | — | 0470-statistics-2.js |
| statPoly | 29644 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29665 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29667 | 1 | — | 0470-statistics-2.js |
| statsNow | 29673 | 1 | — | 0470-statistics-2.js |
| statsWith | 29677 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29688 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29711 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29725 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30459 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30822 | 1 | — | 0480-tools-1.js |
| toolMatches | 30823 | 6 | — | 0480-tools-1.js |
| toolTexts | 30834 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30847 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30856 | 4 | — | 0480-tools-1.js |
| toolMoment | 30865 | 1 | — | 0480-tools-1.js |
| toolCopy | 30866 | 1 | — | 0480-tools-1.js |
| toolKeep | 30867 | 1 | — | 0480-tools-1.js |
| toolMemo | 30869 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30870 | 1 | — | 0480-tools-1.js |
| itApi | 30871 | 8 | — | 0480-tools-1.js |
| loadCAD | 30880 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30886 | 4 | — | 0480-tools-1.js |
| cadApi | 30890 | 12 | — | 0480-tools-1.js |
| openCAD | 30902 | 4 | — | 0480-tools-1.js |
| pickCad | 30908 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30933 | 8 | — | 0480-tools-1.js |
| cadArrived | 30941 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30968 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30971 | 4 | — | 0480-tools-1.js |
| arApi | 30977 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30984 | 3 | — | 0480-tools-1.js |
| loadTech | 30990 | 4 | — | 0480-tools-1.js |
| jsonOf | 30994 | 1 | — | 0480-tools-1.js |
| techApi | 30995 | 23 | — | 0480-tools-1.js |
| openTech | 31018 | 3 | — | 0480-tools-1.js |
| addToolLine | 31023 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31036 | 1 | — | 0480-tools-1.js |
| itKindOf | 31041 | 15 | — | 0480-tools-1.js |
| itWork | 31056 | 4 | — | 0480-tools-1.js |
| itPreview | 31061 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31070 | 6 | — | 0480-tools-1.js |
| updateItBand | 31079 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31095 | 3 | — | 0480-tools-1.js |
| useTool | 31098 | 11 | — | 0480-tools-1.js |
| toolRow | 31109 | 5 | — | 0480-tools-1.js |
| openTools | 31114 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31157 | 2 | — | 0480-tools-1.js |
| PV | 31160 | 23 | — | 0480-tools-1.js |
| PHYS | 31185 | 144 | — | 0480-tools-1.js |
| sigDigits | 31330 | 8 | — | 0480-tools-1.js |
| sigRound | 31340 | 13 | — | 0480-tools-1.js |
| unitShow | 31354 | 1 | — | 0480-tools-1.js |
| supNum | 31355 | 1 | — | 0480-tools-1.js |
| unitDim | 31358 | 8 | — | 0480-tools-1.js |
| physValue | 31368 | 11 | — | 0480-tools-1.js |
| physParse | 31380 | 6 | — | 0480-tools-1.js |
| physSolve | 31387 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31427 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31624 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31625 | 1 | — | 0480-tools-1.js |
| prRng | 31628 | 5 | — | 0480-tools-1.js |
| prGcd | 31633 | 1 | — | 0480-tools-1.js |
| prQ | 31634 | 1 | — | 0480-tools-1.js |
| prQtext | 31635 | 1 | — | 0480-tools-1.js |
| prPoly | 31638 | 9 | — | 0480-tools-1.js |
| prMake | 31648 | 75 | — | 0480-tools-1.js |
| prSteps | 31724 | 1 | — | 0480-tools-1.js |
| prAsk | 31725 | 6 | — | 0480-tools-1.js |
| prAnswer | 31732 | 8 | — | 0480-tools-1.js |
| prParts | 31741 | 7 | — | 0480-tools-1.js |
| prJudge | 31749 | 23 | — | 0480-tools-1.js |
| prHint | 31773 | 11 | — | 0480-tools-1.js |
| prRedo | 31784 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31785 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31786 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31790 | 2 | — | 0480-tools-1.js |
| prIsIT | 31792 | 1 | — | 0480-tools-1.js |
| prSub | 31793 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31794 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31795 | 76 | — | 0480-tools-1.js |
| prAskIT | 31871 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31897 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31909 | 18 | — | 0480-tools-1.js |
| prHintIT | 31928 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31956 | 32 | — | 0480-tools-1.js |
| itGoName | 32104 | 6 | — | 0490-tools-2.js |
| itGo | 32110 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32115 | 23 | — | 0490-tools-2.js |
| openITIndex | 32138 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32152 | 13 | — | 0490-tools-2.js |
| prPrint | 32165 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32175 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32285 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32369 | 1 | — | 0490-tools-2.js |
| cardOf | 32378 | 1 | — | 0490-tools-2.js |
| levelName | 32379 | 1 | — | 0490-tools-2.js |
| openLearn | 32380 | 30 | — | 0490-tools-2.js |
| cardGraph | 32411 | 34 | — | 0490-tools-2.js |
| cardExample | 32448 | 18 | — | 0490-tools-2.js |
| cardSection | 32466 | 1 | — | 0490-tools-2.js |
| symLearned | 32483 | 1 | — | 0490-tools-2.js |
| symDictInto | 32484 | 26 | — | 0490-tools-2.js |
| symExample | 32512 | 5 | — | 0490-tools-2.js |
| symSlider | 32518 | 25 | — | 0490-tools-2.js |
| openSymCard | 32544 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32571 | 33 | — | 0490-tools-2.js |
| openCard | 32605 | 34 | — | 0490-tools-2.js |
| autoArgs | 32640 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32650 | 27 | — | 0490-tools-2.js |
| keyWhere | 32681 | 8 | — | 0490-tools-2.js |
| howShown | 32689 | 1 | — | 0490-tools-2.js |
| howGo | 32690 | 1 | — | 0490-tools-2.js |
| howRow | 32691 | 9 | — | 0490-tools-2.js |
| cardForLine | 32701 | 24 | — | 0490-tools-2.js |
| cardKeys | 32726 | 1 | — | 0490-tools-2.js |
| cardHow | 32731 | 7 | — | 0490-tools-2.js |
| lsE | 32739 | 1 | — | 0490-tools-2.js |
| lsS | 32740 | 1 | — | 0490-tools-2.js |
| lessonFill | 32751 | 10 | — | 0490-tools-2.js |
| prHow | 32762 | 1 | — | 0490-tools-2.js |
| unitSheet | 32765 | 10 | — | 0490-tools-2.js |
| newestLine | 32778 | 1 | — | 0490-tools-2.js |
| openToolId | 32779 | 1 | — | 0490-tools-2.js |
| open3dTry | 32780 | 7 | — | 0490-tools-2.js |
| needLine | 32787 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32788 | 36 | — | 0490-tools-2.js |
| openAppCard | 32824 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32843 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32848 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32856 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32868 | 8 | — | 0500-lists.js |
| openLists | 32876 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32886 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32945 | 2 | — | 0510-result-actions.js |
| copyActs | 32947 | 1 | — | 0510-result-actions.js |
| valueSheet | 32948 | 6 | — | 0510-result-actions.js |
| resultSheet | 32956 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32970 | 7 | — | 0510-result-actions.js |
| keepResult | 32982 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33149 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33351 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33384 | 10 | — | 0520-settings.js |
| fitBar | 33398 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33409 | 10 | — | 0520-settings.js |
| precisionSheet | 33420 | 14 | — | 0520-settings.js |
| cycle | 33434 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33460 | 5 | — | 0530-about.js |
| shareApp | 33466 | 6 | — | 0530-about.js |
| sendFeedback | 33474 | 9 | — | 0530-about.js |
| openAbout | 33483 | 51 | — | 0530-about.js |
| loadLicenses | 33535 | 10 | — | 0530-about.js |
| openLicenses | 33545 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33575 | 1 | — | 0540-pro.js |
| proPrompt | 33581 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33618 | 5 | — | 0540-pro.js |
| openTerms | 33626 | 1 | — | 0540-pro.js |
| cautionLine | 33632 | 4 | — | 0540-pro.js |
| joinSentences | 33637 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33642 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33654 | 1 | — | 0540-pro.js |
| PRO_LINE | 33656 | 24 | — | 0540-pro.js |
| PRO_INFO | 33681 | 32 | — | 0540-pro.js |
| proFeatures | 33717 | 7 | — | 0540-pro.js |
| proIco | 33747 | 6 | — | 0540-pro.js |
| freeFeatures | 33754 | 6 | — | 0540-pro.js |
| openPro | 33760 | 7 | — | 0540-pro.js |
| proStrip | 33771 | 18 | — | 0540-pro.js |
| fillPro | 33789 | 78 | — | 0540-pro.js |
| buyPro | 33867 | 4 | — | 0540-pro.js |
| restorePro | 33871 | 5 | — | 0540-pro.js |
| proChanged | 33877 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33893 | 30 | — | 0550-export.js |
| plainNumber | 33928 | 10 | — | 0550-export.js |
| clearHistImport | 33946 | 4 | histImport | 0550-export.js |
| importHistory | 33950 | 6 | histImport | 0550-export.js |
| csvContext | 33971 | 6 | — | 0550-export.js |
| readContext | 33977 | 13 | — | 0550-export.js |
| mapSnapshot | 33990 | 1 | — | 0550-export.js |
| fitFormOk | 33995 | 1 | — | 0550-export.js |
| histArith | 34001 | 28 | — | 0550-export.js |
| histValueOk | 34029 | 1 | — | 0550-export.js |
| histDec | 34037 | 1 | — | 0550-export.js |
| histKindCell | 34045 | 1 | — | 0550-export.js |
| histValueCell | 34052 | 1 | — | 0550-export.js |
| histSolFits | 34055 | 9 | — | 0550-export.js |
| histValueFits | 34067 | 21 | — | 0550-export.js |
| histToolFromFile | 34092 | 15 | — | 0550-export.js |
| histKeyExpr | 34108 | 1 | — | 0550-export.js |
| histFromComma | 34110 | 7 | — | 0550-export.js |
| histFromFile | 34121 | 6 | — | 0550-export.js |
| histExprFromFile | 34130 | 4 | — | 0550-export.js |
| histMinute | 34136 | 1 | — | 0550-export.js |
| histFileSame | 34149 | 24 | — | 0550-export.js |
| histAnswerKey | 34176 | 6 | — | 0550-export.js |
| histSameLine | 34182 | 13 | — | 0550-export.js |
| histMergeOk | 34198 | 1 | — | 0550-export.js |
| renumberRead | 34203 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34218 | 6 | — | 0550-export.js |
| parseHistoryFile | 34225 | 91 | — | 0550-export.js |
| histLoss | 34329 | 1 | — | 0550-export.js |
| histCsvKey | 34330 | 1 | — | 0550-export.js |
| readHistoryFile | 34339 | 85 | histPinned | 0550-export.js |
| historyFileText | 34428 | 1 | — | 0550-export.js |
| exportHistory | 34431 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34462 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34467 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34475 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34485 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34491 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34500 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34518 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34548 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34571 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34578 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34613 | 7 | — | 0570-back-pause.js |
| resetKeys | 34624 | 20 | — | 0570-back-pause.js |
| resetSheet | 34644 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34669 | 12 | — | 0570-back-pause.js |
| undoReady | 34683 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34687 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34689 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34692 | 7 | — | 0570-back-pause.js |
| resetAll | 34699 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34729 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34735 | 10 | — | 0570-back-pause.js |
| resetUndo | 34745 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34805 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34814 | 9 | — | 0570-back-pause.js |
| plainObj | 34823 | 1 | — | 0570-back-pause.js |
| nameOk | 34825 | 1 | — | 0570-back-pause.js |
| textOk | 34826 | 1 | — | 0570-back-pause.js |
| defVarOk | 34827 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34828 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34831 | 2 | — | 0570-back-pause.js |
| backupValue | 34834 | 51 | — | 0570-back-pause.js |
| backupCheck | 34888 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34937 | 4 | — | 0570-back-pause.js |
| utf8Size | 34962 | 10 | — | 0570-back-pause.js |
| megabytes | 34972 | 1 | — | 0570-back-pause.js |
| groupedInt | 34973 | 1 | — | 0570-back-pause.js |
| backupOver | 34975 | 35 | — | 0570-back-pause.js |
| backupData | 35011 | 23 | — | 0570-back-pause.js |
| backupExport | 35034 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35071 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35085 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35103 | 13 | — | 0570-back-pause.js |
| backupArrived | 35117 | 7 | — | 0570-back-pause.js |
| backupSheet | 35125 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35155 | 12 | — | 0570-back-pause.js |
| backupApply | 35167 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35215 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35216 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35249 | 3 | — | 0580-boot.js |
| activeSkin | 35252 | 1 | — | 0580-boot.js |
| skinFace | 35254 | 6 | — | 0580-boot.js |
| openSettingAt | 35261 | 8 | — | 0580-boot.js |
| openThemes | 35270 | 5 | — | 0580-boot.js |
| closeSkinTip | 35280 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35281 | 21 | skinTip | 0580-boot.js |
| tellBars | 35305 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35315 | 7 | — | 0580-boot.js |
| addKeyHint | 35323 | 4 | — | 0580-boot.js |
| syncKeyHints | 35327 | 6 | — | 0580-boot.js |
| fitKeyHints | 35335 | 13 | — | 0580-boot.js |
| applyTheme | 35349 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35380 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35404 | 20 | — | 0580-boot.js |
| chooseLanguage | 35427 | 5 | — | 0580-boot.js |
| langAutoLabel | 35433 | 5 | — | 0580-boot.js |
| langAutoNote | 35438 | 1 | — | 0580-boot.js |
| setLanguage | 35439 | 25 | — | 0580-boot.js |
| boot | 35488 | 28 | — | 0580-boot.js |
| startupMark | 35521 | 8 | — | 0580-boot.js |
| startEngine | 35529 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
