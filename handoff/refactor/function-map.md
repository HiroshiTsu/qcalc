# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,924、ページの関数の一番上の関数 1,564、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22276 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30044 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29086 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23649 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22020 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5021 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26949 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25070 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15843 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33477 | 202 | settings | 0520-settings.js |
| openPlot | 13012 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21106 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24288 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31753 | 191 | tools | 0480-tools-1.js |
| openWhole | 8633 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18429 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20100 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19191 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16066 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20898 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30781 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28687 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25377 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31511 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16631 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15588 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10846 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15343 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13689 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20572 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10994 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27179 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10366 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25550 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7787 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25678 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28960 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11872 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35552 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 4998 | 3 | 2 | commit, commitWork |
| stopping | 4998 | 3 | 2 | commit, commitWork |
| skinTip | 35617 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4998 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11334 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11872 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34299 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26394 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| engineName | 33806 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1493 | 2 | 1 | showPreview |
| progEl | 2153 | 2 | 1 | progBand |
| previewTimer | 3043 | 2 | 1 | exprChanged |
| busyTimer | 4998 | 2 | 1 | commitWork |
| flashTimer | 5292 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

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
| progPaint | 2395 | 37 | — | 0080-elements-1.js |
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
| commitWork | 5021 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5286 | 1 | — | 0100-giac-1.js |
| keptStale | 5287 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5289 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5293 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5300 | 40 | kept, tapMarks | 0100-giac-1.js |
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
| referenceParts | 7223 | 1 | — | 0120-giac-3.js |
| referenceText | 7224 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7225 | 1 | — | 0120-giac-3.js |
| lineRefs | 7227 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7228 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7250 | 16 | — | 0120-giac-3.js |
| rowValue | 7271 | 7 | — | 0120-giac-3.js |
| insertText | 7281 | 7 | — | 0120-giac-3.js |
| wrapValue | 7288 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7302 | 7 | — | 0120-giac-3.js |
| roundHowText | 7310 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7316 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7341 | 4 | — | 0120-giac-3.js |
| halfUlp | 7346 | 5 | — | 0120-giac-3.js |
| keptValue | 7358 | 7 | — | 0120-giac-3.js |
| applyUnc | 7367 | 10 | — | 0120-giac-3.js |
| settlePM | 7381 | 1 | — | 0120-giac-3.js |
| settleUnc | 7386 | 21 | — | 0120-giac-3.js |
| pmRight | 7425 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7426 | 1 | — | 0120-giac-3.js |
| lossKind | 7427 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7442 | 1 | — | 0120-giac-3.js |
| lossFound | 7445 | 17 | — | 0120-giac-3.js |
| settleLoss | 7464 | 31 | — | 0120-giac-3.js |
| lossPreview | 7497 | 6 | — | 0120-giac-3.js |
| decParts | 7505 | 6 | — | 0120-giac-3.js |
| sigDigits | 7512 | 1 | — | 0120-giac-3.js |
| roundSig | 7514 | 12 | — | 0120-giac-3.js |
| decAgree | 7527 | 7 | — | 0120-giac-3.js |
| curPrecision | 7535 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7539 | 1 | — | 0120-giac-3.js |
| ansBack | 7555 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7574 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7577 | 1 | — | 0120-giac-3.js |
| bigTried | 7578 | 1 | — | 0120-giac-3.js |
| hpGet | 7579 | 1 | — | 0120-giac-3.js |
| selUnc | 7583 | 5 | — | 0120-giac-3.js |
| lineUsable | 7589 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7591 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7595 | 5 | — | 0120-giac-3.js |
| refApprox | 7601 | 10 | — | 0120-giac-3.js |
| refineRefs | 7615 | 30 | — | 0120-giac-3.js |
| lineAgain | 7650 | 1 | — | 0120-giac-3.js |
| bigExact | 7651 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7693 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7705 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7711 | 4 | — | 0120-giac-3.js |
| insertResult | 7716 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7754 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7763 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7765 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7771 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7772 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7780 | 1 | — | 0120-giac-3.js |
| renderHistory | 7788 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7827 | 4 | — | 0120-giac-3.js |
| drawOlder | 7831 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7846 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7850 | 12 | — | 0120-giac-3.js |
| historyItem | 7863 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7926 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7952 | 16 | — | 0120-giac-3.js |
| oneItems | 7973 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7974 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7975 | 11 | — | 0120-giac-3.js |
| oneLines | 7986 | 14 | — | 0120-giac-3.js |
| edgeFade | 8002 | 6 | — | 0120-giac-3.js |
| fadeSel | 8012 | 1 | — | 0120-giac-3.js |
| fadesIn | 8013 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8026 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8035 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8061 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8112 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8113 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8121 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8155 | 89 | — | 0120-giac-3.js |
| functionOfX | 8247 | 8 | — | 0120-giac-3.js |
| outerParens | 8256 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8275 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8334 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8344 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8354 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8367 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8371 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8383 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8394 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8397 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8417 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8423 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8424 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8431 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8458 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8478 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8591 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8633 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8822 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8887 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8919 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8939 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10051 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10063 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10086 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10089 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10093 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10110 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10111 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10123 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10134 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10196 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10235 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10350 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10392 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10399 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10400 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10413 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10414 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10415 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10421 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10447 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10455 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10521 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10563 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10572 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10581 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10590 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10600 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10614 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10630 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10635 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10647 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10648 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10649 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10651 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10655 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10658 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10669 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10670 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10685 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10700 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10701 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10703 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10738 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10754 | 16 | — | 0150-a-line-of-the.js |
| isAnsNow | 10773 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10774 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10785 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10798 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10832 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10846 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10986 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10995 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11013 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11022 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11043 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11049 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11070 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11076 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11086 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11101 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11133 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11138 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11177 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11196 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11240 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11307 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11315 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11335 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11340 | 14 | — | 0160-examples.js |
| runStarter | 11354 | 6 | nextOpts | 0160-examples.js |
| useExample | 11502 | 5 | — | 0160-examples.js |
| openExamples | 11507 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11541 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11576 | 7 | — | 0170-catalogs.js |
| catName | 11620 | 1 | — | 0170-catalogs.js |
| openCatalog | 11739 | 73 | — | 0170-catalogs.js |
| catalogRow | 11812 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11845 | 11 | — | 0170-catalogs.js |
| useItem | 11856 | 5 | — | 0170-catalogs.js |
| unitText | 11898 | 5 | — | 0170-catalogs.js |
| loadSugData | 11903 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11910 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11938 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11954 | 15 | — | 0170-catalogs.js |
| unitsIn | 11971 | 14 | — | 0170-catalogs.js |
| unitNote | 11985 | 1 | — | 0170-catalogs.js |
| conversionChips | 11987 | 13 | — | 0170-catalogs.js |
| nameChips | 12002 | 40 | — | 0170-catalogs.js |
| unitCategory | 12043 | 4 | — | 0170-catalogs.js |
| showSuggest | 12047 | 11 | — | 0170-catalogs.js |
| applySuggest | 12059 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12080 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12120 | 62 | — | 0170-catalogs.js |
| argContext | 12187 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12205 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12240 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12268 | 1 | — | 0180-plot.js |
| topParts | 12270 | 12 | — | 0180-plot.js |
| topEquals | 12283 | 9 | — | 0180-plot.js |
| lineItems | 12295 | 28 | — | 0180-plot.js |
| equal2dKey | 12327 | 1 | — | 0180-plot.js |
| equal2dFor | 12328 | 9 | — | 0180-plot.js |
| plotItems | 12337 | 7 | — | 0180-plot.js |
| itemDefines | 12347 | 1 | — | 0180-plot.js |
| boxKind | 12361 | 1 | — | 0180-plot.js |
| tRange | 12363 | 1 | — | 0180-plot.js |
| sampleCurve | 12365 | 27 | — | 0180-plot.js |
| marchCells | 12394 | 48 | — | 0180-plot.js |
| gridAxis | 12442 | 1 | — | 0180-plot.js |
| computeImplicit | 12444 | 50 | — | 0180-plot.js |
| implicitWindow | 12495 | 8 | — | 0180-plot.js |
| shownExpr | 12506 | 1 | — | 0180-plot.js |
| setItems | 12507 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12547 | 1 | — | 0190-sliders.js |
| sliderLetters | 12549 | 13 | — | 0190-sliders.js |
| withSliders | 12563 | 4 | — | 0190-sliders.js |
| sliderOf | 12570 | 9 | — | 0190-sliders.js |
| sliderSet | 12579 | 5 | — | 0190-sliders.js |
| sliderNum | 12585 | 5 | — | 0190-sliders.js |
| sliderValues | 12590 | 5 | — | 0190-sliders.js |
| sliderShown | 12595 | 1 | — | 0190-sliders.js |
| sliderBox | 12598 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12724 | 22 | — | 0190-sliders.js |
| sliderGif | 12748 | 39 | — | 0190-sliders.js |
| frameWithBand | 12788 | 12 | — | 0190-sliders.js |
| closedCurve | 12802 | 6 | — | 0190-sliders.js |
| selfCrossings | 12814 | 35 | — | 0190-sliders.js |
| crossesItself | 12849 | 38 | — | 0190-sliders.js |
| overlapShare | 12890 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12926 | 1 | — | 0190-sliders.js |
| curveValue | 12927 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12941 | 23 | — | 0190-sliders.js |
| computeCurves | 12964 | 9 | — | 0190-sliders.js |
| curvesBox | 12974 | 8 | — | 0190-sliders.js |
| drawCurves | 12982 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13002 | 10 | — | 0190-sliders.js |
| openPlot | 13012 | 197 | — | 0190-sliders.js |
| openPlotWith | 13217 | 30 | — | 0190-sliders.js |
| askEngine | 13253 | 4 | — | 0190-sliders.js |
| numValue | 13261 | 4 | — | 0190-sliders.js |
| exactText | 13266 | 4 | — | 0190-sliders.js |
| applyPending | 13271 | 45 | — | 0190-sliders.js |
| compute | 13316 | 92 | — | 0190-sliders.js |
| autoView | 13408 | 50 | — | 0190-sliders.js |
| ctlRoom | 13459 | 4 | — | 0190-sliders.js |
| withoutRoom | 13464 | 5 | — | 0190-sliders.js |
| gifRoom | 13470 | 5 | — | 0190-sliders.js |
| niceStep | 13475 | 6 | — | 0190-sliders.js |
| engineNum | 13482 | 3 | — | 0190-sliders.js |
| fmt | 13486 | 7 | — | 0190-sliders.js |
| gridValues | 13495 | 8 | — | 0190-sliders.js |
| viewOk | 13504 | 4 | — | 0190-sliders.js |
| draw | 13508 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13619 | 27 | — | 0190-sliders.js |
| shortValue | 13648 | 10 | — | 0190-sliders.js |
| zoom | 13658 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13689 | 134 | — | 0190-sliders.js |
| showPoint | 13823 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13849 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13898 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13899 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13904 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13920 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13924 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13925 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13940 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13967 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13977 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13998 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14050 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14054 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14055 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14057 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14066 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14077 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14088 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14099 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14123 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14136 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14157 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14164 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14171 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14190 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14208 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14210 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14223 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14250 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14252 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14257 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14270 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14278 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14280 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14299 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14322 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14328 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14335 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14354 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14380 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14392 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14405 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14412 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14413 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14415 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14416 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14422 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14439 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14466 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14534 | 56 | — | 0230-area.js |
| syncAreaBox | 14591 | 8 | — | 0230-area.js |
| setAreaOpen | 14601 | 11 | — | 0230-area.js |
| revToggled | 14614 | 11 | — | 0230-area.js |
| revFailed | 14633 | 6 | — | 0230-area.js |
| revLit | 14639 | 1 | — | 0230-area.js |
| revTo3d | 14640 | 25 | — | 0230-area.js |
| revHint | 14667 | 5 | — | 0230-area.js |
| revReady | 14674 | 7 | — | 0230-area.js |
| buildShapes | 14685 | 27 | — | 0230-area.js |
| buildShapes2d | 14712 | 1 | — | 0230-area.js |
| drawShape2d | 14715 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14726 | 19 | — | 0230-area.js |
| areaG | 14745 | 1 | — | 0230-area.js |
| areaTyped | 14749 | 1 | — | 0230-area.js |
| areaPairChanged | 14750 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14817 | 16 | — | 0230-area.js |
| findCrossings | 14835 | 32 | — | 0230-area.js |
| niceNumber | 14869 | 14 | — | 0230-area.js |
| short | 14883 | 1 | — | 0230-area.js |
| numberPart | 14885 | 4 | — | 0230-area.js |
| splitRoots | 14890 | 8 | — | 0230-area.js |
| computeArea | 14901 | 10 | — | 0230-area.js |
| areaKey | 14912 | 4 | — | 0230-area.js |
| showAreaMode | 14916 | 7 | — | 0230-area.js |
| setAreaMode | 14923 | 11 | — | 0230-area.js |
| revealArea | 14935 | 9 | — | 0230-area.js |
| computeAreaOnly | 14945 | 72 | — | 0230-area.js |
| numberPartVec | 15017 | 1 | — | 0230-area.js |
| seriesY | 15020 | 11 | — | 0230-area.js |
| drawArea | 15031 | 88 | — | 0230-area.js |
| fmtK | 15120 | 5 | — | 0230-area.js |
| revState | 15126 | 4 | — | 0230-area.js |
| revUndoable | 15130 | 12 | — | 0230-area.js |
| revRestore | 15142 | 7 | — | 0230-area.js |
| revOpen | 15150 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15169 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15170 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15172 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15177 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15187 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15190 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15203 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15237 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15244 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15252 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15272 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15282 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15286 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15341 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15343 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15481 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15508 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15588 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15732 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15764 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15777 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15793 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15794 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15796 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15808 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15821 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15828 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15832 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15843 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16049 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16066 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16232 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16250 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16253 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16277 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16297 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16304 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16329 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16342 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16408 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16522 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16557 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16570 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16600 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16622 | 1 | — | 0260-volume.js |
| shapeTo3d | 16624 | 7 | — | 0260-volume.js |
| buildVolume3d | 16631 | 143 | — | 0260-volume.js |
| volumeAuto | 16776 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16788 | 6 | — | 0260-volume.js |
| drawSphere | 16796 | 25 | — | 0260-volume.js |
| clearVolume | 16822 | 8 | — | 0260-volume.js |
| setVolumeShade | 16832 | 15 | — | 0260-volume.js |
| solidNow | 16855 | 7 | — | 0260-volume.js |
| showSolidValues | 16862 | 17 | — | 0260-volume.js |
| solidRefresh | 16880 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16885 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16892 | 30 | — | 0260-volume.js |
| volumeSetup | 16923 | 10 | — | 0260-volume.js |
| realRegion | 16943 | 9 | — | 0260-volume.js |
| findRealRegion | 16952 | 58 | — | 0260-volume.js |
| signChanges | 17011 | 9 | — | 0260-volume.js |
| polar | 17020 | 1 | — | 0260-volume.js |
| regionExpr | 17023 | 6 | — | 0260-volume.js |
| regionNumeric | 17031 | 10 | — | 0260-volume.js |
| regionDigits | 17042 | 1 | — | 0260-volume.js |
| regionExact | 17048 | 1 | — | 0260-volume.js |
| regionIntegral | 17051 | 9 | — | 0260-volume.js |
| aboutValue | 17061 | 1 | — | 0260-volume.js |
| computeVolume | 17064 | 32 | — | 0260-volume.js |
| encOffer | 17099 | 9 | — | 0260-volume.js |
| computeSurface | 17110 | 64 | — | 0260-volume.js |
| encD | 17197 | 1 | — | 0260-volume.js |
| encGrid | 17199 | 5 | — | 0260-volume.js |
| encParts | 17205 | 22 | — | 0260-volume.js |
| encEdge | 17229 | 14 | — | 0260-volume.js |
| nearSimples | 17244 | 12 | — | 0260-volume.js |
| nearSimple | 17256 | 1 | — | 0260-volume.js |
| shiftSq | 17258 | 1 | — | 0260-volume.js |
| encValues | 17260 | 1 | — | 0260-volume.js |
| encRound | 17262 | 39 | — | 0260-volume.js |
| encRect | 17303 | 33 | — | 0260-volume.js |
| encSum | 17338 | 28 | — | 0260-volume.js |
| encNumeric | 17368 | 6 | — | 0260-volume.js |
| encText | 17375 | 12 | — | 0260-volume.js |
| encExpr | 17389 | 13 | — | 0260-volume.js |
| encIntegral | 17404 | 20 | — | 0260-volume.js |
| encRegion | 17427 | 34 | — | 0260-volume.js |
| computeEnclosed | 17462 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17552 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17553 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17567 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17584 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17586 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17685 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17757 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17774 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17774 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17776 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17783 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17798 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17806 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17812 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17846 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17856 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17868 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17952 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17958 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17976 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18049 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18051 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18060 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18085 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18116 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18182 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18202 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18215 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18226 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18227 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18233 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18283 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18284 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18290 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18314 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18323 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18354 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18361 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18364 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18371 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18389 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18393 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18416 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18423 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18428 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18429 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18609 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18622 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18672 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18680 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18696 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18730 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18748 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18749 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18756 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18762 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18774 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18779 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18794 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18813 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18834 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18884 | 10 | — | 0290-3d-plot-1.js |
| labText | 18895 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18898 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18899 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18910 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18925 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18930 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18949 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18964 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18993 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18995 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18997 | 1 | — | 0290-3d-plot-1.js |
| digits | 18999 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19009 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19013 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19020 | 29 | — | 0290-3d-plot-1.js |
| digText | 19050 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19059 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19061 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19063 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19067 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19079 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19159 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19168 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19184 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19191 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19360 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19387 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19416 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19437 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19449 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19462 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19475 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19535 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19538 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19567 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19645 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19676 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19718 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19764 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19771 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19777 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19786 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19791 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19797 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19798 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19799 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19803 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19804 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19805 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19813 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19865 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19889 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19946 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19976 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20007 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20031 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20038 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20093 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20100 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20311 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20330 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20373 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20376 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20377 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20379 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20383 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20389 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20504 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20552 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20572 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20707 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20720 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20777 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20898 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21063 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21106 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21306 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21327 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21329 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21340 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21359 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21390 | 1 | — | 0310-3d-plot-3.js |
| pp | 21392 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21395 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21402 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21412 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21419 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21457 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21497 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21505 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21512 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21542 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21544 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21551 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21568 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21582 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21657 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21772 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21842 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21871 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21924 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21949 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22008 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22020 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22272 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22276 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23059 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23072 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23093 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23124 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23344 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23345 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23347 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23356 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23357 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23359 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23362 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23363 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23369 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23380 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23381 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23394 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23427 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23439 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23459 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23482 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23506 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23527 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23542 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23562 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23587 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23597 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23620 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23649 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24173 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24179 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24181 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24200 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24258 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24262 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24268 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24276 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24288 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24490 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24493 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24496 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24497 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24498 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24524 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24531 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24543 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24552 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24572 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24595 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24601 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24605 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24624 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24662 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24706 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24740 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24742 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24743 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24749 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24751 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24763 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24776 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24788 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24799 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24818 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24831 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24853 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24860 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24872 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24877 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24922 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24950 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24965 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25002 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25070 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25281 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25306 | 14 | — | 0380-user-definitions.js |
| noteNames | 25321 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25337 | 26 | — | 0380-user-definitions.js |
| renameDef | 25367 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25376 | 1 | — | 0380-user-definitions.js |
| openDefs | 25377 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25524 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25532 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25551 | 9 | — | 0390-exchange-rates.js |
| openRates | 25560 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25594 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25604 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25605 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25614 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25625 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25635 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25679 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25699 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25710 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25723 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25736 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25737 | 28 | — | 0400-history-search-selection.js |
| selKey | 25770 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25771 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25795 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25820 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25828 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25856 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25864 | 12 | — | 0400-history-search-selection.js |
| selMore | 25876 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25949 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25954 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25965 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25970 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25986 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25995 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26020 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26045 | 12 | — | 0410-memory-keys.js |
| showMemory | 26057 | 6 | — | 0410-memory-keys.js |
| memOp | 26069 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26086 | 3 | — | 0410-memory-keys.js |
| memAdd | 26089 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26139 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26156 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26166 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26172 | 5 | — | 0420-what-is-new.js |
| closeNews | 26179 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26180 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26225 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26248 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26249 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26252 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26263 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26265 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26294 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26304 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26309 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26318 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26368 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26370 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26386 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26395 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26404 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26422 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26444 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26462 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26471 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26488 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26491 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26497 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26506 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26516 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26527 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26550 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26571 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26572 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26586 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26592 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26598 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26613 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26717 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26724 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26752 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26758 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26767 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26774 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26783 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26788 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26793 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26794 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26795 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26804 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26809 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26820 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26827 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26851 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26854 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26871 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26902 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26909 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26912 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26915 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26919 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26930 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26949 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27164 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27182 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27184 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27192 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27195 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27204 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27211 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27218 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27246 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27247 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27251 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27263 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27277 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27339 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27372 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27461 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27474 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27507 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27570 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27572 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27608 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27615 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27617 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27618 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27620 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27620 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27621 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27623 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27625 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27626 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27629 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27633 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27633 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27635 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27636 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27637 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27639 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27641 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27654 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27660 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27663 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27664 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27668 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27729 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27739 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27749 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27852 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27927 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27977 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28050 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28090 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28095 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28101 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28159 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28168 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28189 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28190 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28196 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28242 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28261 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28267 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28273 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28319 | 1 | — | 0450-conversion.js |
| fuelFrom | 28320 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28323 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28342 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28344 | 5 | — | 0460-statistics-1.js |
| statNum | 28350 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28365 | 5 | — | 0460-statistics-1.js |
| statVal | 28374 | 4 | — | 0460-statistics-1.js |
| statPlain | 28386 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28397 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28409 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28421 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28434 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28441 | 4 | — | 0460-statistics-1.js |
| statMedian | 28451 | 1 | — | 0460-statistics-1.js |
| statSum | 28455 | 5 | — | 0460-statistics-1.js |
| statOne | 28461 | 17 | — | 0460-statistics-1.js |
| allSame | 28481 | 1 | — | 0460-statistics-1.js |
| statLine | 28484 | 17 | — | 0460-statistics-1.js |
| statR2 | 28503 | 10 | — | 0460-statistics-1.js |
| statModels | 28514 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28633 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28643 | 14 | — | 0460-statistics-1.js |
| slipKey | 28685 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28687 | 155 | — | 0460-statistics-1.js |
| importDecode | 28857 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28874 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28895 | 7 | — | 0460-statistics-1.js |
| importParse | 28903 | 33 | — | 0460-statistics-1.js |
| importFailText | 28936 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28947 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28962 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29037 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29061 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29067 | 2 | — | 0460-statistics-1.js |
| noteWord | 29070 | 1 | — | 0460-statistics-1.js |
| noteUses | 29072 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29086 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29749 | 9 | — | 0460-statistics-1.js |
| DISTS | 29759 | 7 | — | 0460-statistics-1.js |
| distCheck | 29768 | 7 | — | 0460-statistics-1.js |
| distPdf | 29776 | 14 | — | 0460-statistics-1.js |
| distMoments | 29811 | 7 | — | 0470-statistics-2.js |
| distRange | 29818 | 8 | — | 0470-statistics-2.js |
| distExpr | 29832 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29849 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29892 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29920 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29936 | 8 | — | 0470-statistics-2.js |
| tickNum | 29944 | 1 | — | 0470-statistics-2.js |
| binStep | 29948 | 10 | — | 0470-statistics-2.js |
| statPoly | 29959 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29980 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29982 | 1 | — | 0470-statistics-2.js |
| statsNow | 29988 | 1 | — | 0470-statistics-2.js |
| statsWith | 29995 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30007 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30030 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30044 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30781 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31146 | 1 | — | 0480-tools-1.js |
| toolMatches | 31147 | 6 | — | 0480-tools-1.js |
| toolTexts | 31158 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31171 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31180 | 4 | — | 0480-tools-1.js |
| toolMoment | 31189 | 1 | — | 0480-tools-1.js |
| toolCopy | 31190 | 1 | — | 0480-tools-1.js |
| toolKeep | 31191 | 1 | — | 0480-tools-1.js |
| toolMemo | 31193 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31194 | 1 | — | 0480-tools-1.js |
| itApi | 31195 | 8 | — | 0480-tools-1.js |
| loadCAD | 31204 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31210 | 4 | — | 0480-tools-1.js |
| cadApi | 31214 | 12 | — | 0480-tools-1.js |
| openCAD | 31226 | 4 | — | 0480-tools-1.js |
| pickCad | 31232 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31257 | 8 | — | 0480-tools-1.js |
| cadArrived | 31265 | 26 | — | 0480-tools-1.js |
| loadAR | 31292 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31295 | 4 | — | 0480-tools-1.js |
| arApi | 31301 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31308 | 3 | — | 0480-tools-1.js |
| loadTech | 31314 | 4 | — | 0480-tools-1.js |
| jsonOf | 31318 | 1 | — | 0480-tools-1.js |
| techApi | 31319 | 23 | — | 0480-tools-1.js |
| openTech | 31342 | 3 | — | 0480-tools-1.js |
| addToolLine | 31347 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31360 | 1 | — | 0480-tools-1.js |
| itKindOf | 31365 | 15 | — | 0480-tools-1.js |
| itWork | 31380 | 4 | — | 0480-tools-1.js |
| itPreview | 31385 | 8 | — | 0480-tools-1.js |
| itCommit | 31394 | 8 | — | 0480-tools-1.js |
| updateItBand | 31405 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31421 | 3 | — | 0480-tools-1.js |
| useTool | 31424 | 11 | — | 0480-tools-1.js |
| toolRow | 31435 | 5 | — | 0480-tools-1.js |
| openTools | 31440 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31483 | 2 | — | 0480-tools-1.js |
| PV | 31486 | 23 | — | 0480-tools-1.js |
| PHYS | 31511 | 144 | — | 0480-tools-1.js |
| sigDigits | 31656 | 8 | — | 0480-tools-1.js |
| sigRound | 31666 | 13 | — | 0480-tools-1.js |
| unitShow | 31680 | 1 | — | 0480-tools-1.js |
| supNum | 31681 | 1 | — | 0480-tools-1.js |
| unitDim | 31684 | 8 | — | 0480-tools-1.js |
| physValue | 31694 | 11 | — | 0480-tools-1.js |
| physParse | 31706 | 6 | — | 0480-tools-1.js |
| physSolve | 31713 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31753 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31952 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31953 | 1 | — | 0480-tools-1.js |
| prRng | 31956 | 5 | — | 0480-tools-1.js |
| prGcd | 31961 | 1 | — | 0480-tools-1.js |
| prQ | 31962 | 1 | — | 0480-tools-1.js |
| prQtext | 31963 | 1 | — | 0480-tools-1.js |
| prPoly | 31966 | 9 | — | 0480-tools-1.js |
| prMake | 31976 | 75 | — | 0480-tools-1.js |
| prSteps | 32052 | 1 | — | 0480-tools-1.js |
| prAsk | 32053 | 6 | — | 0480-tools-1.js |
| prAnswer | 32060 | 8 | — | 0480-tools-1.js |
| prParts | 32069 | 7 | — | 0480-tools-1.js |
| prJudge | 32077 | 23 | — | 0480-tools-1.js |
| prHint | 32101 | 11 | — | 0480-tools-1.js |
| prRedo | 32112 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32113 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32114 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32118 | 2 | — | 0480-tools-1.js |
| prIsIT | 32120 | 1 | — | 0480-tools-1.js |
| prSub | 32121 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32122 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32123 | 76 | — | 0480-tools-1.js |
| prAskIT | 32199 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32225 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32237 | 18 | — | 0480-tools-1.js |
| prHintIT | 32256 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32284 | 32 | — | 0480-tools-1.js |
| itGoName | 32432 | 6 | — | 0490-tools-2.js |
| itGo | 32438 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32443 | 23 | — | 0490-tools-2.js |
| openITIndex | 32466 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32480 | 13 | — | 0490-tools-2.js |
| prPrint | 32493 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32503 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32613 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32697 | 1 | — | 0490-tools-2.js |
| cardOf | 32706 | 1 | — | 0490-tools-2.js |
| levelName | 32707 | 1 | — | 0490-tools-2.js |
| openLearn | 32708 | 30 | — | 0490-tools-2.js |
| cardGraph | 32739 | 34 | — | 0490-tools-2.js |
| cardExample | 32776 | 18 | — | 0490-tools-2.js |
| cardSection | 32794 | 1 | — | 0490-tools-2.js |
| symLearned | 32811 | 1 | — | 0490-tools-2.js |
| symDictInto | 32812 | 26 | — | 0490-tools-2.js |
| symExample | 32840 | 5 | — | 0490-tools-2.js |
| symSlider | 32846 | 25 | — | 0490-tools-2.js |
| openSymCard | 32872 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32899 | 33 | — | 0490-tools-2.js |
| openCard | 32933 | 34 | — | 0490-tools-2.js |
| autoArgs | 32968 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32978 | 27 | — | 0490-tools-2.js |
| keyWhere | 33009 | 8 | — | 0490-tools-2.js |
| howShown | 33017 | 1 | — | 0490-tools-2.js |
| howGo | 33018 | 1 | — | 0490-tools-2.js |
| howRow | 33019 | 9 | — | 0490-tools-2.js |
| cardForLine | 33029 | 24 | — | 0490-tools-2.js |
| cardKeys | 33054 | 1 | — | 0490-tools-2.js |
| cardHow | 33059 | 7 | — | 0490-tools-2.js |
| lsE | 33067 | 1 | — | 0490-tools-2.js |
| lsS | 33068 | 1 | — | 0490-tools-2.js |
| lessonFill | 33079 | 10 | — | 0490-tools-2.js |
| prHow | 33090 | 1 | — | 0490-tools-2.js |
| unitSheet | 33093 | 10 | — | 0490-tools-2.js |
| newestLine | 33106 | 1 | — | 0490-tools-2.js |
| openToolId | 33107 | 1 | — | 0490-tools-2.js |
| open3dTry | 33108 | 7 | — | 0490-tools-2.js |
| needLine | 33115 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33116 | 36 | — | 0490-tools-2.js |
| openAppCard | 33152 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33171 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33176 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33184 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33196 | 8 | — | 0500-lists.js |
| openLists | 33204 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33214 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33273 | 2 | — | 0510-result-actions.js |
| copyActs | 33275 | 1 | — | 0510-result-actions.js |
| valueSheet | 33276 | 6 | — | 0510-result-actions.js |
| resultSheet | 33284 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33298 | 7 | — | 0510-result-actions.js |
| keepResult | 33310 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33477 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33679 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33715 | 10 | — | 0520-settings.js |
| fitBar | 33731 | 8 | — | 0520-settings.js |
| fitEntry | 33749 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33765 | 10 | — | 0520-settings.js |
| precisionSheet | 33776 | 14 | — | 0520-settings.js |
| cycle | 33790 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33816 | 5 | — | 0530-about.js |
| shareApp | 33822 | 6 | — | 0530-about.js |
| sendFeedback | 33830 | 9 | — | 0530-about.js |
| openAbout | 33839 | 51 | — | 0530-about.js |
| loadLicenses | 33891 | 10 | — | 0530-about.js |
| openLicenses | 33901 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33931 | 1 | — | 0540-pro.js |
| proPrompt | 33937 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33974 | 5 | — | 0540-pro.js |
| openTerms | 33982 | 1 | — | 0540-pro.js |
| cautionLine | 33988 | 4 | — | 0540-pro.js |
| joinSentences | 33993 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33998 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34010 | 1 | — | 0540-pro.js |
| PRO_LINE | 34012 | 24 | — | 0540-pro.js |
| PRO_INFO | 34037 | 32 | — | 0540-pro.js |
| proFeatures | 34073 | 7 | — | 0540-pro.js |
| proIco | 34103 | 6 | — | 0540-pro.js |
| freeFeatures | 34110 | 6 | — | 0540-pro.js |
| openPro | 34116 | 7 | — | 0540-pro.js |
| proStrip | 34127 | 18 | — | 0540-pro.js |
| fillPro | 34145 | 78 | — | 0540-pro.js |
| buyPro | 34223 | 4 | — | 0540-pro.js |
| restorePro | 34227 | 5 | — | 0540-pro.js |
| proChanged | 34233 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34249 | 30 | — | 0550-export.js |
| plainNumber | 34284 | 10 | — | 0550-export.js |
| clearHistImport | 34302 | 4 | histImport | 0550-export.js |
| importHistory | 34306 | 6 | histImport | 0550-export.js |
| csvContext | 34327 | 6 | — | 0550-export.js |
| readContext | 34333 | 13 | — | 0550-export.js |
| mapSnapshot | 34346 | 1 | — | 0550-export.js |
| fitFormOk | 34351 | 1 | — | 0550-export.js |
| histArith | 34357 | 28 | — | 0550-export.js |
| histValueOk | 34385 | 1 | — | 0550-export.js |
| histDec | 34393 | 1 | — | 0550-export.js |
| histKindCell | 34401 | 1 | — | 0550-export.js |
| histValueCell | 34408 | 1 | — | 0550-export.js |
| histSolFits | 34411 | 9 | — | 0550-export.js |
| histValueFits | 34423 | 21 | — | 0550-export.js |
| histToolFromFile | 34448 | 15 | — | 0550-export.js |
| histKeyExpr | 34464 | 1 | — | 0550-export.js |
| histFromComma | 34466 | 7 | — | 0550-export.js |
| histFromFile | 34477 | 6 | — | 0550-export.js |
| histExprFromFile | 34486 | 4 | — | 0550-export.js |
| histMinute | 34492 | 1 | — | 0550-export.js |
| histFileSame | 34505 | 23 | — | 0550-export.js |
| histAnswerKey | 34531 | 6 | — | 0550-export.js |
| histSameLine | 34540 | 2 | — | 0550-export.js |
| renumberRead | 34546 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34561 | 6 | — | 0550-export.js |
| parseHistoryFile | 34568 | 91 | — | 0550-export.js |
| histCsvKey | 34684 | 1 | — | 0550-export.js |
| readHistoryFile | 34693 | 85 | histPinned | 0550-export.js |
| historyFileText | 34782 | 1 | — | 0550-export.js |
| exportHistory | 34785 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34816 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34821 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34829 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34839 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34845 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34854 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34872 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34902 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34925 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34932 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34967 | 7 | — | 0570-back-pause.js |
| resetKeys | 34978 | 5 | — | 0570-back-pause.js |
| resetSheet | 34983 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35008 | 12 | — | 0570-back-pause.js |
| undoReady | 35022 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35026 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35028 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35031 | 7 | — | 0570-back-pause.js |
| resetAll | 35038 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35068 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35074 | 10 | — | 0570-back-pause.js |
| resetUndo | 35084 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35144 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35153 | 4 | — | 0570-back-pause.js |
| plainObj | 35157 | 1 | — | 0570-back-pause.js |
| keptInner | 35159 | 1 | — | 0570-back-pause.js |
| nameOk | 35161 | 1 | — | 0570-back-pause.js |
| textOk | 35162 | 1 | — | 0570-back-pause.js |
| defVarOk | 35163 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35164 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35167 | 2 | — | 0570-back-pause.js |
| backupValue | 35170 | 53 | — | 0570-back-pause.js |
| backupCheck | 35226 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35275 | 4 | — | 0570-back-pause.js |
| utf8Size | 35300 | 10 | — | 0570-back-pause.js |
| megabytes | 35310 | 1 | — | 0570-back-pause.js |
| groupedInt | 35311 | 1 | — | 0570-back-pause.js |
| backupOver | 35313 | 35 | — | 0570-back-pause.js |
| backupData | 35349 | 23 | — | 0570-back-pause.js |
| backupExport | 35372 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35409 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35423 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35441 | 13 | — | 0570-back-pause.js |
| backupArrived | 35455 | 7 | — | 0570-back-pause.js |
| backupSheet | 35463 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35493 | 12 | — | 0570-back-pause.js |
| backupApply | 35505 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35553 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35554 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35587 | 3 | — | 0580-boot.js |
| activeSkin | 35590 | 1 | — | 0580-boot.js |
| skinFace | 35592 | 6 | — | 0580-boot.js |
| openSettingAt | 35599 | 8 | — | 0580-boot.js |
| openThemes | 35608 | 5 | — | 0580-boot.js |
| closeSkinTip | 35618 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35619 | 21 | skinTip | 0580-boot.js |
| tellBars | 35643 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35653 | 7 | — | 0580-boot.js |
| addKeyHint | 35661 | 4 | — | 0580-boot.js |
| syncKeyHints | 35665 | 6 | — | 0580-boot.js |
| fitKeyHints | 35673 | 13 | — | 0580-boot.js |
| applyTheme | 35687 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35718 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35742 | 20 | — | 0580-boot.js |
| chooseLanguage | 35765 | 5 | — | 0580-boot.js |
| langAutoLabel | 35771 | 5 | — | 0580-boot.js |
| langAutoNote | 35776 | 1 | — | 0580-boot.js |
| setLanguage | 35777 | 25 | — | 0580-boot.js |
| boot | 35826 | 28 | — | 0580-boot.js |
| startupMark | 35859 | 8 | — | 0580-boot.js |
| startEngine | 35867 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
