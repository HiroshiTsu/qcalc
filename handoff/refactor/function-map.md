# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,576、ページの関数の一番上の関数 1,561、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22004 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29715 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28776 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23377 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21748 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4913 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26636 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24794 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15604 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33139 | 202 | settings | 0520-settings.js |
| liquidPaint | 20834 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24014 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8496 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31417 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19828 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12847 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18167 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15827 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18924 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20626 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30449 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28382 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25099 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31175 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16390 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10706 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15351 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15107 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13483 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20300 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10854 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1387 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2377 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26866 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1285 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10229 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1394 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1883 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2118 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25271 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7653 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2342 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25399 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28655 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1391 | 45 | 2 | keepLine, releaseKept |
| histSel | 1367 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1396 | 7 | 2 | liveCell, liveCellOff |
| page | 1678 | 7 | 2 | setPage, settingsChanged |
| sugData | 11731 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35204 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1367 | 4 | 2 | closeNews, showNews |
| memory | 1369 | 4 | 2 | memAdd, memOp |
| fromBand | 1397 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4890 | 3 | 2 | commit, commitWork |
| stopping | 4890 | 3 | 2 | commit, commitWork |
| skinTip | 35269 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1367 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1396 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1467 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1367 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1395 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4890 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11193 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11731 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11731 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33933 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26081 | 4 | 1 | digitsMark |
| histReveal | 1400 | 3 | 1 | revealHistLine |
| pinch | 1527 | 3 | 1 | bindPinch |
| olderJob | 7653 | 3 | 1 | renderHistory |
| engineName | 33440 | 3 | 1 | startEngine |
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
| refineRefs | 7490 | 23 | — | 0120-giac-3.js |
| lineAgain | 7516 | 1 | — | 0120-giac-3.js |
| bigExact | 7517 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7559 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7571 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7577 | 4 | — | 0120-giac-3.js |
| insertResult | 7582 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7620 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7629 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7631 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7637 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7638 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7646 | 1 | — | 0120-giac-3.js |
| renderHistory | 7654 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7693 | 4 | — | 0120-giac-3.js |
| drawOlder | 7697 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7712 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7716 | 12 | — | 0120-giac-3.js |
| historyItem | 7729 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7792 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7818 | 16 | — | 0120-giac-3.js |
| oneItems | 7839 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7840 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7841 | 11 | — | 0120-giac-3.js |
| oneLines | 7852 | 14 | — | 0120-giac-3.js |
| edgeFade | 7868 | 6 | — | 0120-giac-3.js |
| fadeSel | 7878 | 1 | — | 0120-giac-3.js |
| fadesIn | 7879 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7892 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7901 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7927 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7978 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7979 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7987 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8021 | 89 | — | 0120-giac-3.js |
| functionOfX | 8113 | 8 | — | 0120-giac-3.js |
| outerParens | 8122 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8141 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8200 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8210 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8220 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8233 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8237 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8249 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8260 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8263 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8283 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8289 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8290 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8297 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8324 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8344 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8454 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8496 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8685 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8750 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8782 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8802 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9914 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9926 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9949 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9952 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9956 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9973 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9974 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9986 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9997 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10059 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10098 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10213 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10255 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10262 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10263 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10276 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10277 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10278 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10284 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10310 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10318 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10384 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10426 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10435 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10444 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10453 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10463 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10477 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10493 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10498 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10510 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10511 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10512 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10513 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10514 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10518 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10521 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10532 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10533 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10548 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10562 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10563 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10565 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10600 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10616 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10634 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10635 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10646 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10659 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10693 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10706 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10846 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10855 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10872 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10881 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10902 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10908 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10929 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10935 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10945 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10960 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10992 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10997 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11036 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11055 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11099 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11166 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11174 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11194 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11199 | 14 | — | 0160-examples.js |
| runStarter | 11213 | 6 | nextOpts | 0160-examples.js |
| useExample | 11361 | 5 | — | 0160-examples.js |
| openExamples | 11366 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11400 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11435 | 7 | — | 0170-catalogs.js |
| catName | 11479 | 1 | — | 0170-catalogs.js |
| openCatalog | 11598 | 73 | — | 0170-catalogs.js |
| catalogRow | 11671 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11704 | 11 | — | 0170-catalogs.js |
| useItem | 11715 | 5 | — | 0170-catalogs.js |
| unitText | 11757 | 5 | — | 0170-catalogs.js |
| loadSugData | 11762 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11769 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11797 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11813 | 15 | — | 0170-catalogs.js |
| unitsIn | 11830 | 14 | — | 0170-catalogs.js |
| unitNote | 11844 | 1 | — | 0170-catalogs.js |
| conversionChips | 11846 | 13 | — | 0170-catalogs.js |
| nameChips | 11861 | 40 | — | 0170-catalogs.js |
| unitCategory | 11902 | 4 | — | 0170-catalogs.js |
| showSuggest | 11906 | 11 | — | 0170-catalogs.js |
| applySuggest | 11918 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11939 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11979 | 62 | — | 0170-catalogs.js |
| argContext | 12046 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12064 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12099 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12127 | 1 | — | 0180-plot.js |
| topParts | 12129 | 12 | — | 0180-plot.js |
| topEquals | 12142 | 9 | — | 0180-plot.js |
| lineItems | 12154 | 28 | — | 0180-plot.js |
| equal2dKey | 12186 | 1 | — | 0180-plot.js |
| equal2dFor | 12187 | 9 | — | 0180-plot.js |
| plotItems | 12196 | 7 | — | 0180-plot.js |
| boxKind | 12204 | 1 | — | 0180-plot.js |
| tRange | 12206 | 1 | — | 0180-plot.js |
| sampleCurve | 12208 | 27 | — | 0180-plot.js |
| marchCells | 12237 | 48 | — | 0180-plot.js |
| gridAxis | 12285 | 1 | — | 0180-plot.js |
| computeImplicit | 12287 | 45 | — | 0180-plot.js |
| implicitWindow | 12333 | 8 | — | 0180-plot.js |
| shownExpr | 12344 | 1 | — | 0180-plot.js |
| setItems | 12345 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12382 | 1 | — | 0190-sliders.js |
| sliderLetters | 12384 | 13 | — | 0190-sliders.js |
| withSliders | 12398 | 4 | — | 0190-sliders.js |
| sliderOf | 12405 | 9 | — | 0190-sliders.js |
| sliderSet | 12414 | 5 | — | 0190-sliders.js |
| sliderNum | 12420 | 5 | — | 0190-sliders.js |
| sliderValues | 12425 | 5 | — | 0190-sliders.js |
| sliderShown | 12430 | 1 | — | 0190-sliders.js |
| sliderBox | 12433 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12559 | 22 | — | 0190-sliders.js |
| sliderGif | 12583 | 39 | — | 0190-sliders.js |
| frameWithBand | 12623 | 12 | — | 0190-sliders.js |
| closedCurve | 12637 | 6 | — | 0190-sliders.js |
| selfCrossings | 12649 | 35 | — | 0190-sliders.js |
| crossesItself | 12684 | 38 | — | 0190-sliders.js |
| overlapShare | 12725 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12761 | 1 | — | 0190-sliders.js |
| curveValue | 12762 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12776 | 23 | — | 0190-sliders.js |
| computeCurves | 12799 | 9 | — | 0190-sliders.js |
| curvesBox | 12809 | 8 | — | 0190-sliders.js |
| drawCurves | 12817 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12837 | 10 | — | 0190-sliders.js |
| openPlot | 12847 | 174 | — | 0190-sliders.js |
| openPlotWith | 13029 | 30 | — | 0190-sliders.js |
| askEngine | 13065 | 4 | — | 0190-sliders.js |
| numValue | 13073 | 4 | — | 0190-sliders.js |
| exactText | 13078 | 4 | — | 0190-sliders.js |
| applyPending | 13083 | 35 | — | 0190-sliders.js |
| compute | 13118 | 84 | — | 0190-sliders.js |
| autoView | 13202 | 50 | — | 0190-sliders.js |
| ctlRoom | 13253 | 4 | — | 0190-sliders.js |
| withoutRoom | 13258 | 5 | — | 0190-sliders.js |
| gifRoom | 13264 | 5 | — | 0190-sliders.js |
| niceStep | 13269 | 6 | — | 0190-sliders.js |
| engineNum | 13276 | 3 | — | 0190-sliders.js |
| fmt | 13280 | 7 | — | 0190-sliders.js |
| gridValues | 13289 | 8 | — | 0190-sliders.js |
| viewOk | 13298 | 4 | — | 0190-sliders.js |
| draw | 13302 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13413 | 27 | — | 0190-sliders.js |
| shortValue | 13442 | 10 | — | 0190-sliders.js |
| zoom | 13452 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13483 | 134 | — | 0190-sliders.js |
| showPoint | 13617 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13643 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13689 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13690 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13695 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13711 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13715 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13716 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13731 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13757 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13764 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13779 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13820 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13824 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13825 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13827 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13836 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13847 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13858 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13869 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13893 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13906 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13927 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13934 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13941 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13960 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13978 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13980 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13993 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14020 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14022 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14027 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14040 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14048 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14050 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14069 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14092 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14098 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14105 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14124 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14150 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14162 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14175 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14182 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14183 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14185 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14186 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14192 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14209 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14236 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14303 | 56 | — | 0230-area.js |
| syncAreaBox | 14360 | 8 | — | 0230-area.js |
| setAreaOpen | 14370 | 11 | — | 0230-area.js |
| revToggled | 14383 | 11 | — | 0230-area.js |
| revFailed | 14402 | 6 | — | 0230-area.js |
| revLit | 14408 | 1 | — | 0230-area.js |
| revTo3d | 14409 | 25 | — | 0230-area.js |
| revHint | 14436 | 5 | — | 0230-area.js |
| revReady | 14443 | 7 | — | 0230-area.js |
| buildShapes | 14454 | 27 | — | 0230-area.js |
| buildShapes2d | 14481 | 1 | — | 0230-area.js |
| drawShape2d | 14484 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14495 | 19 | — | 0230-area.js |
| areaG | 14514 | 1 | — | 0230-area.js |
| areaTyped | 14518 | 1 | — | 0230-area.js |
| areaPairChanged | 14519 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14586 | 16 | — | 0230-area.js |
| findCrossings | 14604 | 32 | — | 0230-area.js |
| niceNumber | 14638 | 14 | — | 0230-area.js |
| short | 14652 | 1 | — | 0230-area.js |
| numberPart | 14654 | 4 | — | 0230-area.js |
| splitRoots | 14659 | 8 | — | 0230-area.js |
| computeArea | 14670 | 9 | — | 0230-area.js |
| areaKey | 14680 | 4 | — | 0230-area.js |
| showAreaMode | 14684 | 7 | — | 0230-area.js |
| setAreaMode | 14691 | 11 | — | 0230-area.js |
| revealArea | 14703 | 9 | — | 0230-area.js |
| computeAreaOnly | 14713 | 72 | — | 0230-area.js |
| numberPartVec | 14785 | 1 | — | 0230-area.js |
| seriesY | 14788 | 11 | — | 0230-area.js |
| drawArea | 14799 | 88 | — | 0230-area.js |
| fmtK | 14888 | 5 | — | 0230-area.js |
| revState | 14894 | 4 | — | 0230-area.js |
| revUndoable | 14898 | 12 | — | 0230-area.js |
| revRestore | 14910 | 7 | — | 0230-area.js |
| revOpen | 14918 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14937 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14938 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14940 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14943 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14952 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14955 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14967 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15001 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15008 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15016 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15036 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15046 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15050 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15105 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15107 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15245 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15272 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15351 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15493 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15525 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15538 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15554 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15555 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15557 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15569 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15582 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15589 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15593 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15604 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15810 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15827 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15993 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16011 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16014 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16038 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16058 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16065 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16090 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16103 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16169 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16282 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16317 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16330 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16359 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16381 | 1 | — | 0260-volume.js |
| shapeTo3d | 16383 | 7 | — | 0260-volume.js |
| buildVolume3d | 16390 | 141 | — | 0260-volume.js |
| volumeAuto | 16533 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16545 | 5 | — | 0260-volume.js |
| drawSphere | 16552 | 25 | — | 0260-volume.js |
| clearVolume | 16578 | 8 | — | 0260-volume.js |
| setVolumeShade | 16588 | 14 | — | 0260-volume.js |
| solidNow | 16610 | 7 | — | 0260-volume.js |
| showSolidValues | 16617 | 17 | — | 0260-volume.js |
| solidRefresh | 16635 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16640 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16647 | 30 | — | 0260-volume.js |
| volumeSetup | 16678 | 10 | — | 0260-volume.js |
| realRegion | 16698 | 9 | — | 0260-volume.js |
| findRealRegion | 16707 | 58 | — | 0260-volume.js |
| signChanges | 16766 | 9 | — | 0260-volume.js |
| polar | 16775 | 1 | — | 0260-volume.js |
| regionExpr | 16778 | 6 | — | 0260-volume.js |
| regionNumeric | 16786 | 10 | — | 0260-volume.js |
| regionDigits | 16797 | 1 | — | 0260-volume.js |
| regionExact | 16803 | 1 | — | 0260-volume.js |
| regionIntegral | 16806 | 9 | — | 0260-volume.js |
| aboutValue | 16816 | 1 | — | 0260-volume.js |
| computeVolume | 16819 | 32 | — | 0260-volume.js |
| encOffer | 16854 | 9 | — | 0260-volume.js |
| computeSurface | 16865 | 64 | — | 0260-volume.js |
| encD | 16952 | 1 | — | 0260-volume.js |
| encGrid | 16954 | 5 | — | 0260-volume.js |
| encParts | 16960 | 22 | — | 0260-volume.js |
| encEdge | 16984 | 14 | — | 0260-volume.js |
| nearSimples | 16999 | 12 | — | 0260-volume.js |
| nearSimple | 17011 | 1 | — | 0260-volume.js |
| shiftSq | 17013 | 1 | — | 0260-volume.js |
| encValues | 17015 | 1 | — | 0260-volume.js |
| encRound | 17017 | 39 | — | 0260-volume.js |
| encRect | 17058 | 33 | — | 0260-volume.js |
| encSum | 17093 | 28 | — | 0260-volume.js |
| encNumeric | 17123 | 6 | — | 0260-volume.js |
| encText | 17130 | 12 | — | 0260-volume.js |
| encExpr | 17144 | 13 | — | 0260-volume.js |
| encIntegral | 17159 | 20 | — | 0260-volume.js |
| encRegion | 17182 | 34 | — | 0260-volume.js |
| computeEnclosed | 17217 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17306 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17307 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17321 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17338 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17340 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17439 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17511 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17528 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17528 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17530 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17537 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17552 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17560 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17566 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17600 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17610 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17621 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17705 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17711 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17729 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17802 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17804 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17813 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17838 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17869 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17935 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17955 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17968 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17979 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17980 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17986 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18036 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18037 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18043 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18067 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18076 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18107 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18114 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18117 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18124 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18142 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18146 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18161 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18166 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18167 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18342 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18355 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18405 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18413 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18429 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18463 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18481 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18482 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18489 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18495 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18507 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18512 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18527 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18546 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18567 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18617 | 10 | — | 0290-3d-plot-1.js |
| labText | 18628 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18631 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18632 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18643 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18658 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18663 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18682 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18697 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18726 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18728 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18730 | 1 | — | 0290-3d-plot-1.js |
| digits | 18732 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18742 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18746 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18753 | 29 | — | 0290-3d-plot-1.js |
| digText | 18783 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18792 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18794 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18796 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18800 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18812 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18892 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18901 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18917 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18924 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19088 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19115 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19144 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19165 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19177 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19190 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19203 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19263 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19266 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19295 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19373 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19404 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19446 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19492 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19499 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19505 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19514 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19519 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19525 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19526 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19527 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19531 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19532 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19533 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19541 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19593 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19617 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19674 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19704 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19735 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19759 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19766 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19821 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19828 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20039 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20058 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20101 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20104 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20105 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20107 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20111 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20117 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20232 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20280 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20300 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20435 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20448 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20505 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20626 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20791 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20834 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21034 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21055 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21057 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21068 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21087 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21118 | 1 | — | 0310-3d-plot-3.js |
| pp | 21120 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21123 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21130 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21140 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21147 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21185 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21225 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21233 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21240 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21270 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21272 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21279 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21296 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21310 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21385 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21500 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21570 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21599 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21652 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21677 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21736 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21748 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22000 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22004 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22787 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22800 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22821 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22852 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23072 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23073 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23075 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23084 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23085 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23087 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23090 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23091 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23097 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23108 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23109 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23122 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23155 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23167 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23187 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23210 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23234 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23255 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23270 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23290 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23315 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23325 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23348 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23377 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23899 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23905 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23907 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23926 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23984 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23988 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23994 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24002 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24014 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24214 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24217 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24220 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24221 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24222 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24248 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24255 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24267 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24276 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24296 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24319 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24325 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24329 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24348 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24386 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24430 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24464 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24466 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24467 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24473 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24475 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24487 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24500 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24512 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24523 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24542 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24555 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24577 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24584 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24596 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24601 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24646 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24674 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24689 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24726 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24794 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25003 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25028 | 14 | — | 0380-user-definitions.js |
| noteNames | 25043 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25059 | 26 | — | 0380-user-definitions.js |
| renameDef | 25089 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25098 | 1 | — | 0380-user-definitions.js |
| openDefs | 25099 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25246 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25254 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25272 | 9 | — | 0390-exchange-rates.js |
| openRates | 25281 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25315 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25325 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25326 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25335 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25346 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25356 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25400 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25420 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25431 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25444 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25457 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25458 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25493 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25494 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25508 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25529 | 17 | — | 0400-history-search-selection.js |
| valueNumber | 25547 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25554 | 12 | — | 0400-history-search-selection.js |
| selMore | 25566 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25636 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25641 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25652 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25657 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25674 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25683 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25708 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25733 | 12 | — | 0410-memory-keys.js |
| showMemory | 25745 | 6 | — | 0410-memory-keys.js |
| memOp | 25757 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25774 | 3 | — | 0410-memory-keys.js |
| memAdd | 25777 | 13 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25826 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25843 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25853 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25859 | 5 | — | 0420-what-is-new.js |
| closeNews | 25866 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25867 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25912 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25935 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25936 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25939 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25950 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25952 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25981 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25991 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25996 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26005 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26055 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26057 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26073 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26082 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26091 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26109 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26131 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26149 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26158 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26175 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26178 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26184 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26193 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26203 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26214 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26237 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26258 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26259 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26273 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26279 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26285 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26300 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26404 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26411 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26439 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26445 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26454 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26461 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26470 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26475 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26480 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26481 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26482 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26491 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26496 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26507 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26514 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26538 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26541 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26558 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26589 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26596 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26599 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26602 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26606 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26617 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26636 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26851 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26869 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26871 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26879 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26882 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26891 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26898 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26905 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26933 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26934 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26938 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26950 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26964 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27026 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27059 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27148 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27161 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27194 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27257 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27259 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27295 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27302 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27304 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27305 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27307 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27307 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27308 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27310 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27312 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27313 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27316 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27320 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27320 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27322 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27323 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27324 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27326 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27328 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27341 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27347 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27350 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27351 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27355 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27416 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27426 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27436 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27539 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27614 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27664 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27737 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27777 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27782 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27788 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27846 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27853 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27855 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27875 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27876 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27877 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27879 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27882 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27883 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27929 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27944 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27948 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27954 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27960 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28006 | 1 | — | 0450-conversion.js |
| fuelFrom | 28007 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28010 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28029 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28031 | 5 | — | 0460-statistics-1.js |
| statNum | 28037 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28052 | 5 | — | 0460-statistics-1.js |
| statVal | 28061 | 4 | — | 0460-statistics-1.js |
| statPlain | 28072 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28093 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28105 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28116 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28129 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28136 | 4 | — | 0460-statistics-1.js |
| statMedian | 28146 | 1 | — | 0460-statistics-1.js |
| statSum | 28150 | 5 | — | 0460-statistics-1.js |
| statOne | 28156 | 17 | — | 0460-statistics-1.js |
| allSame | 28176 | 1 | — | 0460-statistics-1.js |
| statLine | 28179 | 17 | — | 0460-statistics-1.js |
| statR2 | 28198 | 10 | — | 0460-statistics-1.js |
| statModels | 28209 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28328 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28338 | 14 | — | 0460-statistics-1.js |
| slipKey | 28380 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28382 | 155 | — | 0460-statistics-1.js |
| importDecode | 28552 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28569 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28590 | 7 | — | 0460-statistics-1.js |
| importParse | 28598 | 33 | — | 0460-statistics-1.js |
| importFailText | 28631 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28642 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28657 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28732 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28756 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28762 | 2 | — | 0460-statistics-1.js |
| noteWord | 28765 | 1 | — | 0460-statistics-1.js |
| noteUses | 28767 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28776 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29427 | 9 | — | 0460-statistics-1.js |
| DISTS | 29437 | 7 | — | 0460-statistics-1.js |
| distCheck | 29446 | 7 | — | 0460-statistics-1.js |
| distPdf | 29454 | 14 | — | 0460-statistics-1.js |
| distMoments | 29486 | 7 | — | 0470-statistics-2.js |
| distRange | 29493 | 8 | — | 0470-statistics-2.js |
| distExpr | 29507 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29524 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29567 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29595 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29611 | 8 | — | 0470-statistics-2.js |
| tickNum | 29619 | 1 | — | 0470-statistics-2.js |
| binStep | 29623 | 10 | — | 0470-statistics-2.js |
| statPoly | 29634 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29655 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29657 | 1 | — | 0470-statistics-2.js |
| statsNow | 29663 | 1 | — | 0470-statistics-2.js |
| statsWith | 29667 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29678 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29701 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29715 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30449 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30812 | 1 | — | 0480-tools-1.js |
| toolMatches | 30813 | 6 | — | 0480-tools-1.js |
| toolTexts | 30824 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30837 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30846 | 4 | — | 0480-tools-1.js |
| toolMoment | 30855 | 1 | — | 0480-tools-1.js |
| toolCopy | 30856 | 1 | — | 0480-tools-1.js |
| toolKeep | 30857 | 1 | — | 0480-tools-1.js |
| toolMemo | 30859 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30860 | 1 | — | 0480-tools-1.js |
| itApi | 30861 | 8 | — | 0480-tools-1.js |
| loadCAD | 30870 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30876 | 4 | — | 0480-tools-1.js |
| cadApi | 30880 | 12 | — | 0480-tools-1.js |
| openCAD | 30892 | 4 | — | 0480-tools-1.js |
| pickCad | 30898 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30923 | 8 | — | 0480-tools-1.js |
| cadArrived | 30931 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30958 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30961 | 4 | — | 0480-tools-1.js |
| arApi | 30967 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30974 | 3 | — | 0480-tools-1.js |
| loadTech | 30980 | 4 | — | 0480-tools-1.js |
| jsonOf | 30984 | 1 | — | 0480-tools-1.js |
| techApi | 30985 | 23 | — | 0480-tools-1.js |
| openTech | 31008 | 3 | — | 0480-tools-1.js |
| addToolLine | 31013 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31026 | 1 | — | 0480-tools-1.js |
| itKindOf | 31031 | 15 | — | 0480-tools-1.js |
| itWork | 31046 | 4 | — | 0480-tools-1.js |
| itPreview | 31051 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31060 | 6 | — | 0480-tools-1.js |
| updateItBand | 31069 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31085 | 3 | — | 0480-tools-1.js |
| useTool | 31088 | 11 | — | 0480-tools-1.js |
| toolRow | 31099 | 5 | — | 0480-tools-1.js |
| openTools | 31104 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31147 | 2 | — | 0480-tools-1.js |
| PV | 31150 | 23 | — | 0480-tools-1.js |
| PHYS | 31175 | 144 | — | 0480-tools-1.js |
| sigDigits | 31320 | 8 | — | 0480-tools-1.js |
| sigRound | 31330 | 13 | — | 0480-tools-1.js |
| unitShow | 31344 | 1 | — | 0480-tools-1.js |
| supNum | 31345 | 1 | — | 0480-tools-1.js |
| unitDim | 31348 | 8 | — | 0480-tools-1.js |
| physValue | 31358 | 11 | — | 0480-tools-1.js |
| physParse | 31370 | 6 | — | 0480-tools-1.js |
| physSolve | 31377 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31417 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31614 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31615 | 1 | — | 0480-tools-1.js |
| prRng | 31618 | 5 | — | 0480-tools-1.js |
| prGcd | 31623 | 1 | — | 0480-tools-1.js |
| prQ | 31624 | 1 | — | 0480-tools-1.js |
| prQtext | 31625 | 1 | — | 0480-tools-1.js |
| prPoly | 31628 | 9 | — | 0480-tools-1.js |
| prMake | 31638 | 75 | — | 0480-tools-1.js |
| prSteps | 31714 | 1 | — | 0480-tools-1.js |
| prAsk | 31715 | 6 | — | 0480-tools-1.js |
| prAnswer | 31722 | 8 | — | 0480-tools-1.js |
| prParts | 31731 | 7 | — | 0480-tools-1.js |
| prJudge | 31739 | 23 | — | 0480-tools-1.js |
| prHint | 31763 | 11 | — | 0480-tools-1.js |
| prRedo | 31774 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31775 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31776 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31780 | 2 | — | 0480-tools-1.js |
| prIsIT | 31782 | 1 | — | 0480-tools-1.js |
| prSub | 31783 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31784 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31785 | 76 | — | 0480-tools-1.js |
| prAskIT | 31861 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31887 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31899 | 18 | — | 0480-tools-1.js |
| prHintIT | 31918 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31946 | 32 | — | 0480-tools-1.js |
| itGoName | 32094 | 6 | — | 0490-tools-2.js |
| itGo | 32100 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32105 | 23 | — | 0490-tools-2.js |
| openITIndex | 32128 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32142 | 13 | — | 0490-tools-2.js |
| prPrint | 32155 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32165 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32275 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32359 | 1 | — | 0490-tools-2.js |
| cardOf | 32368 | 1 | — | 0490-tools-2.js |
| levelName | 32369 | 1 | — | 0490-tools-2.js |
| openLearn | 32370 | 30 | — | 0490-tools-2.js |
| cardGraph | 32401 | 34 | — | 0490-tools-2.js |
| cardExample | 32438 | 18 | — | 0490-tools-2.js |
| cardSection | 32456 | 1 | — | 0490-tools-2.js |
| symLearned | 32473 | 1 | — | 0490-tools-2.js |
| symDictInto | 32474 | 26 | — | 0490-tools-2.js |
| symExample | 32502 | 5 | — | 0490-tools-2.js |
| symSlider | 32508 | 25 | — | 0490-tools-2.js |
| openSymCard | 32534 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32561 | 33 | — | 0490-tools-2.js |
| openCard | 32595 | 34 | — | 0490-tools-2.js |
| autoArgs | 32630 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32640 | 27 | — | 0490-tools-2.js |
| keyWhere | 32671 | 8 | — | 0490-tools-2.js |
| howShown | 32679 | 1 | — | 0490-tools-2.js |
| howGo | 32680 | 1 | — | 0490-tools-2.js |
| howRow | 32681 | 9 | — | 0490-tools-2.js |
| cardForLine | 32691 | 24 | — | 0490-tools-2.js |
| cardKeys | 32716 | 1 | — | 0490-tools-2.js |
| cardHow | 32721 | 7 | — | 0490-tools-2.js |
| lsE | 32729 | 1 | — | 0490-tools-2.js |
| lsS | 32730 | 1 | — | 0490-tools-2.js |
| lessonFill | 32741 | 10 | — | 0490-tools-2.js |
| prHow | 32752 | 1 | — | 0490-tools-2.js |
| unitSheet | 32755 | 10 | — | 0490-tools-2.js |
| newestLine | 32768 | 1 | — | 0490-tools-2.js |
| openToolId | 32769 | 1 | — | 0490-tools-2.js |
| open3dTry | 32770 | 7 | — | 0490-tools-2.js |
| needLine | 32777 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32778 | 36 | — | 0490-tools-2.js |
| openAppCard | 32814 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32833 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32838 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32846 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32858 | 8 | — | 0500-lists.js |
| openLists | 32866 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32876 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32935 | 2 | — | 0510-result-actions.js |
| copyActs | 32937 | 1 | — | 0510-result-actions.js |
| valueSheet | 32938 | 6 | — | 0510-result-actions.js |
| resultSheet | 32946 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32960 | 7 | — | 0510-result-actions.js |
| keepResult | 32972 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33139 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33341 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33374 | 10 | — | 0520-settings.js |
| fitBar | 33388 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33399 | 10 | — | 0520-settings.js |
| precisionSheet | 33410 | 14 | — | 0520-settings.js |
| cycle | 33424 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33450 | 5 | — | 0530-about.js |
| shareApp | 33456 | 6 | — | 0530-about.js |
| sendFeedback | 33464 | 9 | — | 0530-about.js |
| openAbout | 33473 | 51 | — | 0530-about.js |
| loadLicenses | 33525 | 10 | — | 0530-about.js |
| openLicenses | 33535 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33565 | 1 | — | 0540-pro.js |
| proPrompt | 33571 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33608 | 5 | — | 0540-pro.js |
| openTerms | 33616 | 1 | — | 0540-pro.js |
| cautionLine | 33622 | 4 | — | 0540-pro.js |
| joinSentences | 33627 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33632 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33644 | 1 | — | 0540-pro.js |
| PRO_LINE | 33646 | 24 | — | 0540-pro.js |
| PRO_INFO | 33671 | 32 | — | 0540-pro.js |
| proFeatures | 33707 | 7 | — | 0540-pro.js |
| proIco | 33737 | 6 | — | 0540-pro.js |
| freeFeatures | 33744 | 6 | — | 0540-pro.js |
| openPro | 33750 | 7 | — | 0540-pro.js |
| proStrip | 33761 | 18 | — | 0540-pro.js |
| fillPro | 33779 | 78 | — | 0540-pro.js |
| buyPro | 33857 | 4 | — | 0540-pro.js |
| restorePro | 33861 | 5 | — | 0540-pro.js |
| proChanged | 33867 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33883 | 30 | — | 0550-export.js |
| plainNumber | 33918 | 10 | — | 0550-export.js |
| clearHistImport | 33936 | 4 | histImport | 0550-export.js |
| importHistory | 33940 | 6 | histImport | 0550-export.js |
| csvContext | 33961 | 6 | — | 0550-export.js |
| readContext | 33967 | 13 | — | 0550-export.js |
| mapSnapshot | 33980 | 1 | — | 0550-export.js |
| fitFormOk | 33985 | 1 | — | 0550-export.js |
| histArith | 33991 | 28 | — | 0550-export.js |
| histValueOk | 34019 | 1 | — | 0550-export.js |
| histDec | 34027 | 1 | — | 0550-export.js |
| histKindCell | 34035 | 1 | — | 0550-export.js |
| histValueCell | 34042 | 1 | — | 0550-export.js |
| histSolFits | 34045 | 9 | — | 0550-export.js |
| histValueFits | 34057 | 21 | — | 0550-export.js |
| histToolFromFile | 34082 | 15 | — | 0550-export.js |
| histKeyExpr | 34098 | 1 | — | 0550-export.js |
| histFromComma | 34100 | 7 | — | 0550-export.js |
| histFromFile | 34111 | 6 | — | 0550-export.js |
| histExprFromFile | 34120 | 4 | — | 0550-export.js |
| histMinute | 34126 | 1 | — | 0550-export.js |
| histFileSame | 34139 | 24 | — | 0550-export.js |
| histAnswerKey | 34166 | 6 | — | 0550-export.js |
| histSameLine | 34172 | 13 | — | 0550-export.js |
| histMergeOk | 34188 | 1 | — | 0550-export.js |
| renumberRead | 34193 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34208 | 6 | — | 0550-export.js |
| parseHistoryFile | 34215 | 91 | — | 0550-export.js |
| histLoss | 34319 | 1 | — | 0550-export.js |
| histCsvKey | 34320 | 1 | — | 0550-export.js |
| readHistoryFile | 34329 | 85 | histPinned | 0550-export.js |
| historyFileText | 34418 | 1 | — | 0550-export.js |
| exportHistory | 34421 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34452 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34457 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34465 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34475 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34481 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34490 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34508 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34538 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34561 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34568 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34603 | 7 | — | 0570-back-pause.js |
| resetKeys | 34614 | 20 | — | 0570-back-pause.js |
| resetSheet | 34634 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34659 | 12 | — | 0570-back-pause.js |
| undoReady | 34673 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34677 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34679 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34682 | 7 | — | 0570-back-pause.js |
| resetAll | 34689 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34719 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34725 | 10 | — | 0570-back-pause.js |
| resetUndo | 34735 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34795 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34804 | 9 | — | 0570-back-pause.js |
| plainObj | 34813 | 1 | — | 0570-back-pause.js |
| nameOk | 34815 | 1 | — | 0570-back-pause.js |
| textOk | 34816 | 1 | — | 0570-back-pause.js |
| defVarOk | 34817 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34818 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34821 | 2 | — | 0570-back-pause.js |
| backupValue | 34824 | 51 | — | 0570-back-pause.js |
| backupCheck | 34878 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34927 | 4 | — | 0570-back-pause.js |
| utf8Size | 34952 | 10 | — | 0570-back-pause.js |
| megabytes | 34962 | 1 | — | 0570-back-pause.js |
| groupedInt | 34963 | 1 | — | 0570-back-pause.js |
| backupOver | 34965 | 35 | — | 0570-back-pause.js |
| backupData | 35001 | 23 | — | 0570-back-pause.js |
| backupExport | 35024 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35061 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35075 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35093 | 13 | — | 0570-back-pause.js |
| backupArrived | 35107 | 7 | — | 0570-back-pause.js |
| backupSheet | 35115 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35145 | 12 | — | 0570-back-pause.js |
| backupApply | 35157 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35205 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35206 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35239 | 3 | — | 0580-boot.js |
| activeSkin | 35242 | 1 | — | 0580-boot.js |
| skinFace | 35244 | 6 | — | 0580-boot.js |
| openSettingAt | 35251 | 8 | — | 0580-boot.js |
| openThemes | 35260 | 5 | — | 0580-boot.js |
| closeSkinTip | 35270 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35271 | 21 | skinTip | 0580-boot.js |
| tellBars | 35295 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35305 | 7 | — | 0580-boot.js |
| addKeyHint | 35313 | 4 | — | 0580-boot.js |
| syncKeyHints | 35317 | 6 | — | 0580-boot.js |
| fitKeyHints | 35325 | 13 | — | 0580-boot.js |
| applyTheme | 35339 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35370 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35394 | 20 | — | 0580-boot.js |
| chooseLanguage | 35417 | 5 | — | 0580-boot.js |
| langAutoLabel | 35423 | 5 | — | 0580-boot.js |
| langAutoNote | 35428 | 1 | — | 0580-boot.js |
| setLanguage | 35429 | 25 | — | 0580-boot.js |
| boot | 35478 | 28 | — | 0580-boot.js |
| startupMark | 35511 | 8 | — | 0580-boot.js |
| startEngine | 35519 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
