# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,538、ページの関数の一番上の関数 1,558、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21990 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29677 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28738 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23363 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21734 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4913 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26598 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24780 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15590 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33101 | 202 | settings | 0520-settings.js |
| liquidPaint | 20820 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24000 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8482 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31379 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19814 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12833 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18153 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15813 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18910 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20612 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30411 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28344 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25085 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31137 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16376 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10692 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15337 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15093 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13469 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20286 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10840 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1387 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2377 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26828 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1285 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10215 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1394 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1883 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2118 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25257 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7639 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2342 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25385 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28617 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1391 | 45 | 2 | keepLine, releaseKept |
| histSel | 1367 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1396 | 7 | 2 | liveCell, liveCellOff |
| page | 1678 | 7 | 2 | setPage, settingsChanged |
| sugData | 11717 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35166 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1367 | 4 | 2 | closeNews, showNews |
| fromBand | 1397 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4890 | 3 | 2 | commit, commitWork |
| stopping | 4890 | 3 | 2 | commit, commitWork |
| skinTip | 35231 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1367 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1396 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1467 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1367 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1395 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4890 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11179 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11717 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11717 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33895 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26043 | 4 | 1 | digitsMark |
| histReveal | 1400 | 3 | 1 | revealHistLine |
| pinch | 1527 | 3 | 1 | bindPinch |
| olderJob | 7639 | 3 | 1 | renderHistory |
| engineName | 33402 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1369 | 2 | 1 | memOp |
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
| applyUnc | 7228 | 10 | — | 0120-giac-3.js |
| settlePM | 7242 | 1 | — | 0120-giac-3.js |
| settleUnc | 7247 | 21 | — | 0120-giac-3.js |
| pmRight | 7286 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7287 | 1 | — | 0120-giac-3.js |
| lossKind | 7288 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7303 | 1 | — | 0120-giac-3.js |
| lossFound | 7306 | 17 | — | 0120-giac-3.js |
| settleLoss | 7325 | 31 | — | 0120-giac-3.js |
| lossPreview | 7358 | 6 | — | 0120-giac-3.js |
| decParts | 7366 | 6 | — | 0120-giac-3.js |
| sigDigits | 7373 | 1 | — | 0120-giac-3.js |
| roundSig | 7375 | 12 | — | 0120-giac-3.js |
| decAgree | 7388 | 7 | — | 0120-giac-3.js |
| curPrecision | 7396 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7400 | 1 | — | 0120-giac-3.js |
| ansBack | 7416 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7435 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7438 | 1 | — | 0120-giac-3.js |
| bigTried | 7439 | 1 | — | 0120-giac-3.js |
| hpGet | 7440 | 1 | — | 0120-giac-3.js |
| selUnc | 7444 | 5 | — | 0120-giac-3.js |
| lineUsable | 7450 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7452 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7456 | 5 | — | 0120-giac-3.js |
| refApprox | 7462 | 10 | — | 0120-giac-3.js |
| refineRefs | 7476 | 23 | — | 0120-giac-3.js |
| lineAgain | 7502 | 1 | — | 0120-giac-3.js |
| bigExact | 7503 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7545 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7557 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7563 | 4 | — | 0120-giac-3.js |
| insertResult | 7568 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7606 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7615 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7617 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7623 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7624 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7632 | 1 | — | 0120-giac-3.js |
| renderHistory | 7640 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7679 | 4 | — | 0120-giac-3.js |
| drawOlder | 7683 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7698 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7702 | 12 | — | 0120-giac-3.js |
| historyItem | 7715 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7778 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7804 | 16 | — | 0120-giac-3.js |
| oneItems | 7825 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7826 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7827 | 11 | — | 0120-giac-3.js |
| oneLines | 7838 | 14 | — | 0120-giac-3.js |
| edgeFade | 7854 | 6 | — | 0120-giac-3.js |
| fadeSel | 7864 | 1 | — | 0120-giac-3.js |
| fadesIn | 7865 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7878 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7887 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7913 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7964 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7965 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7973 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8007 | 89 | — | 0120-giac-3.js |
| functionOfX | 8099 | 8 | — | 0120-giac-3.js |
| outerParens | 8108 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8127 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8186 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8196 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8206 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8219 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8223 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8235 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8246 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8249 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8269 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8275 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8276 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8283 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8310 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8330 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8440 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8482 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8671 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8736 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8768 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8788 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9900 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9912 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9935 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9938 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9942 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9959 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9960 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9972 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9983 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10045 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10084 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10199 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10241 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10248 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10249 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10262 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10263 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10264 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10270 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10296 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10304 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10370 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10412 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10421 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10430 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10439 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10449 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10463 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10479 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10484 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10496 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10497 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10498 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10499 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10500 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10504 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10507 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10518 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10519 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10534 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10548 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10549 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10551 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10586 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10602 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10620 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10621 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10632 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10645 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10679 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10692 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10832 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10841 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10858 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10867 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10888 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10894 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10915 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10921 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10931 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10946 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10978 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10983 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11022 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11041 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11085 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11152 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11160 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11180 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11185 | 14 | — | 0160-examples.js |
| runStarter | 11199 | 6 | nextOpts | 0160-examples.js |
| useExample | 11347 | 5 | — | 0160-examples.js |
| openExamples | 11352 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11386 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11421 | 7 | — | 0170-catalogs.js |
| catName | 11465 | 1 | — | 0170-catalogs.js |
| openCatalog | 11584 | 73 | — | 0170-catalogs.js |
| catalogRow | 11657 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11690 | 11 | — | 0170-catalogs.js |
| useItem | 11701 | 5 | — | 0170-catalogs.js |
| unitText | 11743 | 5 | — | 0170-catalogs.js |
| loadSugData | 11748 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11755 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11783 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11799 | 15 | — | 0170-catalogs.js |
| unitsIn | 11816 | 14 | — | 0170-catalogs.js |
| unitNote | 11830 | 1 | — | 0170-catalogs.js |
| conversionChips | 11832 | 13 | — | 0170-catalogs.js |
| nameChips | 11847 | 40 | — | 0170-catalogs.js |
| unitCategory | 11888 | 4 | — | 0170-catalogs.js |
| showSuggest | 11892 | 11 | — | 0170-catalogs.js |
| applySuggest | 11904 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11925 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11965 | 62 | — | 0170-catalogs.js |
| argContext | 12032 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12050 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12085 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12113 | 1 | — | 0180-plot.js |
| topParts | 12115 | 12 | — | 0180-plot.js |
| topEquals | 12128 | 9 | — | 0180-plot.js |
| lineItems | 12140 | 28 | — | 0180-plot.js |
| equal2dKey | 12172 | 1 | — | 0180-plot.js |
| equal2dFor | 12173 | 9 | — | 0180-plot.js |
| plotItems | 12182 | 7 | — | 0180-plot.js |
| boxKind | 12190 | 1 | — | 0180-plot.js |
| tRange | 12192 | 1 | — | 0180-plot.js |
| sampleCurve | 12194 | 27 | — | 0180-plot.js |
| marchCells | 12223 | 48 | — | 0180-plot.js |
| gridAxis | 12271 | 1 | — | 0180-plot.js |
| computeImplicit | 12273 | 45 | — | 0180-plot.js |
| implicitWindow | 12319 | 8 | — | 0180-plot.js |
| shownExpr | 12330 | 1 | — | 0180-plot.js |
| setItems | 12331 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12368 | 1 | — | 0190-sliders.js |
| sliderLetters | 12370 | 13 | — | 0190-sliders.js |
| withSliders | 12384 | 4 | — | 0190-sliders.js |
| sliderOf | 12391 | 9 | — | 0190-sliders.js |
| sliderSet | 12400 | 5 | — | 0190-sliders.js |
| sliderNum | 12406 | 5 | — | 0190-sliders.js |
| sliderValues | 12411 | 5 | — | 0190-sliders.js |
| sliderShown | 12416 | 1 | — | 0190-sliders.js |
| sliderBox | 12419 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12545 | 22 | — | 0190-sliders.js |
| sliderGif | 12569 | 39 | — | 0190-sliders.js |
| frameWithBand | 12609 | 12 | — | 0190-sliders.js |
| closedCurve | 12623 | 6 | — | 0190-sliders.js |
| selfCrossings | 12635 | 35 | — | 0190-sliders.js |
| crossesItself | 12670 | 38 | — | 0190-sliders.js |
| overlapShare | 12711 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12747 | 1 | — | 0190-sliders.js |
| curveValue | 12748 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12762 | 23 | — | 0190-sliders.js |
| computeCurves | 12785 | 9 | — | 0190-sliders.js |
| curvesBox | 12795 | 8 | — | 0190-sliders.js |
| drawCurves | 12803 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12823 | 10 | — | 0190-sliders.js |
| openPlot | 12833 | 174 | — | 0190-sliders.js |
| openPlotWith | 13015 | 30 | — | 0190-sliders.js |
| askEngine | 13051 | 4 | — | 0190-sliders.js |
| numValue | 13059 | 4 | — | 0190-sliders.js |
| exactText | 13064 | 4 | — | 0190-sliders.js |
| applyPending | 13069 | 35 | — | 0190-sliders.js |
| compute | 13104 | 84 | — | 0190-sliders.js |
| autoView | 13188 | 50 | — | 0190-sliders.js |
| ctlRoom | 13239 | 4 | — | 0190-sliders.js |
| withoutRoom | 13244 | 5 | — | 0190-sliders.js |
| gifRoom | 13250 | 5 | — | 0190-sliders.js |
| niceStep | 13255 | 6 | — | 0190-sliders.js |
| engineNum | 13262 | 3 | — | 0190-sliders.js |
| fmt | 13266 | 7 | — | 0190-sliders.js |
| gridValues | 13275 | 8 | — | 0190-sliders.js |
| viewOk | 13284 | 4 | — | 0190-sliders.js |
| draw | 13288 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13399 | 27 | — | 0190-sliders.js |
| shortValue | 13428 | 10 | — | 0190-sliders.js |
| zoom | 13438 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13469 | 134 | — | 0190-sliders.js |
| showPoint | 13603 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13629 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13675 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13676 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13681 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13697 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13701 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13702 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13717 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13743 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13750 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13765 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13806 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13810 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13811 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13813 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13822 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13833 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13844 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13855 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13879 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13892 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13913 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13920 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13927 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13946 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13964 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13966 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13979 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14006 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14008 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14013 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14026 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14034 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14036 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14055 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14078 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14084 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14091 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14110 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14136 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14148 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14161 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14168 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14169 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14171 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14172 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14178 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14195 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14222 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14289 | 56 | — | 0230-area.js |
| syncAreaBox | 14346 | 8 | — | 0230-area.js |
| setAreaOpen | 14356 | 11 | — | 0230-area.js |
| revToggled | 14369 | 11 | — | 0230-area.js |
| revFailed | 14388 | 6 | — | 0230-area.js |
| revLit | 14394 | 1 | — | 0230-area.js |
| revTo3d | 14395 | 25 | — | 0230-area.js |
| revHint | 14422 | 5 | — | 0230-area.js |
| revReady | 14429 | 7 | — | 0230-area.js |
| buildShapes | 14440 | 27 | — | 0230-area.js |
| buildShapes2d | 14467 | 1 | — | 0230-area.js |
| drawShape2d | 14470 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14481 | 19 | — | 0230-area.js |
| areaG | 14500 | 1 | — | 0230-area.js |
| areaTyped | 14504 | 1 | — | 0230-area.js |
| areaPairChanged | 14505 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14572 | 16 | — | 0230-area.js |
| findCrossings | 14590 | 32 | — | 0230-area.js |
| niceNumber | 14624 | 14 | — | 0230-area.js |
| short | 14638 | 1 | — | 0230-area.js |
| numberPart | 14640 | 4 | — | 0230-area.js |
| splitRoots | 14645 | 8 | — | 0230-area.js |
| computeArea | 14656 | 9 | — | 0230-area.js |
| areaKey | 14666 | 4 | — | 0230-area.js |
| showAreaMode | 14670 | 7 | — | 0230-area.js |
| setAreaMode | 14677 | 11 | — | 0230-area.js |
| revealArea | 14689 | 9 | — | 0230-area.js |
| computeAreaOnly | 14699 | 72 | — | 0230-area.js |
| numberPartVec | 14771 | 1 | — | 0230-area.js |
| seriesY | 14774 | 11 | — | 0230-area.js |
| drawArea | 14785 | 88 | — | 0230-area.js |
| fmtK | 14874 | 5 | — | 0230-area.js |
| revState | 14880 | 4 | — | 0230-area.js |
| revUndoable | 14884 | 12 | — | 0230-area.js |
| revRestore | 14896 | 7 | — | 0230-area.js |
| revOpen | 14904 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14923 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14924 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14926 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14929 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14938 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14941 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14953 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14987 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14994 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15002 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15022 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15032 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15036 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15091 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15093 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15231 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15258 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15337 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15479 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15511 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15524 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15540 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15541 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15543 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15555 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15568 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15575 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15579 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15590 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15796 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15813 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15979 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15997 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16000 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16024 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16044 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16051 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16076 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16089 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16155 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16268 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16303 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16316 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16345 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16367 | 1 | — | 0260-volume.js |
| shapeTo3d | 16369 | 7 | — | 0260-volume.js |
| buildVolume3d | 16376 | 141 | — | 0260-volume.js |
| volumeAuto | 16519 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16531 | 5 | — | 0260-volume.js |
| drawSphere | 16538 | 25 | — | 0260-volume.js |
| clearVolume | 16564 | 8 | — | 0260-volume.js |
| setVolumeShade | 16574 | 14 | — | 0260-volume.js |
| solidNow | 16596 | 7 | — | 0260-volume.js |
| showSolidValues | 16603 | 17 | — | 0260-volume.js |
| solidRefresh | 16621 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16626 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16633 | 30 | — | 0260-volume.js |
| volumeSetup | 16664 | 10 | — | 0260-volume.js |
| realRegion | 16684 | 9 | — | 0260-volume.js |
| findRealRegion | 16693 | 58 | — | 0260-volume.js |
| signChanges | 16752 | 9 | — | 0260-volume.js |
| polar | 16761 | 1 | — | 0260-volume.js |
| regionExpr | 16764 | 6 | — | 0260-volume.js |
| regionNumeric | 16772 | 10 | — | 0260-volume.js |
| regionDigits | 16783 | 1 | — | 0260-volume.js |
| regionExact | 16789 | 1 | — | 0260-volume.js |
| regionIntegral | 16792 | 9 | — | 0260-volume.js |
| aboutValue | 16802 | 1 | — | 0260-volume.js |
| computeVolume | 16805 | 32 | — | 0260-volume.js |
| encOffer | 16840 | 9 | — | 0260-volume.js |
| computeSurface | 16851 | 64 | — | 0260-volume.js |
| encD | 16938 | 1 | — | 0260-volume.js |
| encGrid | 16940 | 5 | — | 0260-volume.js |
| encParts | 16946 | 22 | — | 0260-volume.js |
| encEdge | 16970 | 14 | — | 0260-volume.js |
| nearSimples | 16985 | 12 | — | 0260-volume.js |
| nearSimple | 16997 | 1 | — | 0260-volume.js |
| shiftSq | 16999 | 1 | — | 0260-volume.js |
| encValues | 17001 | 1 | — | 0260-volume.js |
| encRound | 17003 | 39 | — | 0260-volume.js |
| encRect | 17044 | 33 | — | 0260-volume.js |
| encSum | 17079 | 28 | — | 0260-volume.js |
| encNumeric | 17109 | 6 | — | 0260-volume.js |
| encText | 17116 | 12 | — | 0260-volume.js |
| encExpr | 17130 | 13 | — | 0260-volume.js |
| encIntegral | 17145 | 20 | — | 0260-volume.js |
| encRegion | 17168 | 34 | — | 0260-volume.js |
| computeEnclosed | 17203 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17292 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17293 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17307 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17324 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17326 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17425 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17497 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17514 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17514 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17516 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17523 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17538 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17546 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17552 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17586 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17596 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17607 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17691 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17697 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17715 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17788 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17790 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17799 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17824 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17855 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17921 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17941 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17954 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17965 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17966 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17972 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18022 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18023 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18029 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18053 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18062 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18093 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18100 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18103 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18110 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18128 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18132 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18147 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18152 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18153 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18328 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18341 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18391 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18399 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18415 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18449 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18467 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18468 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18475 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18481 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18493 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18498 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18513 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18532 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18553 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18603 | 10 | — | 0290-3d-plot-1.js |
| labText | 18614 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18617 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18618 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18629 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18644 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18649 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18668 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18683 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18712 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18714 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18716 | 1 | — | 0290-3d-plot-1.js |
| digits | 18718 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18728 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18732 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18739 | 29 | — | 0290-3d-plot-1.js |
| digText | 18769 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18778 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18780 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18782 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18786 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18798 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18878 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18887 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18903 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18910 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19074 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19101 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19130 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19151 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19163 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19176 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19189 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19249 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19252 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19281 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19359 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19390 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19432 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19478 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19485 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19491 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19500 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19505 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19511 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19512 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19513 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19517 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19518 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19519 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19527 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19579 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19603 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19660 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19690 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19721 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19745 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19752 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19807 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19814 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20025 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20044 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20087 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20090 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20091 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20093 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20097 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20103 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20218 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20266 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20286 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20421 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20434 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20491 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20612 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20777 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20820 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21020 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21041 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21043 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21054 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21073 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21104 | 1 | — | 0310-3d-plot-3.js |
| pp | 21106 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21109 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21116 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21126 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21133 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21171 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21211 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21219 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21226 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21256 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21258 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21265 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21282 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21296 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21371 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21486 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21556 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21585 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21638 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21663 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21722 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21734 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21986 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21990 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22773 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22786 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22807 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22838 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23058 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23059 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23061 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23070 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23071 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23073 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23076 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23077 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23083 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23094 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23095 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23108 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23141 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23153 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23173 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23196 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23220 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23241 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23256 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23276 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23301 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23311 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23334 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23363 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23885 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23891 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23893 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23912 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23970 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23974 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23980 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23988 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24000 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24200 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24203 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24206 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24207 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24208 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24234 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24241 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24253 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24262 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24282 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24305 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24311 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24315 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24334 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24372 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24416 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24450 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24452 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24453 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24459 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24461 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24473 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24486 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24498 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24509 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24528 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24541 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24563 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24570 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24582 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24587 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24632 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24660 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24675 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24712 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24780 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24989 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25014 | 14 | — | 0380-user-definitions.js |
| noteNames | 25029 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25045 | 26 | — | 0380-user-definitions.js |
| renameDef | 25075 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25084 | 1 | — | 0380-user-definitions.js |
| openDefs | 25085 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25232 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25240 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25258 | 9 | — | 0390-exchange-rates.js |
| openRates | 25267 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25301 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25311 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25312 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25321 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25332 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25342 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25386 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25406 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25417 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25430 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25443 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25444 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25479 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25480 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25494 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25515 | 17 | — | 0400-history-search-selection.js |
| valueNumber | 25533 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25540 | 12 | — | 0400-history-search-selection.js |
| selMore | 25552 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25622 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25627 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25638 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25643 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25660 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25669 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25694 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25719 | 12 | — | 0410-memory-keys.js |
| showMemory | 25731 | 4 | — | 0410-memory-keys.js |
| memOp | 25735 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25788 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25805 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25815 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25821 | 5 | — | 0420-what-is-new.js |
| closeNews | 25828 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25829 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25874 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25897 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25898 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25901 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25912 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25914 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25943 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25953 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25958 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25967 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26017 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26019 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26035 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26044 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26053 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26071 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26093 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26111 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26120 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26137 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26140 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26146 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26155 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26165 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26176 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26199 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26220 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26221 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26235 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26241 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26247 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26262 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26366 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26373 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26401 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26407 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26416 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26423 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26432 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26437 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26442 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26443 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26444 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26453 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26458 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26469 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26476 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26500 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26503 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26520 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26551 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26558 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26561 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26564 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26568 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26579 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26598 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26813 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26831 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26833 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26841 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26844 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26853 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26860 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26867 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26895 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26896 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26900 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26912 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26926 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26988 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27021 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27110 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27123 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27156 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27219 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27221 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27257 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27264 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27266 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27267 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27269 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27269 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27270 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27272 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27274 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27275 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27278 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27282 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27282 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27284 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27285 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27286 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27288 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27290 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27303 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27309 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27312 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27313 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27317 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27378 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27388 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27398 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27501 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27576 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27626 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27699 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27739 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27744 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27750 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27808 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27815 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27817 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27837 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27838 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27839 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27841 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27844 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27845 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27891 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27906 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27910 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27916 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27922 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27968 | 1 | — | 0450-conversion.js |
| fuelFrom | 27969 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27972 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27991 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27993 | 5 | — | 0460-statistics-1.js |
| statNum | 27999 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28014 | 5 | — | 0460-statistics-1.js |
| statVal | 28023 | 4 | — | 0460-statistics-1.js |
| statPlain | 28034 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28055 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28067 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28078 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28091 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28098 | 4 | — | 0460-statistics-1.js |
| statMedian | 28108 | 1 | — | 0460-statistics-1.js |
| statSum | 28112 | 5 | — | 0460-statistics-1.js |
| statOne | 28118 | 17 | — | 0460-statistics-1.js |
| allSame | 28138 | 1 | — | 0460-statistics-1.js |
| statLine | 28141 | 17 | — | 0460-statistics-1.js |
| statR2 | 28160 | 10 | — | 0460-statistics-1.js |
| statModels | 28171 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28290 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28300 | 14 | — | 0460-statistics-1.js |
| slipKey | 28342 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28344 | 155 | — | 0460-statistics-1.js |
| importDecode | 28514 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28531 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28552 | 7 | — | 0460-statistics-1.js |
| importParse | 28560 | 33 | — | 0460-statistics-1.js |
| importFailText | 28593 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28604 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28619 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28694 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28718 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28724 | 2 | — | 0460-statistics-1.js |
| noteWord | 28727 | 1 | — | 0460-statistics-1.js |
| noteUses | 28729 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28738 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29389 | 9 | — | 0460-statistics-1.js |
| DISTS | 29399 | 7 | — | 0460-statistics-1.js |
| distCheck | 29408 | 7 | — | 0460-statistics-1.js |
| distPdf | 29416 | 14 | — | 0460-statistics-1.js |
| distMoments | 29448 | 7 | — | 0470-statistics-2.js |
| distRange | 29455 | 8 | — | 0470-statistics-2.js |
| distExpr | 29469 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29486 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29529 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29557 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29573 | 8 | — | 0470-statistics-2.js |
| tickNum | 29581 | 1 | — | 0470-statistics-2.js |
| binStep | 29585 | 10 | — | 0470-statistics-2.js |
| statPoly | 29596 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29617 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29619 | 1 | — | 0470-statistics-2.js |
| statsNow | 29625 | 1 | — | 0470-statistics-2.js |
| statsWith | 29629 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29640 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29663 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29677 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30411 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30774 | 1 | — | 0480-tools-1.js |
| toolMatches | 30775 | 6 | — | 0480-tools-1.js |
| toolTexts | 30786 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30799 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30808 | 4 | — | 0480-tools-1.js |
| toolMoment | 30817 | 1 | — | 0480-tools-1.js |
| toolCopy | 30818 | 1 | — | 0480-tools-1.js |
| toolKeep | 30819 | 1 | — | 0480-tools-1.js |
| toolMemo | 30821 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30822 | 1 | — | 0480-tools-1.js |
| itApi | 30823 | 8 | — | 0480-tools-1.js |
| loadCAD | 30832 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30838 | 4 | — | 0480-tools-1.js |
| cadApi | 30842 | 12 | — | 0480-tools-1.js |
| openCAD | 30854 | 4 | — | 0480-tools-1.js |
| pickCad | 30860 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30885 | 8 | — | 0480-tools-1.js |
| cadArrived | 30893 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30920 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30923 | 4 | — | 0480-tools-1.js |
| arApi | 30929 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30936 | 3 | — | 0480-tools-1.js |
| loadTech | 30942 | 4 | — | 0480-tools-1.js |
| jsonOf | 30946 | 1 | — | 0480-tools-1.js |
| techApi | 30947 | 23 | — | 0480-tools-1.js |
| openTech | 30970 | 3 | — | 0480-tools-1.js |
| addToolLine | 30975 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30988 | 1 | — | 0480-tools-1.js |
| itKindOf | 30993 | 15 | — | 0480-tools-1.js |
| itWork | 31008 | 4 | — | 0480-tools-1.js |
| itPreview | 31013 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31022 | 6 | — | 0480-tools-1.js |
| updateItBand | 31031 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31047 | 3 | — | 0480-tools-1.js |
| useTool | 31050 | 11 | — | 0480-tools-1.js |
| toolRow | 31061 | 5 | — | 0480-tools-1.js |
| openTools | 31066 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31109 | 2 | — | 0480-tools-1.js |
| PV | 31112 | 23 | — | 0480-tools-1.js |
| PHYS | 31137 | 144 | — | 0480-tools-1.js |
| sigDigits | 31282 | 8 | — | 0480-tools-1.js |
| sigRound | 31292 | 13 | — | 0480-tools-1.js |
| unitShow | 31306 | 1 | — | 0480-tools-1.js |
| supNum | 31307 | 1 | — | 0480-tools-1.js |
| unitDim | 31310 | 8 | — | 0480-tools-1.js |
| physValue | 31320 | 11 | — | 0480-tools-1.js |
| physParse | 31332 | 6 | — | 0480-tools-1.js |
| physSolve | 31339 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31379 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31576 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31577 | 1 | — | 0480-tools-1.js |
| prRng | 31580 | 5 | — | 0480-tools-1.js |
| prGcd | 31585 | 1 | — | 0480-tools-1.js |
| prQ | 31586 | 1 | — | 0480-tools-1.js |
| prQtext | 31587 | 1 | — | 0480-tools-1.js |
| prPoly | 31590 | 9 | — | 0480-tools-1.js |
| prMake | 31600 | 75 | — | 0480-tools-1.js |
| prSteps | 31676 | 1 | — | 0480-tools-1.js |
| prAsk | 31677 | 6 | — | 0480-tools-1.js |
| prAnswer | 31684 | 8 | — | 0480-tools-1.js |
| prParts | 31693 | 7 | — | 0480-tools-1.js |
| prJudge | 31701 | 23 | — | 0480-tools-1.js |
| prHint | 31725 | 11 | — | 0480-tools-1.js |
| prRedo | 31736 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31737 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31738 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31742 | 2 | — | 0480-tools-1.js |
| prIsIT | 31744 | 1 | — | 0480-tools-1.js |
| prSub | 31745 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31746 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31747 | 76 | — | 0480-tools-1.js |
| prAskIT | 31823 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31849 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31861 | 18 | — | 0480-tools-1.js |
| prHintIT | 31880 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31908 | 32 | — | 0480-tools-1.js |
| itGoName | 32056 | 6 | — | 0490-tools-2.js |
| itGo | 32062 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32067 | 23 | — | 0490-tools-2.js |
| openITIndex | 32090 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32104 | 13 | — | 0490-tools-2.js |
| prPrint | 32117 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32127 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32237 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32321 | 1 | — | 0490-tools-2.js |
| cardOf | 32330 | 1 | — | 0490-tools-2.js |
| levelName | 32331 | 1 | — | 0490-tools-2.js |
| openLearn | 32332 | 30 | — | 0490-tools-2.js |
| cardGraph | 32363 | 34 | — | 0490-tools-2.js |
| cardExample | 32400 | 18 | — | 0490-tools-2.js |
| cardSection | 32418 | 1 | — | 0490-tools-2.js |
| symLearned | 32435 | 1 | — | 0490-tools-2.js |
| symDictInto | 32436 | 26 | — | 0490-tools-2.js |
| symExample | 32464 | 5 | — | 0490-tools-2.js |
| symSlider | 32470 | 25 | — | 0490-tools-2.js |
| openSymCard | 32496 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32523 | 33 | — | 0490-tools-2.js |
| openCard | 32557 | 34 | — | 0490-tools-2.js |
| autoArgs | 32592 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32602 | 27 | — | 0490-tools-2.js |
| keyWhere | 32633 | 8 | — | 0490-tools-2.js |
| howShown | 32641 | 1 | — | 0490-tools-2.js |
| howGo | 32642 | 1 | — | 0490-tools-2.js |
| howRow | 32643 | 9 | — | 0490-tools-2.js |
| cardForLine | 32653 | 24 | — | 0490-tools-2.js |
| cardKeys | 32678 | 1 | — | 0490-tools-2.js |
| cardHow | 32683 | 7 | — | 0490-tools-2.js |
| lsE | 32691 | 1 | — | 0490-tools-2.js |
| lsS | 32692 | 1 | — | 0490-tools-2.js |
| lessonFill | 32703 | 10 | — | 0490-tools-2.js |
| prHow | 32714 | 1 | — | 0490-tools-2.js |
| unitSheet | 32717 | 10 | — | 0490-tools-2.js |
| newestLine | 32730 | 1 | — | 0490-tools-2.js |
| openToolId | 32731 | 1 | — | 0490-tools-2.js |
| open3dTry | 32732 | 7 | — | 0490-tools-2.js |
| needLine | 32739 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32740 | 36 | — | 0490-tools-2.js |
| openAppCard | 32776 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32795 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32800 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32808 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32820 | 8 | — | 0500-lists.js |
| openLists | 32828 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32838 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32897 | 2 | — | 0510-result-actions.js |
| copyActs | 32899 | 1 | — | 0510-result-actions.js |
| valueSheet | 32900 | 6 | — | 0510-result-actions.js |
| resultSheet | 32908 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32922 | 7 | — | 0510-result-actions.js |
| keepResult | 32934 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33101 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33303 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33336 | 10 | — | 0520-settings.js |
| fitBar | 33350 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33361 | 10 | — | 0520-settings.js |
| precisionSheet | 33372 | 14 | — | 0520-settings.js |
| cycle | 33386 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33412 | 5 | — | 0530-about.js |
| shareApp | 33418 | 6 | — | 0530-about.js |
| sendFeedback | 33426 | 9 | — | 0530-about.js |
| openAbout | 33435 | 51 | — | 0530-about.js |
| loadLicenses | 33487 | 10 | — | 0530-about.js |
| openLicenses | 33497 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33527 | 1 | — | 0540-pro.js |
| proPrompt | 33533 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33570 | 5 | — | 0540-pro.js |
| openTerms | 33578 | 1 | — | 0540-pro.js |
| cautionLine | 33584 | 4 | — | 0540-pro.js |
| joinSentences | 33589 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33594 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33606 | 1 | — | 0540-pro.js |
| PRO_LINE | 33608 | 24 | — | 0540-pro.js |
| PRO_INFO | 33633 | 32 | — | 0540-pro.js |
| proFeatures | 33669 | 7 | — | 0540-pro.js |
| proIco | 33699 | 6 | — | 0540-pro.js |
| freeFeatures | 33706 | 6 | — | 0540-pro.js |
| openPro | 33712 | 7 | — | 0540-pro.js |
| proStrip | 33723 | 18 | — | 0540-pro.js |
| fillPro | 33741 | 78 | — | 0540-pro.js |
| buyPro | 33819 | 4 | — | 0540-pro.js |
| restorePro | 33823 | 5 | — | 0540-pro.js |
| proChanged | 33829 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33845 | 30 | — | 0550-export.js |
| plainNumber | 33880 | 10 | — | 0550-export.js |
| clearHistImport | 33898 | 4 | histImport | 0550-export.js |
| importHistory | 33902 | 6 | histImport | 0550-export.js |
| csvContext | 33923 | 6 | — | 0550-export.js |
| readContext | 33929 | 13 | — | 0550-export.js |
| mapSnapshot | 33942 | 1 | — | 0550-export.js |
| fitFormOk | 33947 | 1 | — | 0550-export.js |
| histArith | 33953 | 28 | — | 0550-export.js |
| histValueOk | 33981 | 1 | — | 0550-export.js |
| histDec | 33989 | 1 | — | 0550-export.js |
| histKindCell | 33997 | 1 | — | 0550-export.js |
| histValueCell | 34004 | 1 | — | 0550-export.js |
| histSolFits | 34007 | 9 | — | 0550-export.js |
| histValueFits | 34019 | 21 | — | 0550-export.js |
| histToolFromFile | 34044 | 15 | — | 0550-export.js |
| histKeyExpr | 34060 | 1 | — | 0550-export.js |
| histFromComma | 34062 | 7 | — | 0550-export.js |
| histFromFile | 34073 | 6 | — | 0550-export.js |
| histExprFromFile | 34082 | 4 | — | 0550-export.js |
| histMinute | 34088 | 1 | — | 0550-export.js |
| histFileSame | 34101 | 24 | — | 0550-export.js |
| histAnswerKey | 34128 | 6 | — | 0550-export.js |
| histSameLine | 34134 | 13 | — | 0550-export.js |
| histMergeOk | 34150 | 1 | — | 0550-export.js |
| renumberRead | 34155 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34170 | 6 | — | 0550-export.js |
| parseHistoryFile | 34177 | 91 | — | 0550-export.js |
| histLoss | 34281 | 1 | — | 0550-export.js |
| histCsvKey | 34282 | 1 | — | 0550-export.js |
| readHistoryFile | 34291 | 85 | histPinned | 0550-export.js |
| historyFileText | 34380 | 1 | — | 0550-export.js |
| exportHistory | 34383 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34414 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34419 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34427 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34437 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34443 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34452 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34470 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34500 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34523 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34530 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34565 | 7 | — | 0570-back-pause.js |
| resetKeys | 34576 | 20 | — | 0570-back-pause.js |
| resetSheet | 34596 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34621 | 12 | — | 0570-back-pause.js |
| undoReady | 34635 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34639 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34641 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34644 | 7 | — | 0570-back-pause.js |
| resetAll | 34651 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34681 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34687 | 10 | — | 0570-back-pause.js |
| resetUndo | 34697 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34757 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34766 | 9 | — | 0570-back-pause.js |
| plainObj | 34775 | 1 | — | 0570-back-pause.js |
| nameOk | 34777 | 1 | — | 0570-back-pause.js |
| textOk | 34778 | 1 | — | 0570-back-pause.js |
| defVarOk | 34779 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34780 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34783 | 2 | — | 0570-back-pause.js |
| backupValue | 34786 | 51 | — | 0570-back-pause.js |
| backupCheck | 34840 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34889 | 4 | — | 0570-back-pause.js |
| utf8Size | 34914 | 10 | — | 0570-back-pause.js |
| megabytes | 34924 | 1 | — | 0570-back-pause.js |
| groupedInt | 34925 | 1 | — | 0570-back-pause.js |
| backupOver | 34927 | 35 | — | 0570-back-pause.js |
| backupData | 34963 | 23 | — | 0570-back-pause.js |
| backupExport | 34986 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35023 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35037 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35055 | 13 | — | 0570-back-pause.js |
| backupArrived | 35069 | 7 | — | 0570-back-pause.js |
| backupSheet | 35077 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35107 | 12 | — | 0570-back-pause.js |
| backupApply | 35119 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35167 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35168 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35201 | 3 | — | 0580-boot.js |
| activeSkin | 35204 | 1 | — | 0580-boot.js |
| skinFace | 35206 | 6 | — | 0580-boot.js |
| openSettingAt | 35213 | 8 | — | 0580-boot.js |
| openThemes | 35222 | 5 | — | 0580-boot.js |
| closeSkinTip | 35232 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35233 | 21 | skinTip | 0580-boot.js |
| tellBars | 35257 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35267 | 7 | — | 0580-boot.js |
| addKeyHint | 35275 | 4 | — | 0580-boot.js |
| syncKeyHints | 35279 | 6 | — | 0580-boot.js |
| fitKeyHints | 35287 | 13 | — | 0580-boot.js |
| applyTheme | 35301 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35332 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35356 | 20 | — | 0580-boot.js |
| chooseLanguage | 35379 | 5 | — | 0580-boot.js |
| langAutoLabel | 35385 | 5 | — | 0580-boot.js |
| langAutoNote | 35390 | 1 | — | 0580-boot.js |
| setLanguage | 35391 | 25 | — | 0580-boot.js |
| boot | 35440 | 28 | — | 0580-boot.js |
| startupMark | 35473 | 8 | — | 0580-boot.js |
| startEngine | 35481 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
