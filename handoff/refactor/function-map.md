# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,610、ページの関数の一番上の関数 1,561、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22035 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29747 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28808 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23408 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21779 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4935 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26668 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24825 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15635 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33173 | 202 | settings | 0520-settings.js |
| liquidPaint | 20865 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24045 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8527 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31451 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19859 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12878 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18198 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15858 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18955 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20657 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30481 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28414 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25130 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31209 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16421 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10737 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15382 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15138 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13514 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20331 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10885 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1401 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2391 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26898 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1299 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10260 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1408 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1897 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2132 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25302 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7684 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2356 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25430 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28687 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1405 | 45 | 2 | keepLine, releaseKept |
| histSel | 1381 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1410 | 7 | 2 | liveCell, liveCellOff |
| page | 1692 | 7 | 2 | setPage, settingsChanged |
| sugData | 11762 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35238 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1381 | 4 | 2 | closeNews, showNews |
| memory | 1383 | 4 | 2 | memAdd, memOp |
| fromBand | 1411 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4912 | 3 | 2 | commit, commitWork |
| stopping | 4912 | 3 | 2 | commit, commitWork |
| skinTip | 35303 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1381 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1410 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1481 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 647 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1381 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1409 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4912 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11224 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11762 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11762 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33967 | 1 | 2 | clearHistImport, importHistory |
| S | 615 | 79 | 1 | openSettings |
| NF | 686 | 46 | 1 | applyNumFmt |
| commaMode | 686 | 36 | 1 | applyNumFmt |
| engineReady | 2959 | 11 | 1 | startEngine |
| ansNos | 1316 | 8 | 1 | setAnsNos |
| PRO | 892 | 6 | 1 | proChanged |
| keysFolded | 1941 | 6 | 1 | foldKeys |
| dualKeys | 1897 | 5 | 1 | applyDualKeys |
| histTouching | 1424 | 4 | 1 | histTouchEnd |
| rpnKeys | 1850 | 4 | 1 | buildKeypad |
| digitsSeen | 26113 | 4 | 1 | digitsMark |
| histReveal | 1414 | 3 | 1 | revealHistLine |
| pinch | 1541 | 3 | 1 | bindPinch |
| olderJob | 7684 | 3 | 1 | renderHistory |
| engineName | 33474 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1409 | 2 | 1 | showPreview |
| progEl | 2069 | 2 | 1 | progBand |
| previewTimer | 2959 | 2 | 1 | exprChanged |
| busyTimer | 4912 | 2 | 1 | commitWork |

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
| saveSettings | 648 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 668 | 4 | — | 0050-number-format.js |
| localeFormat | 675 | 11 | — | 0050-number-format.js |
| groupLike | 693 | 14 | — | 0050-number-format.js |
| applyNumFmt | 708 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 727 | 13 | — | 0050-number-format.js |
| isDigit | 740 | 1 | — | 0050-number-format.js |
| ungroupDots | 746 | 4 | — | 0050-number-format.js |
| toInternal | 750 | 10 | — | 0050-number-format.js |
| toDisplay | 761 | 8 | — | 0050-number-format.js |
| mathSource | 772 | 13 | — | 0050-number-format.js |
| commaMath | 786 | 17 | — | 0050-number-format.js |
| decSign | 804 | 1 | — | 0050-number-format.js |
| digitSpaces | 816 | 20 | — | 0050-number-format.js |
| groupedRun | 839 | 11 | — | 0050-number-format.js |
| formatProblem | 851 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 893 | 8 | — | 0060-pro.js |
| proOffered | 901 | 1 | — | 0060-pro.js |
| hasPro | 902 | 1 | — | 0060-pro.js |
| proGate | 973 | 6 | — | 0060-pro.js |
| maxPrecision | 979 | 1 | — | 0060-pro.js |
| try3dLeft | 989 | 4 | — | 0060-pro.js |
| can3d | 993 | 1 | — | 0060-pro.js |
| may3d | 995 | 1 | — | 0060-pro.js |
| open3dOk | 997 | 6 | — | 0060-pro.js |
| startTry3d | 1003 | 6 | — | 0060-pro.js |
| endTry3d | 1010 | 7 | — | 0060-pro.js |
| showTry3d | 1017 | 1 | — | 0060-pro.js |
| trycadLeft | 1022 | 1 | — | 0060-pro.js |
| trycadMark | 1026 | 1 | — | 0060-pro.js |
| trycadWasOn | 1027 | 1 | — | 0060-pro.js |
| cadOk | 1028 | 12 | — | 0060-pro.js |
| endTrycad | 1040 | 6 | — | 0060-pro.js |
| left3d | 1048 | 6 | — | 0060-pro.js |
| reviewApi | 1078 | 4 | — | 0060-pro.js |
| reviewRec | 1082 | 1 | — | 0060-pro.js |
| installTime | 1090 | 6 | — | 0060-pro.js |
| reviewWhy | 1097 | 17 | — | 0060-pro.js |
| reviewMoment | 1115 | 6 | — | 0060-pro.js |
| askReview | 1121 | 6 | — | 0060-pro.js |
| reviewNote | 1127 | 1 | — | 0060-pro.js |
| noteUse | 1133 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1138 | 8 | — | 0060-pro.js |
| reviewDone | 1147 | 7 | — | 0060-pro.js |
| decimalsOnly | 1161 | 1 | — | 0060-pro.js |
| optsFor | 1162 | 4 | — | 0060-pro.js |
| addNotes | 1169 | 4 | — | 0060-pro.js |
| exactBeside | 1176 | 4 | — | 0060-pro.js |
| plainerForms | 1180 | 16 | — | 0060-pro.js |
| engineOpts | 1196 | 7 | — | 0060-pro.js |
| timeLimit | 1206 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1224 | 14 | — | 0070-history.js |
| histLineCheck | 1264 | 16 | — | 0070-history.js |
| validAnsNo | 1280 | 1 | — | 0070-history.js |
| histNoOf | 1298 | 1 | — | 0070-history.js |
| numberLines | 1301 | 6 | histNo | 0070-history.js |
| ansSkip | 1315 | 1 | — | 0070-history.js |
| setAnsNos | 1324 | 4 | ansNos | 0070-history.js |
| ansOf | 1330 | 13 | — | 0070-history.js |
| ansFollowHistory | 1345 | 12 | — | 0070-history.js |
| ansNowIndex | 1358 | 6 | — | 0070-history.js |
| saveHistoryNow | 1371 | 1 | — | 0070-history.js |
| trimHistory | 1374 | 6 | — | 0070-history.js |
| clip | 1386 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1435 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1441 | 1 | — | 0080-elements-1.js |
| histUser | 1442 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1443 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1469 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1484 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1495 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1517 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1523 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1542 | 1 | — | 0080-elements-1.js |
| pinchApply | 1545 | 9 | — | 0080-elements-1.js |
| freezeLong | 1558 | 9 | — | 0080-elements-1.js |
| thawLong | 1567 | 1 | — | 0080-elements-1.js |
| bindPinch | 1568 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1678 | 1 | — | 0080-elements-1.js |
| makeKey | 1717 | 44 | — | 0080-elements-1.js |
| bindPress | 1764 | 26 | — | 0080-elements-1.js |
| openVarPop | 1793 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1807 | 1 | — | 0080-elements-1.js |
| symPage | 1811 | 22 | — | 0080-elements-1.js |
| symFields | 1834 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1851 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1899 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1922 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1923 | 12 | — | 0080-elements-1.js |
| foldKeys | 1942 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1958 | 35 | — | 0080-elements-1.js |
| setPage | 1993 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2006 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2019 | 9 | — | 0080-elements-1.js |
| progOn | 2039 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2040 | 4 | — | 0080-elements-1.js |
| progType | 2045 | 7 | — | 0080-elements-1.js |
| progInt | 2053 | 5 | — | 0080-elements-1.js |
| progParts | 2058 | 11 | — | 0080-elements-1.js |
| progBand | 2070 | 10 | progEl | 0080-elements-1.js |
| progSave | 2080 | 1 | — | 0080-elements-1.js |
| rpnClean | 2096 | 9 | — | 0080-elements-1.js |
| rpnItem | 2106 | 8 | — | 0080-elements-1.js |
| rpnLine | 2115 | 1 | — | 0080-elements-1.js |
| rpnFill | 2117 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2124 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2131 | 1 | — | 0080-elements-1.js |
| rpnSave | 2133 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2134 | 1 | — | 0080-elements-1.js |
| rpnKey | 2138 | 7 | — | 0080-elements-1.js |
| rpnArg | 2148 | 14 | — | 0080-elements-1.js |
| rpnWork | 2165 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2175 | 1 | — | 0080-elements-1.js |
| rpnTake | 2176 | 15 | — | 0080-elements-1.js |
| rpnOp | 2191 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2216 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2227 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2238 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2244 | 7 | — | 0080-elements-1.js |
| rpnShown | 2255 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2268 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2299 | 6 | — | 0080-elements-1.js |
| progRefresh | 2306 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2311 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2357 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2362 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2380 | 8 | — | 0080-elements-1.js |
| tgt | 2392 | 1 | — | 0080-elements-1.js |
| targetChanged | 2393 | 1 | — | 0080-elements-1.js |
| boxSelected | 2395 | 1 | — | 0080-elements-1.js |
| insert | 2396 | 32 | — | 0080-elements-1.js |
| naturalKey | 2433 | 17 | — | 0080-elements-1.js |
| naturalMove | 2452 | 11 | — | 0080-elements-1.js |
| mlOn | 2470 | 1 | — | 0080-elements-1.js |
| mlLoad | 2471 | 10 | — | 0080-elements-1.js |
| mlSetup | 2482 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2511 | 1 | — | 0080-elements-1.js |
| mlFromField | 2514 | 12 | — | 0080-elements-1.js |
| mlChanged | 2527 | 12 | — | 0080-elements-1.js |
| mlTidy | 2542 | 5 | — | 0080-elements-1.js |
| mlWords | 2548 | 5 | — | 0080-elements-1.js |
| mlTeX | 2558 | 15 | — | 0080-elements-1.js |
| mlInsert | 2574 | 11 | — | 0080-elements-1.js |
| mlAction | 2586 | 9 | — | 0080-elements-1.js |
| action | 2595 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2685 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2803 | 14 | — | 0080-elements-1.js |
| autosize | 2817 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2839 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2846 | 15 | — | 0080-elements-1.js |
| revealX | 2861 | 15 | — | 0080-elements-1.js |
| focusExpr | 2876 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2894 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2926 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2942 | 7 | — | 0090-elements-2.js |
| normalizeField | 2949 | 7 | — | 0090-elements-2.js |
| noteField | 2966 | 9 | — | 0090-elements-2.js |
| stepField | 2975 | 13 | — | 0090-elements-2.js |
| syncTyping | 2990 | 1 | — | 0090-elements-2.js |
| exprChanged | 2991 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3012 | 1 | — | 0090-elements-2.js |
| updateMathView | 3016 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3046 | 8 | — | 0090-elements-2.js |
| mathMarks | 3057 | 9 | — | 0090-elements-2.js |
| naturalSource | 3069 | 8 | — | 0090-elements-2.js |
| revealAt | 3077 | 10 | — | 0090-elements-2.js |
| revealIn | 3088 | 5 | — | 0090-elements-2.js |
| inputNotes | 3122 | 80 | — | 0090-elements-2.js |
| withNotes | 3203 | 10 | — | 0090-elements-2.js |
| previewFor | 3215 | 25 | — | 0090-elements-2.js |
| runPreview | 3240 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3277 | 16 | — | 0090-elements-2.js |
| shownText | 3294 | 6 | — | 0090-elements-2.js |
| displayResult | 3300 | 6 | — | 0090-elements-2.js |
| copyResultText | 3308 | 5 | — | 0090-elements-2.js |
| latexOf | 3316 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3350 | 20 | — | 0090-elements-2.js |
| ungroupText | 3372 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3378 | 4 | — | 0090-elements-2.js |
| resultText | 3382 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3393 | 40 | — | 0090-elements-2.js |
| supText | 3446 | 1 | — | 0090-elements-2.js |
| topApprox | 3448 | 13 | — | 0090-elements-2.js |
| resultLines | 3462 | 7 | — | 0090-elements-2.js |
| hasUnits | 3470 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3475 | 7 | — | 0090-elements-2.js |
| numberNodes | 3485 | 41 | — | 0090-elements-2.js |
| plainInto | 3527 | 13 | — | 0090-elements-2.js |
| groupText | 3546 | 14 | — | 0090-elements-2.js |
| mathWords | 3564 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3628 | 8 | — | 0090-elements-2.js |
| mjLoad | 3642 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3662 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3699 | 7 | — | 0090-elements-2.js |
| showResult | 3706 | 20 | — | 0090-elements-2.js |
| fitLines | 3728 | 27 | — | 0090-elements-2.js |
| mathResult | 3761 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3901 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3902 | 6 | — | 0090-elements-2.js |
| endsOpen | 3909 | 1 | — | 0090-elements-2.js |
| localMessage | 3910 | 13 | — | 0090-elements-2.js |
| sayable | 3931 | 1 | — | 0090-elements-2.js |
| POLE | 3932 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3933 | 1 | — | 0090-elements-2.js |
| typedCall | 3935 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3946 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3959 | 1 | — | 0100-giac-1.js |
| casKind | 3960 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3979 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3991 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4001 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4011 | 10 | — | 0100-giac-1.js |
| casHint | 4023 | 13 | — | 0100-giac-1.js |
| casLoad | 4039 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4043 | 9 | — | 0100-giac-1.js |
| casFailText | 4054 | 1 | — | 0100-giac-1.js |
| casPlain | 4061 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4062 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4067 | 6 | — | 0100-giac-1.js |
| casSame | 4074 | 5 | — | 0100-giac-1.js |
| casNum | 4095 | 6 | — | 0100-giac-1.js |
| casClose | 4103 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4108 | 1 | — | 0100-giac-1.js |
| listOf | 4109 | 1 | — | 0100-giac-1.js |
| casCheck | 4110 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4218 | 5 | — | 0100-giac-1.js |
| casDefinite | 4228 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4280 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4312 | 23 | — | 0100-giac-1.js |
| topSplit | 4336 | 9 | — | 0100-giac-1.js |
| casAngled | 4351 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4357 | 12 | — | 0100-giac-1.js |
| casTry | 4369 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4504 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4523 | 65 | — | 0100-giac-1.js |
| topArgs | 4589 | 10 | — | 0100-giac-1.js |
| engineForm | 4603 | 77 | — | 0100-giac-1.js |
| exactAgain | 4691 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4702 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4739 | 15 | — | 0100-giac-1.js |
| quantityName | 4754 | 1 | — | 0100-giac-1.js |
| dimText | 4756 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4768 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4773 | 25 | — | 0100-giac-1.js |
| showPreview | 4806 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4818 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4819 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4820 | 36 | — | 0100-giac-1.js |
| inchHint | 4859 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4870 | 1 | — | 0100-giac-1.js |
| symbolNote | 4873 | 20 | — | 0100-giac-1.js |
| inchNote | 4893 | 11 | — | 0100-giac-1.js |
| cutMessage | 4905 | 6 | — | 0100-giac-1.js |
| commit | 4923 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4935 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5200 | 1 | — | 0100-giac-1.js |
| keptStale | 5201 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5203 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5207 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5214 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5258 | 19 | — | 0100-giac-1.js |
| releaseKept | 5279 | 31 | kept | 0100-giac-1.js |
| keptCut | 5315 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5363 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5386 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5396 | 16 | — | 0100-giac-1.js |
| definitionMade | 5412 | 27 | — | 0100-giac-1.js |
| setInput | 5439 | 8 | — | 0100-giac-1.js |
| ansResolved | 5453 | 13 | — | 0110-giac-2.js |
| ansAgain | 5471 | 22 | ansLater | 0110-giac-2.js |
| announce | 5516 | 7 | — | 0110-giac-2.js |
| formBoxes | 5549 | 1 | — | 0110-giac-2.js |
| cfRow | 5551 | 1 | — | 0110-giac-2.js |
| cfCol | 5552 | 1 | — | 0110-giac-2.js |
| cfOp | 5553 | 1 | — | 0110-giac-2.js |
| cfBig | 5554 | 1 | — | 0110-giac-2.js |
| cfT | 5555 | 1 | — | 0110-giac-2.js |
| cfLbl | 5556 | 1 | — | 0110-giac-2.js |
| textWidth | 5656 | 1 | — | 0110-giac-2.js |
| cfTeX | 5658 | 1 | — | 0110-giac-2.js |
| renderTeX | 5659 | 4 | — | 0110-giac-2.js |
| scanBox | 5667 | 11 | — | 0110-giac-2.js |
| boxText | 5679 | 5 | — | 0110-giac-2.js |
| isName | 5684 | 1 | — | 0110-giac-2.js |
| asUnknown | 5687 | 5 | — | 0110-giac-2.js |
| formUnknown | 5695 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5697 | 9 | — | 0110-giac-2.js |
| formVar | 5707 | 5 | — | 0110-giac-2.js |
| formValue | 5712 | 10 | — | 0110-giac-2.js |
| eqNames | 5723 | 4 | — | 0110-giac-2.js |
| countEq | 5727 | 1 | — | 0110-giac-2.js |
| formProblems | 5729 | 36 | — | 0110-giac-2.js |
| formMissing | 5766 | 9 | — | 0110-giac-2.js |
| openForm | 5776 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5897 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5959 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5983 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6033 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6037 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6072 | 7 | — | 0110-giac-2.js |
| showCellPos | 6079 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6084 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6112 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6122 | 1 | — | 0110-giac-2.js |
| buildEquations | 6123 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6157 | 2 | — | 0110-giac-2.js |
| removeEquation | 6159 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6170 | 6 | — | 0110-giac-2.js |
| eqSide | 6177 | 5 | — | 0110-giac-2.js |
| solveExpr | 6182 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6196 | 4 | — | 0110-giac-2.js |
| closeForm | 6200 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6212 | 4 | — | 0110-giac-2.js |
| focusBox | 6219 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6228 | 11 | — | 0110-giac-2.js |
| formEnter | 6242 | 17 | — | 0110-giac-2.js |
| formChanged | 6259 | 63 | — | 0110-giac-2.js |
| revealResult | 6326 | 14 | — | 0110-giac-2.js |
| formInsert | 6341 | 17 | — | 0110-giac-2.js |
| formCalculate | 6358 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6383 | 8 | — | 0110-giac-2.js |
| formRestore | 6391 | 8 | — | 0110-giac-2.js |
| formRemember | 6400 | 19 | — | 0110-giac-2.js |
| keepDraft | 6422 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6427 | 5 | — | 0110-giac-2.js |
| formStep | 6433 | 14 | — | 0110-giac-2.js |
| formClear | 6447 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6458 | 23 | — | 0110-giac-2.js |
| matrixCells | 6482 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6492 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6505 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6522 | 11 | — | 0110-giac-2.js |
| pasteValue | 6535 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6543 | 10 | — | 0110-giac-2.js |
| pastedValues | 6554 | 12 | — | 0110-giac-2.js |
| pasteText | 6568 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6574 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6641 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6650 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6679 | 27 | — | 0110-giac-2.js |
| parseBlock | 6706 | 17 | — | 0110-giac-2.js |
| formPaste | 6723 | 42 | — | 0110-giac-2.js |
| splitTop | 6767 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6778 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6821 | 8 | — | 0110-giac-2.js |
| hasX | 6835 | 1 | — | 0110-giac-2.js |
| hasVar | 6836 | 1 | — | 0110-giac-2.js |
| r6 | 6837 | 1 | — | 0110-giac-2.js |
| eqVars | 6838 | 4 | — | 0110-giac-2.js |
| formGraphable | 6842 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6862 | 11 | — | 0110-giac-2.js |
| around | 6873 | 1 | — | 0110-giac-2.js |
| pairText | 6874 | 1 | — | 0110-giac-2.js |
| formGraph | 6875 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6959 | 11 | — | 0120-giac-3.js |
| plotSystem | 6971 | 15 | — | 0120-giac-3.js |
| matrixRows | 6997 | 15 | — | 0120-giac-3.js |
| graphRoute | 7012 | 32 | — | 0120-giac-3.js |
| graphOf | 7044 | 23 | — | 0120-giac-3.js |
| graphLabel | 7068 | 2 | — | 0120-giac-3.js |
| plottable | 7075 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7084 | 1 | — | 0120-giac-3.js |
| beforeClose | 7086 | 4 | — | 0120-giac-3.js |
| selectBox | 7092 | 17 | — | 0120-giac-3.js |
| firstPart | 7111 | 5 | — | 0120-giac-3.js |
| referenceParts | 7127 | 5 | — | 0120-giac-3.js |
| referenceText | 7132 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7133 | 1 | — | 0120-giac-3.js |
| lineRefs | 7134 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7135 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7157 | 18 | — | 0120-giac-3.js |
| insertText | 7178 | 7 | — | 0120-giac-3.js |
| wrapValue | 7185 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7199 | 7 | — | 0120-giac-3.js |
| roundHowText | 7207 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7213 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7238 | 4 | — | 0120-giac-3.js |
| halfUlp | 7243 | 5 | — | 0120-giac-3.js |
| keptValue | 7255 | 7 | — | 0120-giac-3.js |
| applyUnc | 7264 | 10 | — | 0120-giac-3.js |
| settlePM | 7278 | 1 | — | 0120-giac-3.js |
| settleUnc | 7283 | 21 | — | 0120-giac-3.js |
| pmRight | 7322 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7323 | 1 | — | 0120-giac-3.js |
| lossKind | 7324 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7339 | 1 | — | 0120-giac-3.js |
| lossFound | 7342 | 17 | — | 0120-giac-3.js |
| settleLoss | 7361 | 31 | — | 0120-giac-3.js |
| lossPreview | 7394 | 6 | — | 0120-giac-3.js |
| decParts | 7402 | 6 | — | 0120-giac-3.js |
| sigDigits | 7409 | 1 | — | 0120-giac-3.js |
| roundSig | 7411 | 12 | — | 0120-giac-3.js |
| decAgree | 7424 | 7 | — | 0120-giac-3.js |
| curPrecision | 7432 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7436 | 1 | — | 0120-giac-3.js |
| ansBack | 7452 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7471 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7474 | 1 | — | 0120-giac-3.js |
| bigTried | 7475 | 1 | — | 0120-giac-3.js |
| hpGet | 7476 | 1 | — | 0120-giac-3.js |
| selUnc | 7480 | 5 | — | 0120-giac-3.js |
| lineUsable | 7486 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7488 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7492 | 5 | — | 0120-giac-3.js |
| refApprox | 7498 | 10 | — | 0120-giac-3.js |
| refineRefs | 7512 | 30 | — | 0120-giac-3.js |
| lineAgain | 7547 | 1 | — | 0120-giac-3.js |
| bigExact | 7548 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7590 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7602 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7608 | 4 | — | 0120-giac-3.js |
| insertResult | 7613 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7651 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7660 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7662 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7668 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7669 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7677 | 1 | — | 0120-giac-3.js |
| renderHistory | 7685 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7724 | 4 | — | 0120-giac-3.js |
| drawOlder | 7728 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7743 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7747 | 12 | — | 0120-giac-3.js |
| historyItem | 7760 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7823 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7849 | 16 | — | 0120-giac-3.js |
| oneItems | 7870 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7871 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7872 | 11 | — | 0120-giac-3.js |
| oneLines | 7883 | 14 | — | 0120-giac-3.js |
| edgeFade | 7899 | 6 | — | 0120-giac-3.js |
| fadeSel | 7909 | 1 | — | 0120-giac-3.js |
| fadesIn | 7910 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7923 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7932 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7958 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8009 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8010 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8018 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8052 | 89 | — | 0120-giac-3.js |
| functionOfX | 8144 | 8 | — | 0120-giac-3.js |
| outerParens | 8153 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8172 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8231 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8241 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8251 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8264 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8268 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8280 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8291 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8294 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8314 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8320 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8321 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8328 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8355 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8375 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8485 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8527 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8716 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8781 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8813 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8833 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9945 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9957 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9980 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9983 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9987 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10004 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10005 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10017 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10028 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10090 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10129 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10244 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10286 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10293 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10294 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10307 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10308 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10309 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10315 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10341 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10349 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10415 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10457 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10466 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10475 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10484 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10494 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10508 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10524 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10529 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10541 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10542 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10543 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10544 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10545 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10549 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10552 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10563 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10564 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10579 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10593 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10594 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10596 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10631 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10647 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10665 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10666 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10677 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10690 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10724 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10737 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10877 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10886 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10903 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10912 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10933 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10939 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10960 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10966 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10976 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10991 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11023 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11028 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11067 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11086 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11130 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11197 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11205 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11225 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11230 | 14 | — | 0160-examples.js |
| runStarter | 11244 | 6 | nextOpts | 0160-examples.js |
| useExample | 11392 | 5 | — | 0160-examples.js |
| openExamples | 11397 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11431 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11466 | 7 | — | 0170-catalogs.js |
| catName | 11510 | 1 | — | 0170-catalogs.js |
| openCatalog | 11629 | 73 | — | 0170-catalogs.js |
| catalogRow | 11702 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11735 | 11 | — | 0170-catalogs.js |
| useItem | 11746 | 5 | — | 0170-catalogs.js |
| unitText | 11788 | 5 | — | 0170-catalogs.js |
| loadSugData | 11793 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11800 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11828 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11844 | 15 | — | 0170-catalogs.js |
| unitsIn | 11861 | 14 | — | 0170-catalogs.js |
| unitNote | 11875 | 1 | — | 0170-catalogs.js |
| conversionChips | 11877 | 13 | — | 0170-catalogs.js |
| nameChips | 11892 | 40 | — | 0170-catalogs.js |
| unitCategory | 11933 | 4 | — | 0170-catalogs.js |
| showSuggest | 11937 | 11 | — | 0170-catalogs.js |
| applySuggest | 11949 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11970 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12010 | 62 | — | 0170-catalogs.js |
| argContext | 12077 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12095 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12130 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12158 | 1 | — | 0180-plot.js |
| topParts | 12160 | 12 | — | 0180-plot.js |
| topEquals | 12173 | 9 | — | 0180-plot.js |
| lineItems | 12185 | 28 | — | 0180-plot.js |
| equal2dKey | 12217 | 1 | — | 0180-plot.js |
| equal2dFor | 12218 | 9 | — | 0180-plot.js |
| plotItems | 12227 | 7 | — | 0180-plot.js |
| boxKind | 12235 | 1 | — | 0180-plot.js |
| tRange | 12237 | 1 | — | 0180-plot.js |
| sampleCurve | 12239 | 27 | — | 0180-plot.js |
| marchCells | 12268 | 48 | — | 0180-plot.js |
| gridAxis | 12316 | 1 | — | 0180-plot.js |
| computeImplicit | 12318 | 45 | — | 0180-plot.js |
| implicitWindow | 12364 | 8 | — | 0180-plot.js |
| shownExpr | 12375 | 1 | — | 0180-plot.js |
| setItems | 12376 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12413 | 1 | — | 0190-sliders.js |
| sliderLetters | 12415 | 13 | — | 0190-sliders.js |
| withSliders | 12429 | 4 | — | 0190-sliders.js |
| sliderOf | 12436 | 9 | — | 0190-sliders.js |
| sliderSet | 12445 | 5 | — | 0190-sliders.js |
| sliderNum | 12451 | 5 | — | 0190-sliders.js |
| sliderValues | 12456 | 5 | — | 0190-sliders.js |
| sliderShown | 12461 | 1 | — | 0190-sliders.js |
| sliderBox | 12464 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12590 | 22 | — | 0190-sliders.js |
| sliderGif | 12614 | 39 | — | 0190-sliders.js |
| frameWithBand | 12654 | 12 | — | 0190-sliders.js |
| closedCurve | 12668 | 6 | — | 0190-sliders.js |
| selfCrossings | 12680 | 35 | — | 0190-sliders.js |
| crossesItself | 12715 | 38 | — | 0190-sliders.js |
| overlapShare | 12756 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12792 | 1 | — | 0190-sliders.js |
| curveValue | 12793 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12807 | 23 | — | 0190-sliders.js |
| computeCurves | 12830 | 9 | — | 0190-sliders.js |
| curvesBox | 12840 | 8 | — | 0190-sliders.js |
| drawCurves | 12848 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12868 | 10 | — | 0190-sliders.js |
| openPlot | 12878 | 174 | — | 0190-sliders.js |
| openPlotWith | 13060 | 30 | — | 0190-sliders.js |
| askEngine | 13096 | 4 | — | 0190-sliders.js |
| numValue | 13104 | 4 | — | 0190-sliders.js |
| exactText | 13109 | 4 | — | 0190-sliders.js |
| applyPending | 13114 | 35 | — | 0190-sliders.js |
| compute | 13149 | 84 | — | 0190-sliders.js |
| autoView | 13233 | 50 | — | 0190-sliders.js |
| ctlRoom | 13284 | 4 | — | 0190-sliders.js |
| withoutRoom | 13289 | 5 | — | 0190-sliders.js |
| gifRoom | 13295 | 5 | — | 0190-sliders.js |
| niceStep | 13300 | 6 | — | 0190-sliders.js |
| engineNum | 13307 | 3 | — | 0190-sliders.js |
| fmt | 13311 | 7 | — | 0190-sliders.js |
| gridValues | 13320 | 8 | — | 0190-sliders.js |
| viewOk | 13329 | 4 | — | 0190-sliders.js |
| draw | 13333 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13444 | 27 | — | 0190-sliders.js |
| shortValue | 13473 | 10 | — | 0190-sliders.js |
| zoom | 13483 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13514 | 134 | — | 0190-sliders.js |
| showPoint | 13648 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13674 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13720 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13721 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13726 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13742 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13746 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13747 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13762 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13788 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13795 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13810 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13851 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13855 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13856 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13858 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13867 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13878 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13889 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13900 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13924 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13937 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13958 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13965 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13972 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13991 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14009 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14011 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14024 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14051 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14053 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14058 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14071 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14079 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14081 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14100 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14123 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14129 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14136 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14155 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14181 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14193 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14206 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14213 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14214 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14216 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14217 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14223 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14240 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14267 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14334 | 56 | — | 0230-area.js |
| syncAreaBox | 14391 | 8 | — | 0230-area.js |
| setAreaOpen | 14401 | 11 | — | 0230-area.js |
| revToggled | 14414 | 11 | — | 0230-area.js |
| revFailed | 14433 | 6 | — | 0230-area.js |
| revLit | 14439 | 1 | — | 0230-area.js |
| revTo3d | 14440 | 25 | — | 0230-area.js |
| revHint | 14467 | 5 | — | 0230-area.js |
| revReady | 14474 | 7 | — | 0230-area.js |
| buildShapes | 14485 | 27 | — | 0230-area.js |
| buildShapes2d | 14512 | 1 | — | 0230-area.js |
| drawShape2d | 14515 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14526 | 19 | — | 0230-area.js |
| areaG | 14545 | 1 | — | 0230-area.js |
| areaTyped | 14549 | 1 | — | 0230-area.js |
| areaPairChanged | 14550 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14617 | 16 | — | 0230-area.js |
| findCrossings | 14635 | 32 | — | 0230-area.js |
| niceNumber | 14669 | 14 | — | 0230-area.js |
| short | 14683 | 1 | — | 0230-area.js |
| numberPart | 14685 | 4 | — | 0230-area.js |
| splitRoots | 14690 | 8 | — | 0230-area.js |
| computeArea | 14701 | 9 | — | 0230-area.js |
| areaKey | 14711 | 4 | — | 0230-area.js |
| showAreaMode | 14715 | 7 | — | 0230-area.js |
| setAreaMode | 14722 | 11 | — | 0230-area.js |
| revealArea | 14734 | 9 | — | 0230-area.js |
| computeAreaOnly | 14744 | 72 | — | 0230-area.js |
| numberPartVec | 14816 | 1 | — | 0230-area.js |
| seriesY | 14819 | 11 | — | 0230-area.js |
| drawArea | 14830 | 88 | — | 0230-area.js |
| fmtK | 14919 | 5 | — | 0230-area.js |
| revState | 14925 | 4 | — | 0230-area.js |
| revUndoable | 14929 | 12 | — | 0230-area.js |
| revRestore | 14941 | 7 | — | 0230-area.js |
| revOpen | 14949 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14968 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14969 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14971 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14974 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14983 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14986 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14998 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15032 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15039 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15047 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15067 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15077 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15081 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15136 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15138 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15276 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15303 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15382 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15524 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15556 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15569 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15585 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15586 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15588 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15600 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15613 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15620 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15624 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15635 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15841 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15858 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16024 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16042 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16045 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16069 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16089 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16096 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16121 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16134 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16200 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16313 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16348 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16361 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16390 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16412 | 1 | — | 0260-volume.js |
| shapeTo3d | 16414 | 7 | — | 0260-volume.js |
| buildVolume3d | 16421 | 141 | — | 0260-volume.js |
| volumeAuto | 16564 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16576 | 5 | — | 0260-volume.js |
| drawSphere | 16583 | 25 | — | 0260-volume.js |
| clearVolume | 16609 | 8 | — | 0260-volume.js |
| setVolumeShade | 16619 | 14 | — | 0260-volume.js |
| solidNow | 16641 | 7 | — | 0260-volume.js |
| showSolidValues | 16648 | 17 | — | 0260-volume.js |
| solidRefresh | 16666 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16671 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16678 | 30 | — | 0260-volume.js |
| volumeSetup | 16709 | 10 | — | 0260-volume.js |
| realRegion | 16729 | 9 | — | 0260-volume.js |
| findRealRegion | 16738 | 58 | — | 0260-volume.js |
| signChanges | 16797 | 9 | — | 0260-volume.js |
| polar | 16806 | 1 | — | 0260-volume.js |
| regionExpr | 16809 | 6 | — | 0260-volume.js |
| regionNumeric | 16817 | 10 | — | 0260-volume.js |
| regionDigits | 16828 | 1 | — | 0260-volume.js |
| regionExact | 16834 | 1 | — | 0260-volume.js |
| regionIntegral | 16837 | 9 | — | 0260-volume.js |
| aboutValue | 16847 | 1 | — | 0260-volume.js |
| computeVolume | 16850 | 32 | — | 0260-volume.js |
| encOffer | 16885 | 9 | — | 0260-volume.js |
| computeSurface | 16896 | 64 | — | 0260-volume.js |
| encD | 16983 | 1 | — | 0260-volume.js |
| encGrid | 16985 | 5 | — | 0260-volume.js |
| encParts | 16991 | 22 | — | 0260-volume.js |
| encEdge | 17015 | 14 | — | 0260-volume.js |
| nearSimples | 17030 | 12 | — | 0260-volume.js |
| nearSimple | 17042 | 1 | — | 0260-volume.js |
| shiftSq | 17044 | 1 | — | 0260-volume.js |
| encValues | 17046 | 1 | — | 0260-volume.js |
| encRound | 17048 | 39 | — | 0260-volume.js |
| encRect | 17089 | 33 | — | 0260-volume.js |
| encSum | 17124 | 28 | — | 0260-volume.js |
| encNumeric | 17154 | 6 | — | 0260-volume.js |
| encText | 17161 | 12 | — | 0260-volume.js |
| encExpr | 17175 | 13 | — | 0260-volume.js |
| encIntegral | 17190 | 20 | — | 0260-volume.js |
| encRegion | 17213 | 34 | — | 0260-volume.js |
| computeEnclosed | 17248 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17337 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17338 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17352 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17369 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17371 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17470 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17542 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17559 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17559 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17561 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17568 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17583 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17591 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17597 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17631 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17641 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17652 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17736 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17742 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17760 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17833 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17835 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17844 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17869 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17900 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17966 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17986 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17999 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18010 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18011 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18017 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18067 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18068 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18074 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18098 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18107 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18138 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18145 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18148 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18155 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18173 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18177 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18192 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18197 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18198 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18373 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18386 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18436 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18444 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18460 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18494 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18512 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18513 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18520 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18526 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18538 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18543 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18558 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18577 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18598 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18648 | 10 | — | 0290-3d-plot-1.js |
| labText | 18659 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18662 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18663 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18674 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18689 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18694 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18713 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18728 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18757 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18759 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18761 | 1 | — | 0290-3d-plot-1.js |
| digits | 18763 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18773 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18777 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18784 | 29 | — | 0290-3d-plot-1.js |
| digText | 18814 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18823 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18825 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18827 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18831 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18843 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18923 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18932 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18948 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18955 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19119 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19146 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19175 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19196 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19208 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19221 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19234 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19294 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19297 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19326 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19404 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19435 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19477 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19523 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19530 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19536 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19545 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19550 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19556 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19557 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19558 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19562 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19563 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19564 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19572 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19624 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19648 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19705 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19735 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19766 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19790 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19797 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19852 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19859 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20070 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20089 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20132 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20135 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20136 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20138 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20142 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20148 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20263 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20311 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20331 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20466 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20479 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20536 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20657 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20822 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20865 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21065 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21086 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21088 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21099 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21118 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21149 | 1 | — | 0310-3d-plot-3.js |
| pp | 21151 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21154 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21161 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21171 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21178 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21216 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21256 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21264 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21271 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21301 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21303 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21310 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21327 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21341 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21416 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21531 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21601 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21630 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21683 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21708 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21767 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21779 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22031 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22035 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22818 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22831 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22852 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22883 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23103 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23104 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23106 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23115 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23116 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23118 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23121 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23122 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23128 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23139 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23140 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23153 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23186 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23198 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23218 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23241 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23265 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23286 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23301 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23321 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23346 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23356 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23379 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23408 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23930 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23936 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23938 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23957 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24015 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24019 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24025 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24033 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24045 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24245 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24248 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24251 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24252 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24253 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24279 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24286 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24298 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24307 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24327 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24350 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24356 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24360 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24379 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24417 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24461 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24495 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24497 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24498 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24504 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24506 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24518 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24531 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24543 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24554 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24573 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24586 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24608 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24615 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24627 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24632 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24677 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24705 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24720 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24757 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24825 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25034 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25059 | 14 | — | 0380-user-definitions.js |
| noteNames | 25074 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25090 | 26 | — | 0380-user-definitions.js |
| renameDef | 25120 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25129 | 1 | — | 0380-user-definitions.js |
| openDefs | 25130 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25277 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25285 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25303 | 9 | — | 0390-exchange-rates.js |
| openRates | 25312 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25346 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25356 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25357 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25366 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25377 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25387 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25431 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25451 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25462 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25475 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25488 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25489 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25524 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25525 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25539 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25560 | 17 | — | 0400-history-search-selection.js |
| valueNumber | 25578 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25585 | 12 | — | 0400-history-search-selection.js |
| selMore | 25597 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25667 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25672 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25683 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25688 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25705 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25714 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25739 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25764 | 12 | — | 0410-memory-keys.js |
| showMemory | 25776 | 6 | — | 0410-memory-keys.js |
| memOp | 25788 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25805 | 3 | — | 0410-memory-keys.js |
| memAdd | 25808 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25858 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25875 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25885 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25891 | 5 | — | 0420-what-is-new.js |
| closeNews | 25898 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25899 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25944 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25967 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25968 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25971 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25982 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25984 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26013 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26023 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26028 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26037 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26087 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26089 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26105 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26114 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26123 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26141 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26163 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26181 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26190 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26207 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26210 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26225 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26235 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26246 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26269 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26290 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26291 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26305 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26311 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26317 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26332 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26436 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26443 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26471 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26477 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26486 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26493 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26502 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26507 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26512 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26513 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26514 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26523 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26528 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26539 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26546 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26570 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26573 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26590 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26621 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26628 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26631 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26634 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26638 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26649 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26668 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26883 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26901 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26903 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26911 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26914 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26923 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26930 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26937 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26965 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26966 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26970 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26982 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26996 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27058 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27091 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27180 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27193 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27226 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27289 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27291 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27327 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27334 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27336 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27337 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27339 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27339 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27340 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27342 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27344 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27345 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27348 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27352 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27352 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27354 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27355 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27356 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27358 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27360 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27373 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27379 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27382 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27383 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27387 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27448 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27458 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27468 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27571 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27646 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27696 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27769 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27809 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27814 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27820 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27878 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27885 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27887 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27907 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27908 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27909 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27911 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27914 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27915 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27961 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27976 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27980 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27986 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27992 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28038 | 1 | — | 0450-conversion.js |
| fuelFrom | 28039 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28042 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28061 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28063 | 5 | — | 0460-statistics-1.js |
| statNum | 28069 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28084 | 5 | — | 0460-statistics-1.js |
| statVal | 28093 | 4 | — | 0460-statistics-1.js |
| statPlain | 28104 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28125 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28137 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28148 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28161 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28168 | 4 | — | 0460-statistics-1.js |
| statMedian | 28178 | 1 | — | 0460-statistics-1.js |
| statSum | 28182 | 5 | — | 0460-statistics-1.js |
| statOne | 28188 | 17 | — | 0460-statistics-1.js |
| allSame | 28208 | 1 | — | 0460-statistics-1.js |
| statLine | 28211 | 17 | — | 0460-statistics-1.js |
| statR2 | 28230 | 10 | — | 0460-statistics-1.js |
| statModels | 28241 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28360 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28370 | 14 | — | 0460-statistics-1.js |
| slipKey | 28412 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28414 | 155 | — | 0460-statistics-1.js |
| importDecode | 28584 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28601 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28622 | 7 | — | 0460-statistics-1.js |
| importParse | 28630 | 33 | — | 0460-statistics-1.js |
| importFailText | 28663 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28674 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28689 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28764 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28788 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28794 | 2 | — | 0460-statistics-1.js |
| noteWord | 28797 | 1 | — | 0460-statistics-1.js |
| noteUses | 28799 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28808 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29459 | 9 | — | 0460-statistics-1.js |
| DISTS | 29469 | 7 | — | 0460-statistics-1.js |
| distCheck | 29478 | 7 | — | 0460-statistics-1.js |
| distPdf | 29486 | 14 | — | 0460-statistics-1.js |
| distMoments | 29518 | 7 | — | 0470-statistics-2.js |
| distRange | 29525 | 8 | — | 0470-statistics-2.js |
| distExpr | 29539 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29556 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29599 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29627 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29643 | 8 | — | 0470-statistics-2.js |
| tickNum | 29651 | 1 | — | 0470-statistics-2.js |
| binStep | 29655 | 10 | — | 0470-statistics-2.js |
| statPoly | 29666 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29687 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29689 | 1 | — | 0470-statistics-2.js |
| statsNow | 29695 | 1 | — | 0470-statistics-2.js |
| statsWith | 29699 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29710 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29733 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29747 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30481 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30844 | 1 | — | 0480-tools-1.js |
| toolMatches | 30845 | 6 | — | 0480-tools-1.js |
| toolTexts | 30856 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30869 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30878 | 4 | — | 0480-tools-1.js |
| toolMoment | 30887 | 1 | — | 0480-tools-1.js |
| toolCopy | 30888 | 1 | — | 0480-tools-1.js |
| toolKeep | 30889 | 1 | — | 0480-tools-1.js |
| toolMemo | 30891 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30892 | 1 | — | 0480-tools-1.js |
| itApi | 30893 | 8 | — | 0480-tools-1.js |
| loadCAD | 30902 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30908 | 4 | — | 0480-tools-1.js |
| cadApi | 30912 | 12 | — | 0480-tools-1.js |
| openCAD | 30924 | 4 | — | 0480-tools-1.js |
| pickCad | 30930 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30955 | 8 | — | 0480-tools-1.js |
| cadArrived | 30963 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30990 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30993 | 4 | — | 0480-tools-1.js |
| arApi | 30999 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31006 | 3 | — | 0480-tools-1.js |
| loadTech | 31012 | 4 | — | 0480-tools-1.js |
| jsonOf | 31016 | 1 | — | 0480-tools-1.js |
| techApi | 31017 | 23 | — | 0480-tools-1.js |
| openTech | 31040 | 3 | — | 0480-tools-1.js |
| addToolLine | 31045 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31058 | 1 | — | 0480-tools-1.js |
| itKindOf | 31063 | 15 | — | 0480-tools-1.js |
| itWork | 31078 | 4 | — | 0480-tools-1.js |
| itPreview | 31083 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31092 | 8 | — | 0480-tools-1.js |
| updateItBand | 31103 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31119 | 3 | — | 0480-tools-1.js |
| useTool | 31122 | 11 | — | 0480-tools-1.js |
| toolRow | 31133 | 5 | — | 0480-tools-1.js |
| openTools | 31138 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31181 | 2 | — | 0480-tools-1.js |
| PV | 31184 | 23 | — | 0480-tools-1.js |
| PHYS | 31209 | 144 | — | 0480-tools-1.js |
| sigDigits | 31354 | 8 | — | 0480-tools-1.js |
| sigRound | 31364 | 13 | — | 0480-tools-1.js |
| unitShow | 31378 | 1 | — | 0480-tools-1.js |
| supNum | 31379 | 1 | — | 0480-tools-1.js |
| unitDim | 31382 | 8 | — | 0480-tools-1.js |
| physValue | 31392 | 11 | — | 0480-tools-1.js |
| physParse | 31404 | 6 | — | 0480-tools-1.js |
| physSolve | 31411 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31451 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31648 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31649 | 1 | — | 0480-tools-1.js |
| prRng | 31652 | 5 | — | 0480-tools-1.js |
| prGcd | 31657 | 1 | — | 0480-tools-1.js |
| prQ | 31658 | 1 | — | 0480-tools-1.js |
| prQtext | 31659 | 1 | — | 0480-tools-1.js |
| prPoly | 31662 | 9 | — | 0480-tools-1.js |
| prMake | 31672 | 75 | — | 0480-tools-1.js |
| prSteps | 31748 | 1 | — | 0480-tools-1.js |
| prAsk | 31749 | 6 | — | 0480-tools-1.js |
| prAnswer | 31756 | 8 | — | 0480-tools-1.js |
| prParts | 31765 | 7 | — | 0480-tools-1.js |
| prJudge | 31773 | 23 | — | 0480-tools-1.js |
| prHint | 31797 | 11 | — | 0480-tools-1.js |
| prRedo | 31808 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31809 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31810 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31814 | 2 | — | 0480-tools-1.js |
| prIsIT | 31816 | 1 | — | 0480-tools-1.js |
| prSub | 31817 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31818 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31819 | 76 | — | 0480-tools-1.js |
| prAskIT | 31895 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31921 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31933 | 18 | — | 0480-tools-1.js |
| prHintIT | 31952 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31980 | 32 | — | 0480-tools-1.js |
| itGoName | 32128 | 6 | — | 0490-tools-2.js |
| itGo | 32134 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32139 | 23 | — | 0490-tools-2.js |
| openITIndex | 32162 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32176 | 13 | — | 0490-tools-2.js |
| prPrint | 32189 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32199 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32309 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32393 | 1 | — | 0490-tools-2.js |
| cardOf | 32402 | 1 | — | 0490-tools-2.js |
| levelName | 32403 | 1 | — | 0490-tools-2.js |
| openLearn | 32404 | 30 | — | 0490-tools-2.js |
| cardGraph | 32435 | 34 | — | 0490-tools-2.js |
| cardExample | 32472 | 18 | — | 0490-tools-2.js |
| cardSection | 32490 | 1 | — | 0490-tools-2.js |
| symLearned | 32507 | 1 | — | 0490-tools-2.js |
| symDictInto | 32508 | 26 | — | 0490-tools-2.js |
| symExample | 32536 | 5 | — | 0490-tools-2.js |
| symSlider | 32542 | 25 | — | 0490-tools-2.js |
| openSymCard | 32568 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32595 | 33 | — | 0490-tools-2.js |
| openCard | 32629 | 34 | — | 0490-tools-2.js |
| autoArgs | 32664 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32674 | 27 | — | 0490-tools-2.js |
| keyWhere | 32705 | 8 | — | 0490-tools-2.js |
| howShown | 32713 | 1 | — | 0490-tools-2.js |
| howGo | 32714 | 1 | — | 0490-tools-2.js |
| howRow | 32715 | 9 | — | 0490-tools-2.js |
| cardForLine | 32725 | 24 | — | 0490-tools-2.js |
| cardKeys | 32750 | 1 | — | 0490-tools-2.js |
| cardHow | 32755 | 7 | — | 0490-tools-2.js |
| lsE | 32763 | 1 | — | 0490-tools-2.js |
| lsS | 32764 | 1 | — | 0490-tools-2.js |
| lessonFill | 32775 | 10 | — | 0490-tools-2.js |
| prHow | 32786 | 1 | — | 0490-tools-2.js |
| unitSheet | 32789 | 10 | — | 0490-tools-2.js |
| newestLine | 32802 | 1 | — | 0490-tools-2.js |
| openToolId | 32803 | 1 | — | 0490-tools-2.js |
| open3dTry | 32804 | 7 | — | 0490-tools-2.js |
| needLine | 32811 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32812 | 36 | — | 0490-tools-2.js |
| openAppCard | 32848 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32867 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32872 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32880 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32892 | 8 | — | 0500-lists.js |
| openLists | 32900 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32910 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32969 | 2 | — | 0510-result-actions.js |
| copyActs | 32971 | 1 | — | 0510-result-actions.js |
| valueSheet | 32972 | 6 | — | 0510-result-actions.js |
| resultSheet | 32980 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32994 | 7 | — | 0510-result-actions.js |
| keepResult | 33006 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33173 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33375 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33408 | 10 | — | 0520-settings.js |
| fitBar | 33422 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33433 | 10 | — | 0520-settings.js |
| precisionSheet | 33444 | 14 | — | 0520-settings.js |
| cycle | 33458 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33484 | 5 | — | 0530-about.js |
| shareApp | 33490 | 6 | — | 0530-about.js |
| sendFeedback | 33498 | 9 | — | 0530-about.js |
| openAbout | 33507 | 51 | — | 0530-about.js |
| loadLicenses | 33559 | 10 | — | 0530-about.js |
| openLicenses | 33569 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33599 | 1 | — | 0540-pro.js |
| proPrompt | 33605 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33642 | 5 | — | 0540-pro.js |
| openTerms | 33650 | 1 | — | 0540-pro.js |
| cautionLine | 33656 | 4 | — | 0540-pro.js |
| joinSentences | 33661 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33666 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33678 | 1 | — | 0540-pro.js |
| PRO_LINE | 33680 | 24 | — | 0540-pro.js |
| PRO_INFO | 33705 | 32 | — | 0540-pro.js |
| proFeatures | 33741 | 7 | — | 0540-pro.js |
| proIco | 33771 | 6 | — | 0540-pro.js |
| freeFeatures | 33778 | 6 | — | 0540-pro.js |
| openPro | 33784 | 7 | — | 0540-pro.js |
| proStrip | 33795 | 18 | — | 0540-pro.js |
| fillPro | 33813 | 78 | — | 0540-pro.js |
| buyPro | 33891 | 4 | — | 0540-pro.js |
| restorePro | 33895 | 5 | — | 0540-pro.js |
| proChanged | 33901 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33917 | 30 | — | 0550-export.js |
| plainNumber | 33952 | 10 | — | 0550-export.js |
| clearHistImport | 33970 | 4 | histImport | 0550-export.js |
| importHistory | 33974 | 6 | histImport | 0550-export.js |
| csvContext | 33995 | 6 | — | 0550-export.js |
| readContext | 34001 | 13 | — | 0550-export.js |
| mapSnapshot | 34014 | 1 | — | 0550-export.js |
| fitFormOk | 34019 | 1 | — | 0550-export.js |
| histArith | 34025 | 28 | — | 0550-export.js |
| histValueOk | 34053 | 1 | — | 0550-export.js |
| histDec | 34061 | 1 | — | 0550-export.js |
| histKindCell | 34069 | 1 | — | 0550-export.js |
| histValueCell | 34076 | 1 | — | 0550-export.js |
| histSolFits | 34079 | 9 | — | 0550-export.js |
| histValueFits | 34091 | 21 | — | 0550-export.js |
| histToolFromFile | 34116 | 15 | — | 0550-export.js |
| histKeyExpr | 34132 | 1 | — | 0550-export.js |
| histFromComma | 34134 | 7 | — | 0550-export.js |
| histFromFile | 34145 | 6 | — | 0550-export.js |
| histExprFromFile | 34154 | 4 | — | 0550-export.js |
| histMinute | 34160 | 1 | — | 0550-export.js |
| histFileSame | 34173 | 24 | — | 0550-export.js |
| histAnswerKey | 34200 | 6 | — | 0550-export.js |
| histSameLine | 34206 | 13 | — | 0550-export.js |
| histMergeOk | 34222 | 1 | — | 0550-export.js |
| renumberRead | 34227 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34242 | 6 | — | 0550-export.js |
| parseHistoryFile | 34249 | 91 | — | 0550-export.js |
| histLoss | 34353 | 1 | — | 0550-export.js |
| histCsvKey | 34354 | 1 | — | 0550-export.js |
| readHistoryFile | 34363 | 85 | histPinned | 0550-export.js |
| historyFileText | 34452 | 1 | — | 0550-export.js |
| exportHistory | 34455 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34486 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34491 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34499 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34509 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34515 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34524 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34542 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34572 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34595 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34602 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34637 | 7 | — | 0570-back-pause.js |
| resetKeys | 34648 | 20 | — | 0570-back-pause.js |
| resetSheet | 34668 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34693 | 12 | — | 0570-back-pause.js |
| undoReady | 34707 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34711 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34713 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34716 | 7 | — | 0570-back-pause.js |
| resetAll | 34723 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34753 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34759 | 10 | — | 0570-back-pause.js |
| resetUndo | 34769 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34829 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34838 | 9 | — | 0570-back-pause.js |
| plainObj | 34847 | 1 | — | 0570-back-pause.js |
| nameOk | 34849 | 1 | — | 0570-back-pause.js |
| textOk | 34850 | 1 | — | 0570-back-pause.js |
| defVarOk | 34851 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34852 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34855 | 2 | — | 0570-back-pause.js |
| backupValue | 34858 | 51 | — | 0570-back-pause.js |
| backupCheck | 34912 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34961 | 4 | — | 0570-back-pause.js |
| utf8Size | 34986 | 10 | — | 0570-back-pause.js |
| megabytes | 34996 | 1 | — | 0570-back-pause.js |
| groupedInt | 34997 | 1 | — | 0570-back-pause.js |
| backupOver | 34999 | 35 | — | 0570-back-pause.js |
| backupData | 35035 | 23 | — | 0570-back-pause.js |
| backupExport | 35058 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35095 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35109 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35127 | 13 | — | 0570-back-pause.js |
| backupArrived | 35141 | 7 | — | 0570-back-pause.js |
| backupSheet | 35149 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35179 | 12 | — | 0570-back-pause.js |
| backupApply | 35191 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35239 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35240 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35273 | 3 | — | 0580-boot.js |
| activeSkin | 35276 | 1 | — | 0580-boot.js |
| skinFace | 35278 | 6 | — | 0580-boot.js |
| openSettingAt | 35285 | 8 | — | 0580-boot.js |
| openThemes | 35294 | 5 | — | 0580-boot.js |
| closeSkinTip | 35304 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35305 | 21 | skinTip | 0580-boot.js |
| tellBars | 35329 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35339 | 7 | — | 0580-boot.js |
| addKeyHint | 35347 | 4 | — | 0580-boot.js |
| syncKeyHints | 35351 | 6 | — | 0580-boot.js |
| fitKeyHints | 35359 | 13 | — | 0580-boot.js |
| applyTheme | 35373 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35404 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35428 | 20 | — | 0580-boot.js |
| chooseLanguage | 35451 | 5 | — | 0580-boot.js |
| langAutoLabel | 35457 | 5 | — | 0580-boot.js |
| langAutoNote | 35462 | 1 | — | 0580-boot.js |
| setLanguage | 35463 | 25 | — | 0580-boot.js |
| boot | 35512 | 28 | — | 0580-boot.js |
| startupMark | 35545 | 8 | — | 0580-boot.js |
| startEngine | 35553 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
