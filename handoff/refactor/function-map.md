# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,816、ページの関数の一番上の関数 1,563、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22217 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29964 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29010 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23590 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21961 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5021 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26865 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25011 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15789 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33394 | 202 | settings | 0520-settings.js |
| liquidPaint | 21047 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24229 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPlot | 12995 | 193 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31670 | 191 | tools | 0480-tools-1.js |
| openWhole | 8624 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18372 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20041 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19134 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16012 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20839 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30698 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28611 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25318 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31428 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16576 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15534 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10835 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15289 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13656 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20513 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10983 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27095 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10357 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25491 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7778 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25619 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28884 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11860 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35444 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 4998 | 3 | 2 | commit, commitWork |
| stopping | 4998 | 3 | 2 | commit, commitWork |
| skinTip | 35509 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1465 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4998 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11322 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11860 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11860 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34191 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 46 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3043 | 11 | 1 | startEngine |
| ansNos | 1400 | 8 | 1 | setAnsNos |
| PRO | 970 | 6 | 1 | proChanged |
| keysFolded | 2025 | 6 | 1 | foldKeys |
| dualKeys | 1981 | 5 | 1 | applyDualKeys |
| histTouching | 1508 | 4 | 1 | histTouchEnd |
| rpnKeys | 1934 | 4 | 1 | buildKeypad |
| digitsSeen | 26310 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| olderJob | 7778 | 3 | 1 | renderHistory |
| engineName | 33698 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1493 | 2 | 1 | showPreview |
| progEl | 2153 | 2 | 1 | progBand |
| previewTimer | 3043 | 2 | 1 | exprChanged |
| busyTimer | 4998 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 723 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 743 | 4 | — | 0050-number-format.js |
| localeFormat | 750 | 11 | — | 0050-number-format.js |
| groupLike | 768 | 14 | — | 0050-number-format.js |
| applyNumFmt | 783 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 805 | 13 | — | 0050-number-format.js |
| isDigit | 818 | 1 | — | 0050-number-format.js |
| ungroupDots | 824 | 4 | — | 0050-number-format.js |
| toInternal | 828 | 10 | — | 0050-number-format.js |
| toDisplay | 839 | 8 | — | 0050-number-format.js |
| mathSource | 850 | 13 | — | 0050-number-format.js |
| commaMath | 864 | 17 | — | 0050-number-format.js |
| decSign | 882 | 1 | — | 0050-number-format.js |
| digitSpaces | 894 | 20 | — | 0050-number-format.js |
| groupedRun | 917 | 11 | — | 0050-number-format.js |
| formatProblem | 929 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 971 | 8 | — | 0060-pro.js |
| proOffered | 979 | 1 | — | 0060-pro.js |
| hasPro | 980 | 1 | — | 0060-pro.js |
| proGate | 1051 | 6 | — | 0060-pro.js |
| maxPrecision | 1057 | 1 | — | 0060-pro.js |
| try3dLeft | 1067 | 4 | — | 0060-pro.js |
| can3d | 1071 | 1 | — | 0060-pro.js |
| may3d | 1073 | 1 | — | 0060-pro.js |
| open3dOk | 1075 | 6 | — | 0060-pro.js |
| startTry3d | 1081 | 6 | — | 0060-pro.js |
| endTry3d | 1088 | 7 | — | 0060-pro.js |
| showTry3d | 1095 | 1 | — | 0060-pro.js |
| trycadLeft | 1100 | 1 | — | 0060-pro.js |
| trycadMark | 1104 | 1 | — | 0060-pro.js |
| trycadWasOn | 1105 | 1 | — | 0060-pro.js |
| cadOk | 1106 | 12 | — | 0060-pro.js |
| endTrycad | 1118 | 6 | — | 0060-pro.js |
| left3d | 1126 | 6 | — | 0060-pro.js |
| reviewApi | 1156 | 4 | — | 0060-pro.js |
| reviewRec | 1160 | 1 | — | 0060-pro.js |
| installTime | 1168 | 6 | — | 0060-pro.js |
| reviewWhy | 1175 | 22 | — | 0060-pro.js |
| reviewMoment | 1198 | 6 | — | 0060-pro.js |
| askReview | 1204 | 6 | — | 0060-pro.js |
| reviewNote | 1210 | 1 | — | 0060-pro.js |
| noteUse | 1216 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1221 | 9 | — | 0060-pro.js |
| reviewDone | 1231 | 7 | — | 0060-pro.js |
| decimalsOnly | 1245 | 1 | — | 0060-pro.js |
| optsFor | 1246 | 4 | — | 0060-pro.js |
| addNotes | 1253 | 4 | — | 0060-pro.js |
| exactBeside | 1260 | 4 | — | 0060-pro.js |
| plainerForms | 1264 | 16 | — | 0060-pro.js |
| engineOpts | 1280 | 7 | — | 0060-pro.js |
| timeLimit | 1290 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1308 | 14 | — | 0070-history.js |
| histLineCheck | 1348 | 16 | — | 0070-history.js |
| validAnsNo | 1364 | 1 | — | 0070-history.js |
| histNoOf | 1382 | 1 | — | 0070-history.js |
| numberLines | 1385 | 6 | histNo | 0070-history.js |
| ansSkip | 1399 | 1 | — | 0070-history.js |
| setAnsNos | 1408 | 4 | ansNos | 0070-history.js |
| ansOf | 1414 | 13 | — | 0070-history.js |
| ansFollowHistory | 1429 | 12 | — | 0070-history.js |
| ansNowIndex | 1442 | 6 | — | 0070-history.js |
| saveHistoryNow | 1455 | 1 | — | 0070-history.js |
| trimHistory | 1458 | 6 | — | 0070-history.js |
| clip | 1470 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1519 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1525 | 1 | — | 0080-elements-1.js |
| histUser | 1526 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1527 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1553 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1568 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1579 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1601 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1607 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1626 | 1 | — | 0080-elements-1.js |
| pinchApply | 1629 | 9 | — | 0080-elements-1.js |
| freezeLong | 1642 | 9 | — | 0080-elements-1.js |
| thawLong | 1651 | 1 | — | 0080-elements-1.js |
| bindPinch | 1652 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1762 | 1 | — | 0080-elements-1.js |
| makeKey | 1801 | 44 | — | 0080-elements-1.js |
| bindPress | 1848 | 26 | — | 0080-elements-1.js |
| openVarPop | 1877 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1891 | 1 | — | 0080-elements-1.js |
| symPage | 1895 | 22 | — | 0080-elements-1.js |
| symFields | 1918 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1935 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1983 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2006 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2007 | 12 | — | 0080-elements-1.js |
| foldKeys | 2026 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2042 | 35 | — | 0080-elements-1.js |
| setPage | 2077 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2090 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2103 | 9 | — | 0080-elements-1.js |
| progOn | 2123 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2124 | 4 | — | 0080-elements-1.js |
| progType | 2129 | 7 | — | 0080-elements-1.js |
| progInt | 2137 | 5 | — | 0080-elements-1.js |
| progParts | 2142 | 11 | — | 0080-elements-1.js |
| progBand | 2154 | 10 | progEl | 0080-elements-1.js |
| progSave | 2164 | 1 | — | 0080-elements-1.js |
| rpnClean | 2180 | 9 | — | 0080-elements-1.js |
| rpnItem | 2190 | 8 | — | 0080-elements-1.js |
| rpnLine | 2199 | 1 | — | 0080-elements-1.js |
| rpnFill | 2201 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2208 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2215 | 1 | — | 0080-elements-1.js |
| rpnSave | 2217 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2218 | 1 | — | 0080-elements-1.js |
| rpnKey | 2222 | 7 | — | 0080-elements-1.js |
| rpnArg | 2232 | 14 | — | 0080-elements-1.js |
| rpnWork | 2249 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2259 | 1 | — | 0080-elements-1.js |
| rpnTake | 2260 | 15 | — | 0080-elements-1.js |
| rpnOp | 2275 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2300 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2311 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2322 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2328 | 7 | — | 0080-elements-1.js |
| rpnShown | 2339 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2352 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2383 | 6 | — | 0080-elements-1.js |
| progRefresh | 2390 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2395 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2441 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2446 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2464 | 8 | — | 0080-elements-1.js |
| tgt | 2476 | 1 | — | 0080-elements-1.js |
| targetChanged | 2477 | 1 | — | 0080-elements-1.js |
| boxSelected | 2479 | 1 | — | 0080-elements-1.js |
| insert | 2480 | 32 | — | 0080-elements-1.js |
| naturalKey | 2517 | 17 | — | 0080-elements-1.js |
| naturalMove | 2536 | 11 | — | 0080-elements-1.js |
| mlOn | 2554 | 1 | — | 0080-elements-1.js |
| mlLoad | 2555 | 10 | — | 0080-elements-1.js |
| mlSetup | 2566 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2595 | 1 | — | 0080-elements-1.js |
| mlFromField | 2598 | 12 | — | 0080-elements-1.js |
| mlChanged | 2611 | 12 | — | 0080-elements-1.js |
| mlTidy | 2626 | 5 | — | 0080-elements-1.js |
| mlWords | 2632 | 5 | — | 0080-elements-1.js |
| mlTeX | 2642 | 15 | — | 0080-elements-1.js |
| mlInsert | 2658 | 11 | — | 0080-elements-1.js |
| mlAction | 2670 | 9 | — | 0080-elements-1.js |
| action | 2679 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2769 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2887 | 14 | — | 0080-elements-1.js |
| autosize | 2901 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2923 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2930 | 15 | — | 0080-elements-1.js |
| revealX | 2945 | 15 | — | 0080-elements-1.js |
| focusExpr | 2960 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2978 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3010 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3026 | 7 | — | 0090-elements-2.js |
| normalizeField | 3033 | 7 | — | 0090-elements-2.js |
| noteField | 3050 | 9 | — | 0090-elements-2.js |
| stepField | 3059 | 13 | — | 0090-elements-2.js |
| syncTyping | 3074 | 1 | — | 0090-elements-2.js |
| exprChanged | 3075 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3096 | 1 | — | 0090-elements-2.js |
| updateMathView | 3100 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3130 | 8 | — | 0090-elements-2.js |
| mathMarks | 3141 | 9 | — | 0090-elements-2.js |
| naturalSource | 3153 | 8 | — | 0090-elements-2.js |
| revealAt | 3161 | 10 | — | 0090-elements-2.js |
| revealIn | 3172 | 5 | — | 0090-elements-2.js |
| inputNotes | 3207 | 80 | — | 0090-elements-2.js |
| withNotes | 3288 | 10 | — | 0090-elements-2.js |
| previewFor | 3300 | 25 | — | 0090-elements-2.js |
| runPreview | 3325 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3362 | 16 | — | 0090-elements-2.js |
| shownText | 3379 | 6 | — | 0090-elements-2.js |
| displayResult | 3385 | 6 | — | 0090-elements-2.js |
| copyResultText | 3393 | 5 | — | 0090-elements-2.js |
| latexOf | 3401 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3435 | 20 | — | 0090-elements-2.js |
| ungroupText | 3457 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3463 | 4 | — | 0090-elements-2.js |
| resultText | 3467 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3478 | 40 | — | 0090-elements-2.js |
| supText | 3531 | 1 | — | 0090-elements-2.js |
| topApprox | 3533 | 13 | — | 0090-elements-2.js |
| resultLines | 3547 | 7 | — | 0090-elements-2.js |
| hasUnits | 3555 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3560 | 7 | — | 0090-elements-2.js |
| numberNodes | 3570 | 41 | — | 0090-elements-2.js |
| plainInto | 3612 | 13 | — | 0090-elements-2.js |
| groupText | 3631 | 14 | — | 0090-elements-2.js |
| mathWords | 3649 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3713 | 8 | — | 0090-elements-2.js |
| mjLoad | 3727 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3747 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3784 | 7 | — | 0090-elements-2.js |
| showResult | 3791 | 20 | — | 0090-elements-2.js |
| fitLines | 3813 | 27 | — | 0090-elements-2.js |
| mathResult | 3846 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3986 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3987 | 6 | — | 0090-elements-2.js |
| endsOpen | 3994 | 1 | — | 0090-elements-2.js |
| localMessage | 3995 | 13 | — | 0090-elements-2.js |
| sayable | 4016 | 1 | — | 0090-elements-2.js |
| POLE | 4017 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4018 | 1 | — | 0090-elements-2.js |
| typedCall | 4020 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4031 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4044 | 1 | — | 0100-giac-1.js |
| casKind | 4045 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4064 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4076 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4086 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4096 | 10 | — | 0100-giac-1.js |
| casHint | 4108 | 13 | — | 0100-giac-1.js |
| casLoad | 4124 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4128 | 9 | — | 0100-giac-1.js |
| casFailText | 4139 | 1 | — | 0100-giac-1.js |
| casPlain | 4146 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4147 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4152 | 6 | — | 0100-giac-1.js |
| casSame | 4160 | 5 | — | 0100-giac-1.js |
| casNum | 4181 | 6 | — | 0100-giac-1.js |
| casClose | 4189 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4194 | 1 | — | 0100-giac-1.js |
| listOf | 4195 | 1 | — | 0100-giac-1.js |
| casCheck | 4196 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4304 | 5 | — | 0100-giac-1.js |
| casDefinite | 4314 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4366 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4398 | 23 | — | 0100-giac-1.js |
| topSplit | 4422 | 9 | — | 0100-giac-1.js |
| casAngled | 4437 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4443 | 12 | — | 0100-giac-1.js |
| casTry | 4455 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4590 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4609 | 65 | — | 0100-giac-1.js |
| topArgs | 4675 | 10 | — | 0100-giac-1.js |
| engineForm | 4689 | 77 | — | 0100-giac-1.js |
| exactAgain | 4777 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4788 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4825 | 15 | — | 0100-giac-1.js |
| quantityName | 4840 | 1 | — | 0100-giac-1.js |
| dimText | 4842 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4854 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4859 | 25 | — | 0100-giac-1.js |
| showPreview | 4892 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4904 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4905 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4906 | 36 | — | 0100-giac-1.js |
| inchHint | 4945 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4956 | 1 | — | 0100-giac-1.js |
| symbolNote | 4959 | 20 | — | 0100-giac-1.js |
| inchNote | 4979 | 11 | — | 0100-giac-1.js |
| cutMessage | 4991 | 6 | — | 0100-giac-1.js |
| commit | 5009 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5021 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5286 | 1 | — | 0100-giac-1.js |
| keptStale | 5287 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5289 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5293 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5300 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5344 | 19 | — | 0100-giac-1.js |
| releaseKept | 5365 | 31 | kept | 0100-giac-1.js |
| keptCut | 5401 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5449 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5472 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5482 | 16 | — | 0100-giac-1.js |
| definitionMade | 5498 | 27 | — | 0100-giac-1.js |
| setInput | 5525 | 8 | — | 0100-giac-1.js |
| ansResolved | 5539 | 13 | — | 0110-giac-2.js |
| ansAgain | 5557 | 22 | ansLater | 0110-giac-2.js |
| announce | 5602 | 7 | — | 0110-giac-2.js |
| formBoxes | 5635 | 1 | — | 0110-giac-2.js |
| cfRow | 5637 | 1 | — | 0110-giac-2.js |
| cfCol | 5638 | 1 | — | 0110-giac-2.js |
| cfOp | 5639 | 1 | — | 0110-giac-2.js |
| cfBig | 5640 | 1 | — | 0110-giac-2.js |
| cfT | 5641 | 1 | — | 0110-giac-2.js |
| cfLbl | 5642 | 1 | — | 0110-giac-2.js |
| textWidth | 5742 | 1 | — | 0110-giac-2.js |
| cfTeX | 5744 | 1 | — | 0110-giac-2.js |
| renderTeX | 5745 | 4 | — | 0110-giac-2.js |
| scanBox | 5753 | 11 | — | 0110-giac-2.js |
| boxText | 5765 | 5 | — | 0110-giac-2.js |
| isName | 5770 | 1 | — | 0110-giac-2.js |
| asUnknown | 5773 | 5 | — | 0110-giac-2.js |
| formUnknown | 5781 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5783 | 9 | — | 0110-giac-2.js |
| formVar | 5793 | 5 | — | 0110-giac-2.js |
| formValue | 5798 | 10 | — | 0110-giac-2.js |
| eqNames | 5809 | 4 | — | 0110-giac-2.js |
| countEq | 5813 | 1 | — | 0110-giac-2.js |
| formProblems | 5815 | 36 | — | 0110-giac-2.js |
| formMissing | 5852 | 9 | — | 0110-giac-2.js |
| openForm | 5862 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5983 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6045 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6069 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6119 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6123 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6158 | 7 | — | 0110-giac-2.js |
| showCellPos | 6165 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6170 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6198 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6208 | 1 | — | 0110-giac-2.js |
| buildEquations | 6209 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6243 | 2 | — | 0110-giac-2.js |
| removeEquation | 6245 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6256 | 6 | — | 0110-giac-2.js |
| eqSide | 6263 | 5 | — | 0110-giac-2.js |
| solveExpr | 6268 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6282 | 4 | — | 0110-giac-2.js |
| closeForm | 6286 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6298 | 4 | — | 0110-giac-2.js |
| focusBox | 6305 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6314 | 11 | — | 0110-giac-2.js |
| formEnter | 6328 | 17 | — | 0110-giac-2.js |
| formChanged | 6345 | 63 | — | 0110-giac-2.js |
| revealResult | 6412 | 14 | — | 0110-giac-2.js |
| formInsert | 6427 | 17 | — | 0110-giac-2.js |
| formCalculate | 6444 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6477 | 8 | — | 0110-giac-2.js |
| formRestore | 6485 | 8 | — | 0110-giac-2.js |
| formRemember | 6494 | 19 | — | 0110-giac-2.js |
| keepDraft | 6516 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6521 | 5 | — | 0110-giac-2.js |
| formStep | 6527 | 14 | — | 0110-giac-2.js |
| formClear | 6541 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6552 | 23 | — | 0110-giac-2.js |
| matrixCells | 6576 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6586 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6599 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6616 | 11 | — | 0110-giac-2.js |
| pasteValue | 6629 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6637 | 10 | — | 0110-giac-2.js |
| pastedValues | 6648 | 12 | — | 0110-giac-2.js |
| pasteText | 6662 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6668 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6735 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6744 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6773 | 27 | — | 0110-giac-2.js |
| parseBlock | 6800 | 17 | — | 0110-giac-2.js |
| formPaste | 6817 | 42 | — | 0110-giac-2.js |
| splitTop | 6861 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6872 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6915 | 8 | — | 0110-giac-2.js |
| hasX | 6929 | 1 | — | 0110-giac-2.js |
| hasVar | 6930 | 1 | — | 0110-giac-2.js |
| r6 | 6931 | 1 | — | 0110-giac-2.js |
| eqVars | 6932 | 4 | — | 0110-giac-2.js |
| formGraphable | 6936 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6956 | 11 | — | 0110-giac-2.js |
| around | 6967 | 1 | — | 0110-giac-2.js |
| pairText | 6968 | 1 | — | 0110-giac-2.js |
| formGraph | 6969 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7053 | 11 | — | 0120-giac-3.js |
| plotSystem | 7065 | 15 | — | 0120-giac-3.js |
| matrixRows | 7091 | 15 | — | 0120-giac-3.js |
| graphRoute | 7106 | 32 | — | 0120-giac-3.js |
| graphOf | 7138 | 23 | — | 0120-giac-3.js |
| graphLabel | 7162 | 2 | — | 0120-giac-3.js |
| plottable | 7169 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7178 | 1 | — | 0120-giac-3.js |
| beforeClose | 7180 | 4 | — | 0120-giac-3.js |
| selectBox | 7186 | 17 | — | 0120-giac-3.js |
| firstPart | 7205 | 5 | — | 0120-giac-3.js |
| referenceParts | 7221 | 5 | — | 0120-giac-3.js |
| referenceText | 7226 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7227 | 1 | — | 0120-giac-3.js |
| lineRefs | 7228 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7229 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7251 | 18 | — | 0120-giac-3.js |
| insertText | 7272 | 7 | — | 0120-giac-3.js |
| wrapValue | 7279 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7293 | 7 | — | 0120-giac-3.js |
| roundHowText | 7301 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7307 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7332 | 4 | — | 0120-giac-3.js |
| halfUlp | 7337 | 5 | — | 0120-giac-3.js |
| keptValue | 7349 | 7 | — | 0120-giac-3.js |
| applyUnc | 7358 | 10 | — | 0120-giac-3.js |
| settlePM | 7372 | 1 | — | 0120-giac-3.js |
| settleUnc | 7377 | 21 | — | 0120-giac-3.js |
| pmRight | 7416 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7417 | 1 | — | 0120-giac-3.js |
| lossKind | 7418 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7433 | 1 | — | 0120-giac-3.js |
| lossFound | 7436 | 17 | — | 0120-giac-3.js |
| settleLoss | 7455 | 31 | — | 0120-giac-3.js |
| lossPreview | 7488 | 6 | — | 0120-giac-3.js |
| decParts | 7496 | 6 | — | 0120-giac-3.js |
| sigDigits | 7503 | 1 | — | 0120-giac-3.js |
| roundSig | 7505 | 12 | — | 0120-giac-3.js |
| decAgree | 7518 | 7 | — | 0120-giac-3.js |
| curPrecision | 7526 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7530 | 1 | — | 0120-giac-3.js |
| ansBack | 7546 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7565 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7568 | 1 | — | 0120-giac-3.js |
| bigTried | 7569 | 1 | — | 0120-giac-3.js |
| hpGet | 7570 | 1 | — | 0120-giac-3.js |
| selUnc | 7574 | 5 | — | 0120-giac-3.js |
| lineUsable | 7580 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7582 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7586 | 5 | — | 0120-giac-3.js |
| refApprox | 7592 | 10 | — | 0120-giac-3.js |
| refineRefs | 7606 | 30 | — | 0120-giac-3.js |
| lineAgain | 7641 | 1 | — | 0120-giac-3.js |
| bigExact | 7642 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7684 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7696 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7702 | 4 | — | 0120-giac-3.js |
| insertResult | 7707 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7745 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7754 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7756 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7762 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7763 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7771 | 1 | — | 0120-giac-3.js |
| renderHistory | 7779 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7818 | 4 | — | 0120-giac-3.js |
| drawOlder | 7822 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7837 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7841 | 12 | — | 0120-giac-3.js |
| historyItem | 7854 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7917 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7943 | 16 | — | 0120-giac-3.js |
| oneItems | 7964 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7965 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7966 | 11 | — | 0120-giac-3.js |
| oneLines | 7977 | 14 | — | 0120-giac-3.js |
| edgeFade | 7993 | 6 | — | 0120-giac-3.js |
| fadeSel | 8003 | 1 | — | 0120-giac-3.js |
| fadesIn | 8004 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8017 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8026 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8052 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8103 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8104 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8112 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8146 | 89 | — | 0120-giac-3.js |
| functionOfX | 8238 | 8 | — | 0120-giac-3.js |
| outerParens | 8247 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8266 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8325 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8335 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8345 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8358 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8362 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8374 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8385 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8388 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8408 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8414 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8415 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8422 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8449 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8469 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8582 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8624 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8813 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8878 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8910 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8930 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10042 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10054 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10077 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10080 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10084 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10101 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10102 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10114 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10125 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10187 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10226 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10341 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10383 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10390 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10391 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10404 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10405 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10406 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10412 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10438 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10446 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10512 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10554 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10563 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10572 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10581 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10591 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10605 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10621 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10626 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10638 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10639 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10640 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10641 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10642 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10646 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10649 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10660 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10661 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10676 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10691 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10692 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10694 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10729 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10745 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10763 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10764 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10775 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10788 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10822 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10835 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10975 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10984 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11001 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11010 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11031 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11037 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11058 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11064 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11074 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11089 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11121 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11126 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11165 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11184 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11228 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11295 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11303 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11323 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11328 | 14 | — | 0160-examples.js |
| runStarter | 11342 | 6 | nextOpts | 0160-examples.js |
| useExample | 11490 | 5 | — | 0160-examples.js |
| openExamples | 11495 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11529 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11564 | 7 | — | 0170-catalogs.js |
| catName | 11608 | 1 | — | 0170-catalogs.js |
| openCatalog | 11727 | 73 | — | 0170-catalogs.js |
| catalogRow | 11800 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11833 | 11 | — | 0170-catalogs.js |
| useItem | 11844 | 5 | — | 0170-catalogs.js |
| unitText | 11886 | 5 | — | 0170-catalogs.js |
| loadSugData | 11891 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11898 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11926 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11942 | 15 | — | 0170-catalogs.js |
| unitsIn | 11959 | 14 | — | 0170-catalogs.js |
| unitNote | 11973 | 1 | — | 0170-catalogs.js |
| conversionChips | 11975 | 13 | — | 0170-catalogs.js |
| nameChips | 11990 | 40 | — | 0170-catalogs.js |
| unitCategory | 12031 | 4 | — | 0170-catalogs.js |
| showSuggest | 12035 | 11 | — | 0170-catalogs.js |
| applySuggest | 12047 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12068 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12108 | 62 | — | 0170-catalogs.js |
| argContext | 12175 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12193 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12228 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12256 | 1 | — | 0180-plot.js |
| topParts | 12258 | 12 | — | 0180-plot.js |
| topEquals | 12271 | 9 | — | 0180-plot.js |
| lineItems | 12283 | 28 | — | 0180-plot.js |
| equal2dKey | 12315 | 1 | — | 0180-plot.js |
| equal2dFor | 12316 | 9 | — | 0180-plot.js |
| plotItems | 12325 | 7 | — | 0180-plot.js |
| itemDefines | 12335 | 1 | — | 0180-plot.js |
| boxKind | 12349 | 1 | — | 0180-plot.js |
| tRange | 12351 | 1 | — | 0180-plot.js |
| sampleCurve | 12353 | 27 | — | 0180-plot.js |
| marchCells | 12382 | 48 | — | 0180-plot.js |
| gridAxis | 12430 | 1 | — | 0180-plot.js |
| computeImplicit | 12432 | 45 | — | 0180-plot.js |
| implicitWindow | 12478 | 8 | — | 0180-plot.js |
| shownExpr | 12489 | 1 | — | 0180-plot.js |
| setItems | 12490 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12530 | 1 | — | 0190-sliders.js |
| sliderLetters | 12532 | 13 | — | 0190-sliders.js |
| withSliders | 12546 | 4 | — | 0190-sliders.js |
| sliderOf | 12553 | 9 | — | 0190-sliders.js |
| sliderSet | 12562 | 5 | — | 0190-sliders.js |
| sliderNum | 12568 | 5 | — | 0190-sliders.js |
| sliderValues | 12573 | 5 | — | 0190-sliders.js |
| sliderShown | 12578 | 1 | — | 0190-sliders.js |
| sliderBox | 12581 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12707 | 22 | — | 0190-sliders.js |
| sliderGif | 12731 | 39 | — | 0190-sliders.js |
| frameWithBand | 12771 | 12 | — | 0190-sliders.js |
| closedCurve | 12785 | 6 | — | 0190-sliders.js |
| selfCrossings | 12797 | 35 | — | 0190-sliders.js |
| crossesItself | 12832 | 38 | — | 0190-sliders.js |
| overlapShare | 12873 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12909 | 1 | — | 0190-sliders.js |
| curveValue | 12910 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12924 | 23 | — | 0190-sliders.js |
| computeCurves | 12947 | 9 | — | 0190-sliders.js |
| curvesBox | 12957 | 8 | — | 0190-sliders.js |
| drawCurves | 12965 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12985 | 10 | — | 0190-sliders.js |
| openPlot | 12995 | 193 | — | 0190-sliders.js |
| openPlotWith | 13196 | 30 | — | 0190-sliders.js |
| askEngine | 13232 | 4 | — | 0190-sliders.js |
| numValue | 13240 | 4 | — | 0190-sliders.js |
| exactText | 13245 | 4 | — | 0190-sliders.js |
| applyPending | 13250 | 35 | — | 0190-sliders.js |
| compute | 13285 | 90 | — | 0190-sliders.js |
| autoView | 13375 | 50 | — | 0190-sliders.js |
| ctlRoom | 13426 | 4 | — | 0190-sliders.js |
| withoutRoom | 13431 | 5 | — | 0190-sliders.js |
| gifRoom | 13437 | 5 | — | 0190-sliders.js |
| niceStep | 13442 | 6 | — | 0190-sliders.js |
| engineNum | 13449 | 3 | — | 0190-sliders.js |
| fmt | 13453 | 7 | — | 0190-sliders.js |
| gridValues | 13462 | 8 | — | 0190-sliders.js |
| viewOk | 13471 | 4 | — | 0190-sliders.js |
| draw | 13475 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13586 | 27 | — | 0190-sliders.js |
| shortValue | 13615 | 10 | — | 0190-sliders.js |
| zoom | 13625 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13656 | 134 | — | 0190-sliders.js |
| showPoint | 13790 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13816 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13865 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13866 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13871 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13887 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13891 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13892 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13907 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13933 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13940 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13955 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13996 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14000 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14001 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14003 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14012 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14023 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14034 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14045 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14069 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14082 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14103 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14110 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14117 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14136 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14154 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14156 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14169 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14198 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14203 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14216 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14224 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14226 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14245 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14268 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14274 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14281 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14300 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14326 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14338 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14351 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14358 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14359 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14361 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14362 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14368 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14385 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14412 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14480 | 56 | — | 0230-area.js |
| syncAreaBox | 14537 | 8 | — | 0230-area.js |
| setAreaOpen | 14547 | 11 | — | 0230-area.js |
| revToggled | 14560 | 11 | — | 0230-area.js |
| revFailed | 14579 | 6 | — | 0230-area.js |
| revLit | 14585 | 1 | — | 0230-area.js |
| revTo3d | 14586 | 25 | — | 0230-area.js |
| revHint | 14613 | 5 | — | 0230-area.js |
| revReady | 14620 | 7 | — | 0230-area.js |
| buildShapes | 14631 | 27 | — | 0230-area.js |
| buildShapes2d | 14658 | 1 | — | 0230-area.js |
| drawShape2d | 14661 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14672 | 19 | — | 0230-area.js |
| areaG | 14691 | 1 | — | 0230-area.js |
| areaTyped | 14695 | 1 | — | 0230-area.js |
| areaPairChanged | 14696 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14763 | 16 | — | 0230-area.js |
| findCrossings | 14781 | 32 | — | 0230-area.js |
| niceNumber | 14815 | 14 | — | 0230-area.js |
| short | 14829 | 1 | — | 0230-area.js |
| numberPart | 14831 | 4 | — | 0230-area.js |
| splitRoots | 14836 | 8 | — | 0230-area.js |
| computeArea | 14847 | 10 | — | 0230-area.js |
| areaKey | 14858 | 4 | — | 0230-area.js |
| showAreaMode | 14862 | 7 | — | 0230-area.js |
| setAreaMode | 14869 | 11 | — | 0230-area.js |
| revealArea | 14881 | 9 | — | 0230-area.js |
| computeAreaOnly | 14891 | 72 | — | 0230-area.js |
| numberPartVec | 14963 | 1 | — | 0230-area.js |
| seriesY | 14966 | 11 | — | 0230-area.js |
| drawArea | 14977 | 88 | — | 0230-area.js |
| fmtK | 15066 | 5 | — | 0230-area.js |
| revState | 15072 | 4 | — | 0230-area.js |
| revUndoable | 15076 | 12 | — | 0230-area.js |
| revRestore | 15088 | 7 | — | 0230-area.js |
| revOpen | 15096 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15115 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15116 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15118 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15123 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15133 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15136 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15149 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15183 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15190 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15198 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15218 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15228 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15232 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15287 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15289 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15427 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15454 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15534 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15678 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15710 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15723 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15739 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15740 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15742 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15754 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15767 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15774 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15778 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15789 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15995 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16012 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16178 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16196 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16199 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16223 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16243 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16250 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16275 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16288 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16354 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16468 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16503 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16516 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16545 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16567 | 1 | — | 0260-volume.js |
| shapeTo3d | 16569 | 7 | — | 0260-volume.js |
| buildVolume3d | 16576 | 143 | — | 0260-volume.js |
| volumeAuto | 16721 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16733 | 6 | — | 0260-volume.js |
| drawSphere | 16741 | 25 | — | 0260-volume.js |
| clearVolume | 16767 | 8 | — | 0260-volume.js |
| setVolumeShade | 16777 | 14 | — | 0260-volume.js |
| solidNow | 16799 | 7 | — | 0260-volume.js |
| showSolidValues | 16806 | 17 | — | 0260-volume.js |
| solidRefresh | 16824 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16829 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16836 | 30 | — | 0260-volume.js |
| volumeSetup | 16867 | 10 | — | 0260-volume.js |
| realRegion | 16887 | 9 | — | 0260-volume.js |
| findRealRegion | 16896 | 58 | — | 0260-volume.js |
| signChanges | 16955 | 9 | — | 0260-volume.js |
| polar | 16964 | 1 | — | 0260-volume.js |
| regionExpr | 16967 | 6 | — | 0260-volume.js |
| regionNumeric | 16975 | 10 | — | 0260-volume.js |
| regionDigits | 16986 | 1 | — | 0260-volume.js |
| regionExact | 16992 | 1 | — | 0260-volume.js |
| regionIntegral | 16995 | 9 | — | 0260-volume.js |
| aboutValue | 17005 | 1 | — | 0260-volume.js |
| computeVolume | 17008 | 32 | — | 0260-volume.js |
| encOffer | 17043 | 9 | — | 0260-volume.js |
| computeSurface | 17054 | 64 | — | 0260-volume.js |
| encD | 17141 | 1 | — | 0260-volume.js |
| encGrid | 17143 | 5 | — | 0260-volume.js |
| encParts | 17149 | 22 | — | 0260-volume.js |
| encEdge | 17173 | 14 | — | 0260-volume.js |
| nearSimples | 17188 | 12 | — | 0260-volume.js |
| nearSimple | 17200 | 1 | — | 0260-volume.js |
| shiftSq | 17202 | 1 | — | 0260-volume.js |
| encValues | 17204 | 1 | — | 0260-volume.js |
| encRound | 17206 | 39 | — | 0260-volume.js |
| encRect | 17247 | 33 | — | 0260-volume.js |
| encSum | 17282 | 28 | — | 0260-volume.js |
| encNumeric | 17312 | 6 | — | 0260-volume.js |
| encText | 17319 | 12 | — | 0260-volume.js |
| encExpr | 17333 | 13 | — | 0260-volume.js |
| encIntegral | 17348 | 20 | — | 0260-volume.js |
| encRegion | 17371 | 34 | — | 0260-volume.js |
| computeEnclosed | 17406 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17496 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17497 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17511 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17528 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17530 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17629 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17701 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17718 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17718 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17720 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17727 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17742 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17750 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17756 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17790 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17800 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17811 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17895 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17901 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17919 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17992 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17994 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18003 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18028 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18059 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18125 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18145 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18158 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18169 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18170 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18176 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18226 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18227 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18233 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18257 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18266 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18297 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18304 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18307 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18314 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18332 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18336 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18359 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18366 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18371 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18372 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18552 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18565 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18615 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18623 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18639 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18673 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18691 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18692 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18699 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18705 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18717 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18722 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18737 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18756 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18777 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18827 | 10 | — | 0290-3d-plot-1.js |
| labText | 18838 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18841 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18842 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18853 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18868 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18873 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18892 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18907 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18936 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18938 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18940 | 1 | — | 0290-3d-plot-1.js |
| digits | 18942 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18952 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18956 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18963 | 29 | — | 0290-3d-plot-1.js |
| digText | 18993 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19002 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19004 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19006 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19010 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19022 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19102 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19111 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19127 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19134 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19301 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19328 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19357 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19378 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19390 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19403 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19416 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19476 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19479 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19508 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19586 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19617 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19659 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19705 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19712 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19718 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19727 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19732 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19738 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19739 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19740 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19744 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19745 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19746 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19754 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19806 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19830 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19887 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19917 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19948 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19972 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19979 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20034 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20041 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20252 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20271 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20314 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20317 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20318 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20320 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20324 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20330 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20445 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20493 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20513 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20648 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20661 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20718 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20839 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21004 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21047 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21247 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21268 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21270 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21281 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21300 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21331 | 1 | — | 0310-3d-plot-3.js |
| pp | 21333 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21336 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21343 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21353 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21360 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21398 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21438 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21446 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21453 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21483 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21485 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21492 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21509 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21523 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21598 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21713 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21783 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21812 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21865 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21890 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21949 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21961 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22213 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22217 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23000 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23013 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23034 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23065 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23285 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23286 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23288 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23297 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23298 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23300 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23303 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23304 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23310 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23321 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23322 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23335 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23368 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23380 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23400 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23423 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23447 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23468 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23483 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23503 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23528 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23538 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23561 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23590 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24114 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24120 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24122 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24141 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24199 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24203 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24209 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24217 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24229 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24431 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24434 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24437 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24438 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24439 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24465 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24472 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24484 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24493 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24513 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24536 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24542 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24546 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24565 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24603 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24647 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24681 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24683 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24684 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24690 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24692 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24704 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24717 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24729 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24740 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24759 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24772 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24794 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24801 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24813 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24818 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24863 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24891 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24906 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24943 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25011 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25222 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25247 | 14 | — | 0380-user-definitions.js |
| noteNames | 25262 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25278 | 26 | — | 0380-user-definitions.js |
| renameDef | 25308 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25317 | 1 | — | 0380-user-definitions.js |
| openDefs | 25318 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25465 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25473 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25492 | 9 | — | 0390-exchange-rates.js |
| openRates | 25501 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25535 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25545 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25546 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25555 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25566 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25576 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25620 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25640 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25651 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25664 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25677 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25678 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25713 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25714 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25728 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25752 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25756 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25775 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25783 | 12 | — | 0400-history-search-selection.js |
| selMore | 25795 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25865 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25870 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25881 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25886 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25902 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25911 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25936 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25961 | 12 | — | 0410-memory-keys.js |
| showMemory | 25973 | 6 | — | 0410-memory-keys.js |
| memOp | 25985 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26002 | 3 | — | 0410-memory-keys.js |
| memAdd | 26005 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26055 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26072 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26082 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26088 | 5 | — | 0420-what-is-new.js |
| closeNews | 26095 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26096 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26141 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26164 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26165 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26168 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26179 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26181 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26210 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26220 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26225 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26234 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26284 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26286 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26302 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26311 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26320 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26338 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26360 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26378 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26387 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26404 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26407 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26413 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26422 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26432 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26443 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26466 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26487 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26488 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26502 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26508 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26514 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26529 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26633 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26640 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26668 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26674 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26683 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26690 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26699 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26704 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26709 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26710 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26711 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26720 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26725 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26736 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26743 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26767 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26770 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26787 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26818 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26825 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26828 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26831 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26835 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26846 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26865 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27080 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27098 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27100 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27108 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27111 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27120 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27127 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27134 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27162 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27163 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27167 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27179 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27193 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27255 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27288 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27377 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27390 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27423 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27486 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27488 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27524 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27531 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27533 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27534 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27536 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27536 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27537 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27539 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27541 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27542 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27545 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27549 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27549 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27551 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27552 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27553 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27555 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27557 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27570 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27576 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27579 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27580 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27584 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27645 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27655 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27665 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27768 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27843 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27893 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27966 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28006 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28011 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28017 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28075 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28084 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28105 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28108 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28112 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28158 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28177 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28183 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28189 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28235 | 1 | — | 0450-conversion.js |
| fuelFrom | 28236 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28239 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28258 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28260 | 5 | — | 0460-statistics-1.js |
| statNum | 28266 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28281 | 5 | — | 0460-statistics-1.js |
| statVal | 28290 | 4 | — | 0460-statistics-1.js |
| statPlain | 28301 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28322 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28334 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28345 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28358 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28365 | 4 | — | 0460-statistics-1.js |
| statMedian | 28375 | 1 | — | 0460-statistics-1.js |
| statSum | 28379 | 5 | — | 0460-statistics-1.js |
| statOne | 28385 | 17 | — | 0460-statistics-1.js |
| allSame | 28405 | 1 | — | 0460-statistics-1.js |
| statLine | 28408 | 17 | — | 0460-statistics-1.js |
| statR2 | 28427 | 10 | — | 0460-statistics-1.js |
| statModels | 28438 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28557 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28567 | 14 | — | 0460-statistics-1.js |
| slipKey | 28609 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28611 | 155 | — | 0460-statistics-1.js |
| importDecode | 28781 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28798 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28819 | 7 | — | 0460-statistics-1.js |
| importParse | 28827 | 33 | — | 0460-statistics-1.js |
| importFailText | 28860 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28871 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28886 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28961 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28985 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28991 | 2 | — | 0460-statistics-1.js |
| noteWord | 28994 | 1 | — | 0460-statistics-1.js |
| noteUses | 28996 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29010 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29673 | 9 | — | 0460-statistics-1.js |
| DISTS | 29683 | 7 | — | 0460-statistics-1.js |
| distCheck | 29692 | 7 | — | 0460-statistics-1.js |
| distPdf | 29700 | 14 | — | 0460-statistics-1.js |
| distMoments | 29735 | 7 | — | 0470-statistics-2.js |
| distRange | 29742 | 8 | — | 0470-statistics-2.js |
| distExpr | 29756 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29773 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29816 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29844 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29860 | 8 | — | 0470-statistics-2.js |
| tickNum | 29868 | 1 | — | 0470-statistics-2.js |
| binStep | 29872 | 10 | — | 0470-statistics-2.js |
| statPoly | 29883 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29904 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29906 | 1 | — | 0470-statistics-2.js |
| statsNow | 29912 | 1 | — | 0470-statistics-2.js |
| statsWith | 29916 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29927 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29950 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29964 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30698 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31063 | 1 | — | 0480-tools-1.js |
| toolMatches | 31064 | 6 | — | 0480-tools-1.js |
| toolTexts | 31075 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31088 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31097 | 4 | — | 0480-tools-1.js |
| toolMoment | 31106 | 1 | — | 0480-tools-1.js |
| toolCopy | 31107 | 1 | — | 0480-tools-1.js |
| toolKeep | 31108 | 1 | — | 0480-tools-1.js |
| toolMemo | 31110 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31111 | 1 | — | 0480-tools-1.js |
| itApi | 31112 | 8 | — | 0480-tools-1.js |
| loadCAD | 31121 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31127 | 4 | — | 0480-tools-1.js |
| cadApi | 31131 | 12 | — | 0480-tools-1.js |
| openCAD | 31143 | 4 | — | 0480-tools-1.js |
| pickCad | 31149 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31174 | 8 | — | 0480-tools-1.js |
| cadArrived | 31182 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31209 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31212 | 4 | — | 0480-tools-1.js |
| arApi | 31218 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31225 | 3 | — | 0480-tools-1.js |
| loadTech | 31231 | 4 | — | 0480-tools-1.js |
| jsonOf | 31235 | 1 | — | 0480-tools-1.js |
| techApi | 31236 | 23 | — | 0480-tools-1.js |
| openTech | 31259 | 3 | — | 0480-tools-1.js |
| addToolLine | 31264 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31277 | 1 | — | 0480-tools-1.js |
| itKindOf | 31282 | 15 | — | 0480-tools-1.js |
| itWork | 31297 | 4 | — | 0480-tools-1.js |
| itPreview | 31302 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31311 | 8 | — | 0480-tools-1.js |
| updateItBand | 31322 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31338 | 3 | — | 0480-tools-1.js |
| useTool | 31341 | 11 | — | 0480-tools-1.js |
| toolRow | 31352 | 5 | — | 0480-tools-1.js |
| openTools | 31357 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31400 | 2 | — | 0480-tools-1.js |
| PV | 31403 | 23 | — | 0480-tools-1.js |
| PHYS | 31428 | 144 | — | 0480-tools-1.js |
| sigDigits | 31573 | 8 | — | 0480-tools-1.js |
| sigRound | 31583 | 13 | — | 0480-tools-1.js |
| unitShow | 31597 | 1 | — | 0480-tools-1.js |
| supNum | 31598 | 1 | — | 0480-tools-1.js |
| unitDim | 31601 | 8 | — | 0480-tools-1.js |
| physValue | 31611 | 11 | — | 0480-tools-1.js |
| physParse | 31623 | 6 | — | 0480-tools-1.js |
| physSolve | 31630 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31670 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31869 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31870 | 1 | — | 0480-tools-1.js |
| prRng | 31873 | 5 | — | 0480-tools-1.js |
| prGcd | 31878 | 1 | — | 0480-tools-1.js |
| prQ | 31879 | 1 | — | 0480-tools-1.js |
| prQtext | 31880 | 1 | — | 0480-tools-1.js |
| prPoly | 31883 | 9 | — | 0480-tools-1.js |
| prMake | 31893 | 75 | — | 0480-tools-1.js |
| prSteps | 31969 | 1 | — | 0480-tools-1.js |
| prAsk | 31970 | 6 | — | 0480-tools-1.js |
| prAnswer | 31977 | 8 | — | 0480-tools-1.js |
| prParts | 31986 | 7 | — | 0480-tools-1.js |
| prJudge | 31994 | 23 | — | 0480-tools-1.js |
| prHint | 32018 | 11 | — | 0480-tools-1.js |
| prRedo | 32029 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32030 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32031 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32035 | 2 | — | 0480-tools-1.js |
| prIsIT | 32037 | 1 | — | 0480-tools-1.js |
| prSub | 32038 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32039 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32040 | 76 | — | 0480-tools-1.js |
| prAskIT | 32116 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32142 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32154 | 18 | — | 0480-tools-1.js |
| prHintIT | 32173 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32201 | 32 | — | 0480-tools-1.js |
| itGoName | 32349 | 6 | — | 0490-tools-2.js |
| itGo | 32355 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32360 | 23 | — | 0490-tools-2.js |
| openITIndex | 32383 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32397 | 13 | — | 0490-tools-2.js |
| prPrint | 32410 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32420 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32530 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32614 | 1 | — | 0490-tools-2.js |
| cardOf | 32623 | 1 | — | 0490-tools-2.js |
| levelName | 32624 | 1 | — | 0490-tools-2.js |
| openLearn | 32625 | 30 | — | 0490-tools-2.js |
| cardGraph | 32656 | 34 | — | 0490-tools-2.js |
| cardExample | 32693 | 18 | — | 0490-tools-2.js |
| cardSection | 32711 | 1 | — | 0490-tools-2.js |
| symLearned | 32728 | 1 | — | 0490-tools-2.js |
| symDictInto | 32729 | 26 | — | 0490-tools-2.js |
| symExample | 32757 | 5 | — | 0490-tools-2.js |
| symSlider | 32763 | 25 | — | 0490-tools-2.js |
| openSymCard | 32789 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32816 | 33 | — | 0490-tools-2.js |
| openCard | 32850 | 34 | — | 0490-tools-2.js |
| autoArgs | 32885 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32895 | 27 | — | 0490-tools-2.js |
| keyWhere | 32926 | 8 | — | 0490-tools-2.js |
| howShown | 32934 | 1 | — | 0490-tools-2.js |
| howGo | 32935 | 1 | — | 0490-tools-2.js |
| howRow | 32936 | 9 | — | 0490-tools-2.js |
| cardForLine | 32946 | 24 | — | 0490-tools-2.js |
| cardKeys | 32971 | 1 | — | 0490-tools-2.js |
| cardHow | 32976 | 7 | — | 0490-tools-2.js |
| lsE | 32984 | 1 | — | 0490-tools-2.js |
| lsS | 32985 | 1 | — | 0490-tools-2.js |
| lessonFill | 32996 | 10 | — | 0490-tools-2.js |
| prHow | 33007 | 1 | — | 0490-tools-2.js |
| unitSheet | 33010 | 10 | — | 0490-tools-2.js |
| newestLine | 33023 | 1 | — | 0490-tools-2.js |
| openToolId | 33024 | 1 | — | 0490-tools-2.js |
| open3dTry | 33025 | 7 | — | 0490-tools-2.js |
| needLine | 33032 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33033 | 36 | — | 0490-tools-2.js |
| openAppCard | 33069 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33088 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33093 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33101 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33113 | 8 | — | 0500-lists.js |
| openLists | 33121 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33131 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33190 | 2 | — | 0510-result-actions.js |
| copyActs | 33192 | 1 | — | 0510-result-actions.js |
| valueSheet | 33193 | 6 | — | 0510-result-actions.js |
| resultSheet | 33201 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33215 | 7 | — | 0510-result-actions.js |
| keepResult | 33227 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33394 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33596 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33632 | 10 | — | 0520-settings.js |
| fitBar | 33646 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33657 | 10 | — | 0520-settings.js |
| precisionSheet | 33668 | 14 | — | 0520-settings.js |
| cycle | 33682 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33708 | 5 | — | 0530-about.js |
| shareApp | 33714 | 6 | — | 0530-about.js |
| sendFeedback | 33722 | 9 | — | 0530-about.js |
| openAbout | 33731 | 51 | — | 0530-about.js |
| loadLicenses | 33783 | 10 | — | 0530-about.js |
| openLicenses | 33793 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33823 | 1 | — | 0540-pro.js |
| proPrompt | 33829 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33866 | 5 | — | 0540-pro.js |
| openTerms | 33874 | 1 | — | 0540-pro.js |
| cautionLine | 33880 | 4 | — | 0540-pro.js |
| joinSentences | 33885 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33890 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33902 | 1 | — | 0540-pro.js |
| PRO_LINE | 33904 | 24 | — | 0540-pro.js |
| PRO_INFO | 33929 | 32 | — | 0540-pro.js |
| proFeatures | 33965 | 7 | — | 0540-pro.js |
| proIco | 33995 | 6 | — | 0540-pro.js |
| freeFeatures | 34002 | 6 | — | 0540-pro.js |
| openPro | 34008 | 7 | — | 0540-pro.js |
| proStrip | 34019 | 18 | — | 0540-pro.js |
| fillPro | 34037 | 78 | — | 0540-pro.js |
| buyPro | 34115 | 4 | — | 0540-pro.js |
| restorePro | 34119 | 5 | — | 0540-pro.js |
| proChanged | 34125 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34141 | 30 | — | 0550-export.js |
| plainNumber | 34176 | 10 | — | 0550-export.js |
| clearHistImport | 34194 | 4 | histImport | 0550-export.js |
| importHistory | 34198 | 6 | histImport | 0550-export.js |
| csvContext | 34219 | 6 | — | 0550-export.js |
| readContext | 34225 | 13 | — | 0550-export.js |
| mapSnapshot | 34238 | 1 | — | 0550-export.js |
| fitFormOk | 34243 | 1 | — | 0550-export.js |
| histArith | 34249 | 28 | — | 0550-export.js |
| histValueOk | 34277 | 1 | — | 0550-export.js |
| histDec | 34285 | 1 | — | 0550-export.js |
| histKindCell | 34293 | 1 | — | 0550-export.js |
| histValueCell | 34300 | 1 | — | 0550-export.js |
| histSolFits | 34303 | 9 | — | 0550-export.js |
| histValueFits | 34315 | 21 | — | 0550-export.js |
| histToolFromFile | 34340 | 15 | — | 0550-export.js |
| histKeyExpr | 34356 | 1 | — | 0550-export.js |
| histFromComma | 34358 | 7 | — | 0550-export.js |
| histFromFile | 34369 | 6 | — | 0550-export.js |
| histExprFromFile | 34378 | 4 | — | 0550-export.js |
| histMinute | 34384 | 1 | — | 0550-export.js |
| histFileSame | 34397 | 23 | — | 0550-export.js |
| histAnswerKey | 34423 | 6 | — | 0550-export.js |
| histSameLine | 34432 | 2 | — | 0550-export.js |
| renumberRead | 34438 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34453 | 6 | — | 0550-export.js |
| parseHistoryFile | 34460 | 91 | — | 0550-export.js |
| histCsvKey | 34576 | 1 | — | 0550-export.js |
| readHistoryFile | 34585 | 85 | histPinned | 0550-export.js |
| historyFileText | 34674 | 1 | — | 0550-export.js |
| exportHistory | 34677 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34708 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34713 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34721 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34731 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34737 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34746 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34764 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34794 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34817 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34824 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34859 | 7 | — | 0570-back-pause.js |
| resetKeys | 34870 | 5 | — | 0570-back-pause.js |
| resetSheet | 34875 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34900 | 12 | — | 0570-back-pause.js |
| undoReady | 34914 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34918 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34920 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34923 | 7 | — | 0570-back-pause.js |
| resetAll | 34930 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34960 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34966 | 10 | — | 0570-back-pause.js |
| resetUndo | 34976 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35036 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35045 | 4 | — | 0570-back-pause.js |
| plainObj | 35049 | 1 | — | 0570-back-pause.js |
| keptInner | 35051 | 1 | — | 0570-back-pause.js |
| nameOk | 35053 | 1 | — | 0570-back-pause.js |
| textOk | 35054 | 1 | — | 0570-back-pause.js |
| defVarOk | 35055 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35056 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35059 | 2 | — | 0570-back-pause.js |
| backupValue | 35062 | 53 | — | 0570-back-pause.js |
| backupCheck | 35118 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35167 | 4 | — | 0570-back-pause.js |
| utf8Size | 35192 | 10 | — | 0570-back-pause.js |
| megabytes | 35202 | 1 | — | 0570-back-pause.js |
| groupedInt | 35203 | 1 | — | 0570-back-pause.js |
| backupOver | 35205 | 35 | — | 0570-back-pause.js |
| backupData | 35241 | 23 | — | 0570-back-pause.js |
| backupExport | 35264 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35301 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35315 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35333 | 13 | — | 0570-back-pause.js |
| backupArrived | 35347 | 7 | — | 0570-back-pause.js |
| backupSheet | 35355 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35385 | 12 | — | 0570-back-pause.js |
| backupApply | 35397 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35445 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35446 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35479 | 3 | — | 0580-boot.js |
| activeSkin | 35482 | 1 | — | 0580-boot.js |
| skinFace | 35484 | 6 | — | 0580-boot.js |
| openSettingAt | 35491 | 8 | — | 0580-boot.js |
| openThemes | 35500 | 5 | — | 0580-boot.js |
| closeSkinTip | 35510 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35511 | 21 | skinTip | 0580-boot.js |
| tellBars | 35535 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35545 | 7 | — | 0580-boot.js |
| addKeyHint | 35553 | 4 | — | 0580-boot.js |
| syncKeyHints | 35557 | 6 | — | 0580-boot.js |
| fitKeyHints | 35565 | 13 | — | 0580-boot.js |
| applyTheme | 35579 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35610 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35634 | 20 | — | 0580-boot.js |
| chooseLanguage | 35657 | 5 | — | 0580-boot.js |
| langAutoLabel | 35663 | 5 | — | 0580-boot.js |
| langAutoNote | 35668 | 1 | — | 0580-boot.js |
| setLanguage | 35669 | 25 | — | 0580-boot.js |
| boot | 35718 | 28 | — | 0580-boot.js |
| startupMark | 35751 | 8 | — | 0580-boot.js |
| startEngine | 35759 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
