# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,916、ページの関数の一番上の関数 1,565、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22277 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30042 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29084 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23650 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22021 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5023 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26947 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25071 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15844 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33475 | 202 | settings | 0520-settings.js |
| openPlot | 13013 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21107 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24289 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31751 | 191 | tools | 0480-tools-1.js |
| openWhole | 8635 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18430 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20101 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19192 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16067 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20899 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30779 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28685 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25378 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31509 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16632 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15589 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10848 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15344 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13690 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20573 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10996 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27177 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10368 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25551 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7789 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25679 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28958 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11873 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35544 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5000 | 3 | 2 | commit, commitWork |
| stopping | 5000 | 3 | 2 | commit, commitWork |
| skinTip | 35609 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5000 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11335 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11873 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34291 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26392 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| engineName | 33804 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1493 | 2 | 1 | showPreview |
| progEl | 2153 | 2 | 1 | progBand |
| previewTimer | 3043 | 2 | 1 | exprChanged |
| busyTimer | 5000 | 2 | 1 | commitWork |
| flashTimer | 5294 | 2 | 1 | flashRecorded |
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
| inputNotes | 3209 | 80 | — | 0090-elements-2.js |
| withNotes | 3290 | 10 | — | 0090-elements-2.js |
| previewFor | 3302 | 25 | — | 0090-elements-2.js |
| runPreview | 3327 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3364 | 16 | — | 0090-elements-2.js |
| shownText | 3381 | 6 | — | 0090-elements-2.js |
| displayResult | 3387 | 6 | — | 0090-elements-2.js |
| copyResultText | 3395 | 5 | — | 0090-elements-2.js |
| latexOf | 3403 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3437 | 20 | — | 0090-elements-2.js |
| ungroupText | 3459 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3465 | 4 | — | 0090-elements-2.js |
| resultText | 3469 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3480 | 40 | — | 0090-elements-2.js |
| supText | 3533 | 1 | — | 0090-elements-2.js |
| topApprox | 3535 | 13 | — | 0090-elements-2.js |
| resultLines | 3549 | 7 | — | 0090-elements-2.js |
| hasUnits | 3557 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3562 | 7 | — | 0090-elements-2.js |
| numberNodes | 3572 | 41 | — | 0090-elements-2.js |
| plainInto | 3614 | 13 | — | 0090-elements-2.js |
| groupText | 3633 | 14 | — | 0090-elements-2.js |
| mathWords | 3651 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3715 | 8 | — | 0090-elements-2.js |
| mjLoad | 3729 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3749 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3786 | 7 | — | 0090-elements-2.js |
| showResult | 3793 | 20 | — | 0090-elements-2.js |
| fitLines | 3815 | 27 | — | 0090-elements-2.js |
| mathResult | 3848 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3988 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3989 | 6 | — | 0090-elements-2.js |
| endsOpen | 3996 | 1 | — | 0090-elements-2.js |
| localMessage | 3997 | 13 | — | 0090-elements-2.js |
| sayable | 4018 | 1 | — | 0090-elements-2.js |
| POLE | 4019 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4020 | 1 | — | 0090-elements-2.js |
| typedCall | 4022 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4033 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4046 | 1 | — | 0100-giac-1.js |
| casKind | 4047 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4066 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4078 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4088 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4098 | 10 | — | 0100-giac-1.js |
| casHint | 4109 | 13 | — | 0100-giac-1.js |
| casLoad | 4125 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4129 | 9 | — | 0100-giac-1.js |
| casFailText | 4140 | 1 | — | 0100-giac-1.js |
| casPlain | 4147 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4148 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4153 | 6 | — | 0100-giac-1.js |
| casSame | 4161 | 5 | — | 0100-giac-1.js |
| casNum | 4182 | 6 | — | 0100-giac-1.js |
| casClose | 4190 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4195 | 1 | — | 0100-giac-1.js |
| listOf | 4196 | 1 | — | 0100-giac-1.js |
| casCheck | 4197 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4305 | 5 | — | 0100-giac-1.js |
| casDefinite | 4315 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4367 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4399 | 23 | — | 0100-giac-1.js |
| topSplit | 4423 | 9 | — | 0100-giac-1.js |
| casAngled | 4438 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4444 | 12 | — | 0100-giac-1.js |
| casTry | 4456 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4591 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4610 | 65 | — | 0100-giac-1.js |
| topArgs | 4676 | 10 | — | 0100-giac-1.js |
| engineForm | 4690 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4691 | 77 | — | 0100-giac-1.js |
| exactAgain | 4779 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4790 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4827 | 15 | — | 0100-giac-1.js |
| quantityName | 4842 | 1 | — | 0100-giac-1.js |
| dimText | 4844 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4856 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4861 | 25 | — | 0100-giac-1.js |
| showPreview | 4894 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4906 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4907 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4908 | 36 | — | 0100-giac-1.js |
| inchHint | 4947 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4958 | 1 | — | 0100-giac-1.js |
| symbolNote | 4961 | 20 | — | 0100-giac-1.js |
| inchNote | 4981 | 11 | — | 0100-giac-1.js |
| cutMessage | 4993 | 6 | — | 0100-giac-1.js |
| commit | 5011 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5023 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5288 | 1 | — | 0100-giac-1.js |
| keptStale | 5289 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5291 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5295 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5302 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5346 | 19 | — | 0100-giac-1.js |
| releaseKept | 5367 | 31 | kept | 0100-giac-1.js |
| keptCut | 5403 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5451 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5474 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5484 | 16 | — | 0100-giac-1.js |
| definitionMade | 5500 | 27 | — | 0100-giac-1.js |
| setInput | 5527 | 8 | — | 0100-giac-1.js |
| ansResolved | 5541 | 13 | — | 0110-giac-2.js |
| ansAgain | 5559 | 22 | ansLater | 0110-giac-2.js |
| announce | 5604 | 7 | — | 0110-giac-2.js |
| formBoxes | 5637 | 1 | — | 0110-giac-2.js |
| cfRow | 5639 | 1 | — | 0110-giac-2.js |
| cfCol | 5640 | 1 | — | 0110-giac-2.js |
| cfOp | 5641 | 1 | — | 0110-giac-2.js |
| cfBig | 5642 | 1 | — | 0110-giac-2.js |
| cfT | 5643 | 1 | — | 0110-giac-2.js |
| cfLbl | 5644 | 1 | — | 0110-giac-2.js |
| textWidth | 5744 | 1 | — | 0110-giac-2.js |
| cfTeX | 5746 | 1 | — | 0110-giac-2.js |
| renderTeX | 5747 | 4 | — | 0110-giac-2.js |
| scanBox | 5755 | 11 | — | 0110-giac-2.js |
| boxText | 5767 | 5 | — | 0110-giac-2.js |
| isName | 5772 | 1 | — | 0110-giac-2.js |
| asUnknown | 5775 | 5 | — | 0110-giac-2.js |
| formUnknown | 5783 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5785 | 9 | — | 0110-giac-2.js |
| formVar | 5795 | 5 | — | 0110-giac-2.js |
| formValue | 5800 | 10 | — | 0110-giac-2.js |
| eqNames | 5811 | 4 | — | 0110-giac-2.js |
| countEq | 5815 | 1 | — | 0110-giac-2.js |
| formProblems | 5817 | 36 | — | 0110-giac-2.js |
| formMissing | 5854 | 9 | — | 0110-giac-2.js |
| openForm | 5864 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5985 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6047 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6071 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6121 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6125 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6160 | 7 | — | 0110-giac-2.js |
| showCellPos | 6167 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6172 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6200 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6210 | 1 | — | 0110-giac-2.js |
| buildEquations | 6211 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6245 | 2 | — | 0110-giac-2.js |
| removeEquation | 6247 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6258 | 6 | — | 0110-giac-2.js |
| eqSide | 6265 | 5 | — | 0110-giac-2.js |
| solveExpr | 6270 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6284 | 4 | — | 0110-giac-2.js |
| closeForm | 6288 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6300 | 4 | — | 0110-giac-2.js |
| focusBox | 6307 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6316 | 11 | — | 0110-giac-2.js |
| formEnter | 6330 | 17 | — | 0110-giac-2.js |
| formChanged | 6347 | 63 | — | 0110-giac-2.js |
| revealResult | 6414 | 14 | — | 0110-giac-2.js |
| formInsert | 6429 | 17 | — | 0110-giac-2.js |
| formCalculate | 6446 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6479 | 8 | — | 0110-giac-2.js |
| formRestore | 6487 | 8 | — | 0110-giac-2.js |
| formRemember | 6496 | 19 | — | 0110-giac-2.js |
| keepDraft | 6518 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6523 | 5 | — | 0110-giac-2.js |
| formStep | 6529 | 14 | — | 0110-giac-2.js |
| formClear | 6543 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6554 | 23 | — | 0110-giac-2.js |
| matrixCells | 6578 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6588 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6601 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6618 | 11 | — | 0110-giac-2.js |
| pasteValue | 6631 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6639 | 10 | — | 0110-giac-2.js |
| pastedValues | 6650 | 12 | — | 0110-giac-2.js |
| pasteText | 6664 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6670 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6737 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6746 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6775 | 27 | — | 0110-giac-2.js |
| parseBlock | 6802 | 17 | — | 0110-giac-2.js |
| formPaste | 6819 | 42 | — | 0110-giac-2.js |
| splitTop | 6863 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6874 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6917 | 8 | — | 0110-giac-2.js |
| hasX | 6931 | 1 | — | 0110-giac-2.js |
| hasVar | 6932 | 1 | — | 0110-giac-2.js |
| r6 | 6933 | 1 | — | 0110-giac-2.js |
| eqVars | 6934 | 4 | — | 0110-giac-2.js |
| formGraphable | 6938 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6958 | 11 | — | 0110-giac-2.js |
| around | 6969 | 1 | — | 0110-giac-2.js |
| pairText | 6970 | 1 | — | 0110-giac-2.js |
| formGraph | 6971 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7055 | 11 | — | 0120-giac-3.js |
| plotSystem | 7067 | 15 | — | 0120-giac-3.js |
| matrixRows | 7093 | 15 | — | 0120-giac-3.js |
| graphRoute | 7108 | 32 | — | 0120-giac-3.js |
| graphOf | 7140 | 23 | — | 0120-giac-3.js |
| graphLabel | 7164 | 2 | — | 0120-giac-3.js |
| plottable | 7171 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7180 | 1 | — | 0120-giac-3.js |
| beforeClose | 7182 | 4 | — | 0120-giac-3.js |
| selectBox | 7188 | 17 | — | 0120-giac-3.js |
| firstPart | 7207 | 5 | — | 0120-giac-3.js |
| referenceParts | 7225 | 1 | — | 0120-giac-3.js |
| referenceText | 7226 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7227 | 1 | — | 0120-giac-3.js |
| lineRefs | 7229 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7230 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7252 | 16 | — | 0120-giac-3.js |
| rowValue | 7273 | 7 | — | 0120-giac-3.js |
| insertText | 7283 | 7 | — | 0120-giac-3.js |
| wrapValue | 7290 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7304 | 7 | — | 0120-giac-3.js |
| roundHowText | 7312 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7318 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7343 | 4 | — | 0120-giac-3.js |
| halfUlp | 7348 | 5 | — | 0120-giac-3.js |
| keptValue | 7360 | 7 | — | 0120-giac-3.js |
| applyUnc | 7369 | 10 | — | 0120-giac-3.js |
| settlePM | 7383 | 1 | — | 0120-giac-3.js |
| settleUnc | 7388 | 21 | — | 0120-giac-3.js |
| pmRight | 7427 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7428 | 1 | — | 0120-giac-3.js |
| lossKind | 7429 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7444 | 1 | — | 0120-giac-3.js |
| lossFound | 7447 | 17 | — | 0120-giac-3.js |
| settleLoss | 7466 | 31 | — | 0120-giac-3.js |
| lossPreview | 7499 | 6 | — | 0120-giac-3.js |
| decParts | 7507 | 6 | — | 0120-giac-3.js |
| sigDigits | 7514 | 1 | — | 0120-giac-3.js |
| roundSig | 7516 | 12 | — | 0120-giac-3.js |
| decAgree | 7529 | 7 | — | 0120-giac-3.js |
| curPrecision | 7537 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7541 | 1 | — | 0120-giac-3.js |
| ansBack | 7557 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7576 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7579 | 1 | — | 0120-giac-3.js |
| bigTried | 7580 | 1 | — | 0120-giac-3.js |
| hpGet | 7581 | 1 | — | 0120-giac-3.js |
| selUnc | 7585 | 5 | — | 0120-giac-3.js |
| lineUsable | 7591 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7593 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7597 | 5 | — | 0120-giac-3.js |
| refApprox | 7603 | 10 | — | 0120-giac-3.js |
| refineRefs | 7617 | 30 | — | 0120-giac-3.js |
| lineAgain | 7652 | 1 | — | 0120-giac-3.js |
| bigExact | 7653 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7695 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7707 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7713 | 4 | — | 0120-giac-3.js |
| insertResult | 7718 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7756 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7765 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7767 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7773 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7774 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7782 | 1 | — | 0120-giac-3.js |
| renderHistory | 7790 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7829 | 4 | — | 0120-giac-3.js |
| drawOlder | 7833 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7848 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7852 | 12 | — | 0120-giac-3.js |
| historyItem | 7865 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7928 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7954 | 16 | — | 0120-giac-3.js |
| oneItems | 7975 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7976 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7977 | 11 | — | 0120-giac-3.js |
| oneLines | 7988 | 14 | — | 0120-giac-3.js |
| edgeFade | 8004 | 6 | — | 0120-giac-3.js |
| fadeSel | 8014 | 1 | — | 0120-giac-3.js |
| fadesIn | 8015 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8028 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8037 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8063 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8114 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8115 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8123 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8157 | 89 | — | 0120-giac-3.js |
| functionOfX | 8249 | 8 | — | 0120-giac-3.js |
| outerParens | 8258 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8277 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8336 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8346 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8356 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8369 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8373 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8385 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8396 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8399 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8419 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8425 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8426 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8433 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8460 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8480 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8593 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8635 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8824 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8889 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8921 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8941 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10053 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10065 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10088 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10091 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10095 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10112 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10113 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10125 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10136 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10198 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10237 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10352 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10394 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10401 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10402 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10415 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10416 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10417 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10423 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10449 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10457 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10523 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10565 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10574 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10583 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10592 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10602 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10616 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10632 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10637 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10649 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10650 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10651 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10653 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10657 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10660 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10671 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10672 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10687 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10702 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10703 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10705 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10740 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10756 | 16 | — | 0150-a-line-of-the.js |
| isAnsNow | 10775 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10776 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10787 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10800 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10834 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10848 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10988 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10997 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11014 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11023 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11044 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11050 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11071 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11077 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11087 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11102 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11134 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11139 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11178 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11197 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11241 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11308 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11316 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11336 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11341 | 14 | — | 0160-examples.js |
| runStarter | 11355 | 6 | nextOpts | 0160-examples.js |
| useExample | 11503 | 5 | — | 0160-examples.js |
| openExamples | 11508 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11542 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11577 | 7 | — | 0170-catalogs.js |
| catName | 11621 | 1 | — | 0170-catalogs.js |
| openCatalog | 11740 | 73 | — | 0170-catalogs.js |
| catalogRow | 11813 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11846 | 11 | — | 0170-catalogs.js |
| useItem | 11857 | 5 | — | 0170-catalogs.js |
| unitText | 11899 | 5 | — | 0170-catalogs.js |
| loadSugData | 11904 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11911 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11939 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11955 | 15 | — | 0170-catalogs.js |
| unitsIn | 11972 | 14 | — | 0170-catalogs.js |
| unitNote | 11986 | 1 | — | 0170-catalogs.js |
| conversionChips | 11988 | 13 | — | 0170-catalogs.js |
| nameChips | 12003 | 40 | — | 0170-catalogs.js |
| unitCategory | 12044 | 4 | — | 0170-catalogs.js |
| showSuggest | 12048 | 11 | — | 0170-catalogs.js |
| applySuggest | 12060 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12081 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12121 | 62 | — | 0170-catalogs.js |
| argContext | 12188 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12206 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12241 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12269 | 1 | — | 0180-plot.js |
| topParts | 12271 | 12 | — | 0180-plot.js |
| topEquals | 12284 | 9 | — | 0180-plot.js |
| lineItems | 12296 | 28 | — | 0180-plot.js |
| equal2dKey | 12328 | 1 | — | 0180-plot.js |
| equal2dFor | 12329 | 9 | — | 0180-plot.js |
| plotItems | 12338 | 7 | — | 0180-plot.js |
| itemDefines | 12348 | 1 | — | 0180-plot.js |
| boxKind | 12362 | 1 | — | 0180-plot.js |
| tRange | 12364 | 1 | — | 0180-plot.js |
| sampleCurve | 12366 | 27 | — | 0180-plot.js |
| marchCells | 12395 | 48 | — | 0180-plot.js |
| gridAxis | 12443 | 1 | — | 0180-plot.js |
| computeImplicit | 12445 | 50 | — | 0180-plot.js |
| implicitWindow | 12496 | 8 | — | 0180-plot.js |
| shownExpr | 12507 | 1 | — | 0180-plot.js |
| setItems | 12508 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12548 | 1 | — | 0190-sliders.js |
| sliderLetters | 12550 | 13 | — | 0190-sliders.js |
| withSliders | 12564 | 4 | — | 0190-sliders.js |
| sliderOf | 12571 | 9 | — | 0190-sliders.js |
| sliderSet | 12580 | 5 | — | 0190-sliders.js |
| sliderNum | 12586 | 5 | — | 0190-sliders.js |
| sliderValues | 12591 | 5 | — | 0190-sliders.js |
| sliderShown | 12596 | 1 | — | 0190-sliders.js |
| sliderBox | 12599 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12725 | 22 | — | 0190-sliders.js |
| sliderGif | 12749 | 39 | — | 0190-sliders.js |
| frameWithBand | 12789 | 12 | — | 0190-sliders.js |
| closedCurve | 12803 | 6 | — | 0190-sliders.js |
| selfCrossings | 12815 | 35 | — | 0190-sliders.js |
| crossesItself | 12850 | 38 | — | 0190-sliders.js |
| overlapShare | 12891 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12927 | 1 | — | 0190-sliders.js |
| curveValue | 12928 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12942 | 23 | — | 0190-sliders.js |
| computeCurves | 12965 | 9 | — | 0190-sliders.js |
| curvesBox | 12975 | 8 | — | 0190-sliders.js |
| drawCurves | 12983 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13003 | 10 | — | 0190-sliders.js |
| openPlot | 13013 | 197 | — | 0190-sliders.js |
| openPlotWith | 13218 | 30 | — | 0190-sliders.js |
| askEngine | 13254 | 4 | — | 0190-sliders.js |
| numValue | 13262 | 4 | — | 0190-sliders.js |
| exactText | 13267 | 4 | — | 0190-sliders.js |
| applyPending | 13272 | 45 | — | 0190-sliders.js |
| compute | 13317 | 92 | — | 0190-sliders.js |
| autoView | 13409 | 50 | — | 0190-sliders.js |
| ctlRoom | 13460 | 4 | — | 0190-sliders.js |
| withoutRoom | 13465 | 5 | — | 0190-sliders.js |
| gifRoom | 13471 | 5 | — | 0190-sliders.js |
| niceStep | 13476 | 6 | — | 0190-sliders.js |
| engineNum | 13483 | 3 | — | 0190-sliders.js |
| fmt | 13487 | 7 | — | 0190-sliders.js |
| gridValues | 13496 | 8 | — | 0190-sliders.js |
| viewOk | 13505 | 4 | — | 0190-sliders.js |
| draw | 13509 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13620 | 27 | — | 0190-sliders.js |
| shortValue | 13649 | 10 | — | 0190-sliders.js |
| zoom | 13659 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13690 | 134 | — | 0190-sliders.js |
| showPoint | 13824 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13850 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13899 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13900 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13905 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13921 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13925 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13926 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13941 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13968 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13978 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13999 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14051 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14055 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14056 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14058 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14067 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14078 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14089 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14100 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14124 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14137 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14158 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14172 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14191 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14209 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14211 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14224 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14251 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14253 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14258 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14271 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14279 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14281 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14300 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14323 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14329 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14336 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14355 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14381 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14393 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14406 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14413 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14414 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14416 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14417 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14423 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14440 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14467 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14535 | 56 | — | 0230-area.js |
| syncAreaBox | 14592 | 8 | — | 0230-area.js |
| setAreaOpen | 14602 | 11 | — | 0230-area.js |
| revToggled | 14615 | 11 | — | 0230-area.js |
| revFailed | 14634 | 6 | — | 0230-area.js |
| revLit | 14640 | 1 | — | 0230-area.js |
| revTo3d | 14641 | 25 | — | 0230-area.js |
| revHint | 14668 | 5 | — | 0230-area.js |
| revReady | 14675 | 7 | — | 0230-area.js |
| buildShapes | 14686 | 27 | — | 0230-area.js |
| buildShapes2d | 14713 | 1 | — | 0230-area.js |
| drawShape2d | 14716 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14727 | 19 | — | 0230-area.js |
| areaG | 14746 | 1 | — | 0230-area.js |
| areaTyped | 14750 | 1 | — | 0230-area.js |
| areaPairChanged | 14751 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14818 | 16 | — | 0230-area.js |
| findCrossings | 14836 | 32 | — | 0230-area.js |
| niceNumber | 14870 | 14 | — | 0230-area.js |
| short | 14884 | 1 | — | 0230-area.js |
| numberPart | 14886 | 4 | — | 0230-area.js |
| splitRoots | 14891 | 8 | — | 0230-area.js |
| computeArea | 14902 | 10 | — | 0230-area.js |
| areaKey | 14913 | 4 | — | 0230-area.js |
| showAreaMode | 14917 | 7 | — | 0230-area.js |
| setAreaMode | 14924 | 11 | — | 0230-area.js |
| revealArea | 14936 | 9 | — | 0230-area.js |
| computeAreaOnly | 14946 | 72 | — | 0230-area.js |
| numberPartVec | 15018 | 1 | — | 0230-area.js |
| seriesY | 15021 | 11 | — | 0230-area.js |
| drawArea | 15032 | 88 | — | 0230-area.js |
| fmtK | 15121 | 5 | — | 0230-area.js |
| revState | 15127 | 4 | — | 0230-area.js |
| revUndoable | 15131 | 12 | — | 0230-area.js |
| revRestore | 15143 | 7 | — | 0230-area.js |
| revOpen | 15151 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15170 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15171 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15173 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15178 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15188 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15191 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15204 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15238 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15245 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15253 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15273 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15283 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15287 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15342 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15344 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15482 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15509 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15589 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15733 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15765 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15778 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15794 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15795 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15797 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15809 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15822 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15829 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15833 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15844 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16050 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16067 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16233 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16251 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16254 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16278 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16298 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16305 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16330 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16343 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16409 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16523 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16558 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16571 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16601 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16623 | 1 | — | 0260-volume.js |
| shapeTo3d | 16625 | 7 | — | 0260-volume.js |
| buildVolume3d | 16632 | 143 | — | 0260-volume.js |
| volumeAuto | 16777 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16789 | 6 | — | 0260-volume.js |
| drawSphere | 16797 | 25 | — | 0260-volume.js |
| clearVolume | 16823 | 8 | — | 0260-volume.js |
| setVolumeShade | 16833 | 15 | — | 0260-volume.js |
| solidNow | 16856 | 7 | — | 0260-volume.js |
| showSolidValues | 16863 | 17 | — | 0260-volume.js |
| solidRefresh | 16881 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16886 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16893 | 30 | — | 0260-volume.js |
| volumeSetup | 16924 | 10 | — | 0260-volume.js |
| realRegion | 16944 | 9 | — | 0260-volume.js |
| findRealRegion | 16953 | 58 | — | 0260-volume.js |
| signChanges | 17012 | 9 | — | 0260-volume.js |
| polar | 17021 | 1 | — | 0260-volume.js |
| regionExpr | 17024 | 6 | — | 0260-volume.js |
| regionNumeric | 17032 | 10 | — | 0260-volume.js |
| regionDigits | 17043 | 1 | — | 0260-volume.js |
| regionExact | 17049 | 1 | — | 0260-volume.js |
| regionIntegral | 17052 | 9 | — | 0260-volume.js |
| aboutValue | 17062 | 1 | — | 0260-volume.js |
| computeVolume | 17065 | 32 | — | 0260-volume.js |
| encOffer | 17100 | 9 | — | 0260-volume.js |
| computeSurface | 17111 | 64 | — | 0260-volume.js |
| encD | 17198 | 1 | — | 0260-volume.js |
| encGrid | 17200 | 5 | — | 0260-volume.js |
| encParts | 17206 | 22 | — | 0260-volume.js |
| encEdge | 17230 | 14 | — | 0260-volume.js |
| nearSimples | 17245 | 12 | — | 0260-volume.js |
| nearSimple | 17257 | 1 | — | 0260-volume.js |
| shiftSq | 17259 | 1 | — | 0260-volume.js |
| encValues | 17261 | 1 | — | 0260-volume.js |
| encRound | 17263 | 39 | — | 0260-volume.js |
| encRect | 17304 | 33 | — | 0260-volume.js |
| encSum | 17339 | 28 | — | 0260-volume.js |
| encNumeric | 17369 | 6 | — | 0260-volume.js |
| encText | 17376 | 12 | — | 0260-volume.js |
| encExpr | 17390 | 13 | — | 0260-volume.js |
| encIntegral | 17405 | 20 | — | 0260-volume.js |
| encRegion | 17428 | 34 | — | 0260-volume.js |
| computeEnclosed | 17463 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17553 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17554 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17568 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17585 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17587 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17686 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17758 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17775 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17775 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17777 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17784 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17799 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17807 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17813 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17847 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17857 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17869 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17953 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17959 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17977 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18050 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18052 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18061 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18086 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18117 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18183 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18203 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18216 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18227 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18228 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18234 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18284 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18285 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18291 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18315 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18324 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18355 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18362 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18365 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18372 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18390 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18394 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18417 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18424 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18429 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18430 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18610 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18623 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18673 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18681 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18697 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18731 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18749 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18750 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18757 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18763 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18775 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18780 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18795 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18814 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18835 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18885 | 10 | — | 0290-3d-plot-1.js |
| labText | 18896 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18899 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18900 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18911 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18926 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18931 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18950 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18965 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18994 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18996 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18998 | 1 | — | 0290-3d-plot-1.js |
| digits | 19000 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19010 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19014 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19021 | 29 | — | 0290-3d-plot-1.js |
| digText | 19051 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19060 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19062 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19064 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19068 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19080 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19160 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19169 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19185 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19192 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19361 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19388 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19417 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19438 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19450 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19463 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19476 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19536 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19539 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19568 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19646 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19677 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19719 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19765 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19772 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19778 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19787 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19792 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19798 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19799 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19800 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19804 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19805 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19806 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19814 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19866 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19890 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19947 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19977 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20008 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20032 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20039 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20094 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20101 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20312 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20331 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20374 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20377 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20378 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20380 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20384 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20390 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20505 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20553 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20573 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20708 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20721 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20778 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20899 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21064 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21107 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21307 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21328 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21330 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21341 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21360 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21391 | 1 | — | 0310-3d-plot-3.js |
| pp | 21393 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21396 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21403 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21413 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21420 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21458 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21498 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21506 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21513 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21543 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21545 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21552 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21569 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21583 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21658 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21773 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21843 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21872 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21925 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21950 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22009 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22021 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22273 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22277 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23060 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23073 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23094 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23125 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23345 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23346 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23348 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23357 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23358 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23360 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23363 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23364 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23370 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23381 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23382 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23395 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23428 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23440 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23460 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23483 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23507 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23528 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23543 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23563 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23588 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23598 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23621 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23650 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24174 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24180 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24182 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24201 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24259 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24263 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24269 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24277 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24289 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24491 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24494 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24497 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24498 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24499 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24525 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24532 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24544 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24553 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24573 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24596 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24602 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24606 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24625 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24663 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24707 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24741 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24743 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24744 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24750 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24752 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24764 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24777 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24789 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24800 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24819 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24832 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24854 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24861 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24873 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24878 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24923 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24951 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24966 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25003 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25071 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25282 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25307 | 14 | — | 0380-user-definitions.js |
| noteNames | 25322 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25338 | 26 | — | 0380-user-definitions.js |
| renameDef | 25368 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25377 | 1 | — | 0380-user-definitions.js |
| openDefs | 25378 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25525 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25533 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25552 | 9 | — | 0390-exchange-rates.js |
| openRates | 25561 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25595 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25605 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25606 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25615 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25626 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25636 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25680 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25700 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25711 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25724 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25737 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25738 | 28 | — | 0400-history-search-selection.js |
| selKey | 25771 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25772 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25796 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25821 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25829 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25857 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25865 | 12 | — | 0400-history-search-selection.js |
| selMore | 25877 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25950 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25955 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25967 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 25968 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25984 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25993 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26018 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26043 | 12 | — | 0410-memory-keys.js |
| showMemory | 26055 | 6 | — | 0410-memory-keys.js |
| memOp | 26067 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26084 | 3 | — | 0410-memory-keys.js |
| memAdd | 26087 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26137 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26154 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26164 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26170 | 5 | — | 0420-what-is-new.js |
| closeNews | 26177 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26178 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26223 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26246 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26247 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26250 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26261 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26263 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26292 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26302 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26307 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26316 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26366 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26368 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26384 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26393 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26402 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26420 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26442 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26460 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26469 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26486 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26489 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26495 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26504 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26514 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26525 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26548 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26569 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26570 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26584 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26590 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26596 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26611 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26715 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26722 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26750 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26756 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26765 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26772 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26781 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26786 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26791 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26792 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26793 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26802 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26807 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26818 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26825 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26849 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26852 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26869 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26900 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26907 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26910 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26913 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26917 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26928 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26947 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27162 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27180 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27182 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27190 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27193 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27202 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27209 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27216 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27244 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27245 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27249 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27261 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27275 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27337 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27370 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27459 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27472 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27505 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27568 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27570 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27606 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27613 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27615 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27616 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27618 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27618 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27619 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27621 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27623 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27624 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27627 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27631 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27631 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27633 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27634 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27635 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27637 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27639 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27652 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27658 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27661 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27662 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27666 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27727 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27737 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27747 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27850 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27925 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27975 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28048 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28088 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28093 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28099 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28157 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28166 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28190 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28194 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28240 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28259 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28265 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28271 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28317 | 1 | — | 0450-conversion.js |
| fuelFrom | 28318 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28321 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28340 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28342 | 5 | — | 0460-statistics-1.js |
| statNum | 28348 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28363 | 5 | — | 0460-statistics-1.js |
| statVal | 28372 | 4 | — | 0460-statistics-1.js |
| statPlain | 28384 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28395 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28407 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28419 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28432 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28439 | 4 | — | 0460-statistics-1.js |
| statMedian | 28449 | 1 | — | 0460-statistics-1.js |
| statSum | 28453 | 5 | — | 0460-statistics-1.js |
| statOne | 28459 | 17 | — | 0460-statistics-1.js |
| allSame | 28479 | 1 | — | 0460-statistics-1.js |
| statLine | 28482 | 17 | — | 0460-statistics-1.js |
| statR2 | 28501 | 10 | — | 0460-statistics-1.js |
| statModels | 28512 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28631 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28641 | 14 | — | 0460-statistics-1.js |
| slipKey | 28683 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28685 | 155 | — | 0460-statistics-1.js |
| importDecode | 28855 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28872 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28893 | 7 | — | 0460-statistics-1.js |
| importParse | 28901 | 33 | — | 0460-statistics-1.js |
| importFailText | 28934 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28945 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28960 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29035 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29059 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29065 | 2 | — | 0460-statistics-1.js |
| noteWord | 29068 | 1 | — | 0460-statistics-1.js |
| noteUses | 29070 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29084 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29747 | 9 | — | 0460-statistics-1.js |
| DISTS | 29757 | 7 | — | 0460-statistics-1.js |
| distCheck | 29766 | 7 | — | 0460-statistics-1.js |
| distPdf | 29774 | 14 | — | 0460-statistics-1.js |
| distMoments | 29809 | 7 | — | 0470-statistics-2.js |
| distRange | 29816 | 8 | — | 0470-statistics-2.js |
| distExpr | 29830 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29847 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29890 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29918 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29934 | 8 | — | 0470-statistics-2.js |
| tickNum | 29942 | 1 | — | 0470-statistics-2.js |
| binStep | 29946 | 10 | — | 0470-statistics-2.js |
| statPoly | 29957 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29978 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29980 | 1 | — | 0470-statistics-2.js |
| statsNow | 29986 | 1 | — | 0470-statistics-2.js |
| statsWith | 29993 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30005 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30028 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30042 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30779 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31144 | 1 | — | 0480-tools-1.js |
| toolMatches | 31145 | 6 | — | 0480-tools-1.js |
| toolTexts | 31156 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31169 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31178 | 4 | — | 0480-tools-1.js |
| toolMoment | 31187 | 1 | — | 0480-tools-1.js |
| toolCopy | 31188 | 1 | — | 0480-tools-1.js |
| toolKeep | 31189 | 1 | — | 0480-tools-1.js |
| toolMemo | 31191 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31192 | 1 | — | 0480-tools-1.js |
| itApi | 31193 | 8 | — | 0480-tools-1.js |
| loadCAD | 31202 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31208 | 4 | — | 0480-tools-1.js |
| cadApi | 31212 | 12 | — | 0480-tools-1.js |
| openCAD | 31224 | 4 | — | 0480-tools-1.js |
| pickCad | 31230 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31255 | 8 | — | 0480-tools-1.js |
| cadArrived | 31263 | 26 | — | 0480-tools-1.js |
| loadAR | 31290 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31293 | 4 | — | 0480-tools-1.js |
| arApi | 31299 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31306 | 3 | — | 0480-tools-1.js |
| loadTech | 31312 | 4 | — | 0480-tools-1.js |
| jsonOf | 31316 | 1 | — | 0480-tools-1.js |
| techApi | 31317 | 23 | — | 0480-tools-1.js |
| openTech | 31340 | 3 | — | 0480-tools-1.js |
| addToolLine | 31345 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31358 | 1 | — | 0480-tools-1.js |
| itKindOf | 31363 | 15 | — | 0480-tools-1.js |
| itWork | 31378 | 4 | — | 0480-tools-1.js |
| itPreview | 31383 | 8 | — | 0480-tools-1.js |
| itCommit | 31392 | 8 | — | 0480-tools-1.js |
| updateItBand | 31403 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31419 | 3 | — | 0480-tools-1.js |
| useTool | 31422 | 11 | — | 0480-tools-1.js |
| toolRow | 31433 | 5 | — | 0480-tools-1.js |
| openTools | 31438 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31481 | 2 | — | 0480-tools-1.js |
| PV | 31484 | 23 | — | 0480-tools-1.js |
| PHYS | 31509 | 144 | — | 0480-tools-1.js |
| sigDigits | 31654 | 8 | — | 0480-tools-1.js |
| sigRound | 31664 | 13 | — | 0480-tools-1.js |
| unitShow | 31678 | 1 | — | 0480-tools-1.js |
| supNum | 31679 | 1 | — | 0480-tools-1.js |
| unitDim | 31682 | 8 | — | 0480-tools-1.js |
| physValue | 31692 | 11 | — | 0480-tools-1.js |
| physParse | 31704 | 6 | — | 0480-tools-1.js |
| physSolve | 31711 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31751 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31950 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31951 | 1 | — | 0480-tools-1.js |
| prRng | 31954 | 5 | — | 0480-tools-1.js |
| prGcd | 31959 | 1 | — | 0480-tools-1.js |
| prQ | 31960 | 1 | — | 0480-tools-1.js |
| prQtext | 31961 | 1 | — | 0480-tools-1.js |
| prPoly | 31964 | 9 | — | 0480-tools-1.js |
| prMake | 31974 | 75 | — | 0480-tools-1.js |
| prSteps | 32050 | 1 | — | 0480-tools-1.js |
| prAsk | 32051 | 6 | — | 0480-tools-1.js |
| prAnswer | 32058 | 8 | — | 0480-tools-1.js |
| prParts | 32067 | 7 | — | 0480-tools-1.js |
| prJudge | 32075 | 23 | — | 0480-tools-1.js |
| prHint | 32099 | 11 | — | 0480-tools-1.js |
| prRedo | 32110 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32111 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32112 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32116 | 2 | — | 0480-tools-1.js |
| prIsIT | 32118 | 1 | — | 0480-tools-1.js |
| prSub | 32119 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32120 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32121 | 76 | — | 0480-tools-1.js |
| prAskIT | 32197 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32223 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32235 | 18 | — | 0480-tools-1.js |
| prHintIT | 32254 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32282 | 32 | — | 0480-tools-1.js |
| itGoName | 32430 | 6 | — | 0490-tools-2.js |
| itGo | 32436 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32441 | 23 | — | 0490-tools-2.js |
| openITIndex | 32464 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32478 | 13 | — | 0490-tools-2.js |
| prPrint | 32491 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32501 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32611 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32695 | 1 | — | 0490-tools-2.js |
| cardOf | 32704 | 1 | — | 0490-tools-2.js |
| levelName | 32705 | 1 | — | 0490-tools-2.js |
| openLearn | 32706 | 30 | — | 0490-tools-2.js |
| cardGraph | 32737 | 34 | — | 0490-tools-2.js |
| cardExample | 32774 | 18 | — | 0490-tools-2.js |
| cardSection | 32792 | 1 | — | 0490-tools-2.js |
| symLearned | 32809 | 1 | — | 0490-tools-2.js |
| symDictInto | 32810 | 26 | — | 0490-tools-2.js |
| symExample | 32838 | 5 | — | 0490-tools-2.js |
| symSlider | 32844 | 25 | — | 0490-tools-2.js |
| openSymCard | 32870 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32897 | 33 | — | 0490-tools-2.js |
| openCard | 32931 | 34 | — | 0490-tools-2.js |
| autoArgs | 32966 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32976 | 27 | — | 0490-tools-2.js |
| keyWhere | 33007 | 8 | — | 0490-tools-2.js |
| howShown | 33015 | 1 | — | 0490-tools-2.js |
| howGo | 33016 | 1 | — | 0490-tools-2.js |
| howRow | 33017 | 9 | — | 0490-tools-2.js |
| cardForLine | 33027 | 24 | — | 0490-tools-2.js |
| cardKeys | 33052 | 1 | — | 0490-tools-2.js |
| cardHow | 33057 | 7 | — | 0490-tools-2.js |
| lsE | 33065 | 1 | — | 0490-tools-2.js |
| lsS | 33066 | 1 | — | 0490-tools-2.js |
| lessonFill | 33077 | 10 | — | 0490-tools-2.js |
| prHow | 33088 | 1 | — | 0490-tools-2.js |
| unitSheet | 33091 | 10 | — | 0490-tools-2.js |
| newestLine | 33104 | 1 | — | 0490-tools-2.js |
| openToolId | 33105 | 1 | — | 0490-tools-2.js |
| open3dTry | 33106 | 7 | — | 0490-tools-2.js |
| needLine | 33113 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33114 | 36 | — | 0490-tools-2.js |
| openAppCard | 33150 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33169 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33174 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33182 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33194 | 8 | — | 0500-lists.js |
| openLists | 33202 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33212 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33271 | 2 | — | 0510-result-actions.js |
| copyActs | 33273 | 1 | — | 0510-result-actions.js |
| valueSheet | 33274 | 6 | — | 0510-result-actions.js |
| resultSheet | 33282 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33296 | 7 | — | 0510-result-actions.js |
| keepResult | 33308 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33475 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33677 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33713 | 10 | — | 0520-settings.js |
| fitBar | 33729 | 8 | — | 0520-settings.js |
| fitEntry | 33747 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33763 | 10 | — | 0520-settings.js |
| precisionSheet | 33774 | 14 | — | 0520-settings.js |
| cycle | 33788 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33814 | 5 | — | 0530-about.js |
| shareApp | 33820 | 6 | — | 0530-about.js |
| sendFeedback | 33828 | 9 | — | 0530-about.js |
| openAbout | 33837 | 51 | — | 0530-about.js |
| loadLicenses | 33889 | 10 | — | 0530-about.js |
| openLicenses | 33899 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33929 | 1 | — | 0540-pro.js |
| proPrompt | 33935 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33972 | 5 | — | 0540-pro.js |
| openTerms | 33980 | 1 | — | 0540-pro.js |
| cautionLine | 33986 | 4 | — | 0540-pro.js |
| joinSentences | 33991 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33996 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34008 | 1 | — | 0540-pro.js |
| PRO_LINE | 34010 | 24 | — | 0540-pro.js |
| PRO_INFO | 34035 | 32 | — | 0540-pro.js |
| proFeatures | 34071 | 7 | — | 0540-pro.js |
| proIco | 34101 | 6 | — | 0540-pro.js |
| freeFeatures | 34108 | 6 | — | 0540-pro.js |
| openPro | 34114 | 7 | — | 0540-pro.js |
| proStrip | 34125 | 18 | — | 0540-pro.js |
| fillPro | 34143 | 78 | — | 0540-pro.js |
| buyPro | 34221 | 4 | — | 0540-pro.js |
| restorePro | 34225 | 5 | — | 0540-pro.js |
| proChanged | 34231 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34247 | 30 | — | 0550-export.js |
| plainNumber | 34282 | 4 | — | 0550-export.js |
| clearHistImport | 34294 | 4 | histImport | 0550-export.js |
| importHistory | 34298 | 6 | histImport | 0550-export.js |
| csvContext | 34319 | 6 | — | 0550-export.js |
| readContext | 34325 | 13 | — | 0550-export.js |
| mapSnapshot | 34338 | 1 | — | 0550-export.js |
| fitFormOk | 34343 | 1 | — | 0550-export.js |
| histArith | 34349 | 28 | — | 0550-export.js |
| histValueOk | 34377 | 1 | — | 0550-export.js |
| histDec | 34385 | 1 | — | 0550-export.js |
| histKindCell | 34393 | 1 | — | 0550-export.js |
| histValueCell | 34400 | 1 | — | 0550-export.js |
| histSolFits | 34403 | 9 | — | 0550-export.js |
| histValueFits | 34415 | 21 | — | 0550-export.js |
| histToolFromFile | 34440 | 15 | — | 0550-export.js |
| histKeyExpr | 34456 | 1 | — | 0550-export.js |
| histFromComma | 34458 | 7 | — | 0550-export.js |
| histFromFile | 34469 | 6 | — | 0550-export.js |
| histExprFromFile | 34478 | 4 | — | 0550-export.js |
| histMinute | 34484 | 1 | — | 0550-export.js |
| histFileSame | 34497 | 23 | — | 0550-export.js |
| histAnswerKey | 34523 | 6 | — | 0550-export.js |
| histSameLine | 34532 | 2 | — | 0550-export.js |
| renumberRead | 34538 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34553 | 6 | — | 0550-export.js |
| parseHistoryFile | 34560 | 91 | — | 0550-export.js |
| histCsvKey | 34676 | 1 | — | 0550-export.js |
| readHistoryFile | 34685 | 85 | histPinned | 0550-export.js |
| historyFileText | 34774 | 1 | — | 0550-export.js |
| exportHistory | 34777 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34808 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34813 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34821 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34831 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34837 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34846 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34864 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34894 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34917 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34924 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34959 | 7 | — | 0570-back-pause.js |
| resetKeys | 34970 | 5 | — | 0570-back-pause.js |
| resetSheet | 34975 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35000 | 12 | — | 0570-back-pause.js |
| undoReady | 35014 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35018 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35020 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35023 | 7 | — | 0570-back-pause.js |
| resetAll | 35030 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35060 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35066 | 10 | — | 0570-back-pause.js |
| resetUndo | 35076 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35136 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35145 | 4 | — | 0570-back-pause.js |
| plainObj | 35149 | 1 | — | 0570-back-pause.js |
| keptInner | 35151 | 1 | — | 0570-back-pause.js |
| nameOk | 35153 | 1 | — | 0570-back-pause.js |
| textOk | 35154 | 1 | — | 0570-back-pause.js |
| defVarOk | 35155 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35156 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35159 | 2 | — | 0570-back-pause.js |
| backupValue | 35162 | 53 | — | 0570-back-pause.js |
| backupCheck | 35218 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35267 | 4 | — | 0570-back-pause.js |
| utf8Size | 35292 | 10 | — | 0570-back-pause.js |
| megabytes | 35302 | 1 | — | 0570-back-pause.js |
| groupedInt | 35303 | 1 | — | 0570-back-pause.js |
| backupOver | 35305 | 35 | — | 0570-back-pause.js |
| backupData | 35341 | 23 | — | 0570-back-pause.js |
| backupExport | 35364 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35401 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35415 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35433 | 13 | — | 0570-back-pause.js |
| backupArrived | 35447 | 7 | — | 0570-back-pause.js |
| backupSheet | 35455 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35485 | 12 | — | 0570-back-pause.js |
| backupApply | 35497 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35545 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35546 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35579 | 3 | — | 0580-boot.js |
| activeSkin | 35582 | 1 | — | 0580-boot.js |
| skinFace | 35584 | 6 | — | 0580-boot.js |
| openSettingAt | 35591 | 8 | — | 0580-boot.js |
| openThemes | 35600 | 5 | — | 0580-boot.js |
| closeSkinTip | 35610 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35611 | 21 | skinTip | 0580-boot.js |
| tellBars | 35635 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35645 | 7 | — | 0580-boot.js |
| addKeyHint | 35653 | 4 | — | 0580-boot.js |
| syncKeyHints | 35657 | 6 | — | 0580-boot.js |
| fitKeyHints | 35665 | 13 | — | 0580-boot.js |
| applyTheme | 35679 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35710 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35734 | 20 | — | 0580-boot.js |
| chooseLanguage | 35757 | 5 | — | 0580-boot.js |
| langAutoLabel | 35763 | 5 | — | 0580-boot.js |
| langAutoNote | 35768 | 1 | — | 0580-boot.js |
| setLanguage | 35769 | 25 | — | 0580-boot.js |
| boot | 35818 | 28 | — | 0580-boot.js |
| startupMark | 35851 | 8 | — | 0580-boot.js |
| startEngine | 35859 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
