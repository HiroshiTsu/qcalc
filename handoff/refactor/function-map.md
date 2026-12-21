# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,923、ページの関数の一番上の関数 1,564、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22275 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30043 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29085 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23648 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22019 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5021 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26948 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25069 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15842 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33476 | 202 | settings | 0520-settings.js |
| openPlot | 13011 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21105 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24287 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31752 | 191 | tools | 0480-tools-1.js |
| openWhole | 8633 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18428 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20099 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19190 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16065 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20897 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30780 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28686 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25376 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31510 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16630 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15587 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10846 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15342 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13688 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20571 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10994 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27178 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10366 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25549 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7787 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25677 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28959 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11871 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35551 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 4998 | 3 | 2 | commit, commitWork |
| stopping | 4998 | 3 | 2 | commit, commitWork |
| skinTip | 35616 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4998 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11333 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11871 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34298 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26393 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| engineName | 33805 | 3 | 1 | startEngine |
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
| sheet | 10995 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11012 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11021 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11042 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11048 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11069 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11075 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11085 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11100 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11132 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11137 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11176 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11195 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11239 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11306 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11314 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11334 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11339 | 14 | — | 0160-examples.js |
| runStarter | 11353 | 6 | nextOpts | 0160-examples.js |
| useExample | 11501 | 5 | — | 0160-examples.js |
| openExamples | 11506 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11540 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11575 | 7 | — | 0170-catalogs.js |
| catName | 11619 | 1 | — | 0170-catalogs.js |
| openCatalog | 11738 | 73 | — | 0170-catalogs.js |
| catalogRow | 11811 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11844 | 11 | — | 0170-catalogs.js |
| useItem | 11855 | 5 | — | 0170-catalogs.js |
| unitText | 11897 | 5 | — | 0170-catalogs.js |
| loadSugData | 11902 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11909 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11937 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11953 | 15 | — | 0170-catalogs.js |
| unitsIn | 11970 | 14 | — | 0170-catalogs.js |
| unitNote | 11984 | 1 | — | 0170-catalogs.js |
| conversionChips | 11986 | 13 | — | 0170-catalogs.js |
| nameChips | 12001 | 40 | — | 0170-catalogs.js |
| unitCategory | 12042 | 4 | — | 0170-catalogs.js |
| showSuggest | 12046 | 11 | — | 0170-catalogs.js |
| applySuggest | 12058 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12079 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12119 | 62 | — | 0170-catalogs.js |
| argContext | 12186 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12204 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12239 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12267 | 1 | — | 0180-plot.js |
| topParts | 12269 | 12 | — | 0180-plot.js |
| topEquals | 12282 | 9 | — | 0180-plot.js |
| lineItems | 12294 | 28 | — | 0180-plot.js |
| equal2dKey | 12326 | 1 | — | 0180-plot.js |
| equal2dFor | 12327 | 9 | — | 0180-plot.js |
| plotItems | 12336 | 7 | — | 0180-plot.js |
| itemDefines | 12346 | 1 | — | 0180-plot.js |
| boxKind | 12360 | 1 | — | 0180-plot.js |
| tRange | 12362 | 1 | — | 0180-plot.js |
| sampleCurve | 12364 | 27 | — | 0180-plot.js |
| marchCells | 12393 | 48 | — | 0180-plot.js |
| gridAxis | 12441 | 1 | — | 0180-plot.js |
| computeImplicit | 12443 | 50 | — | 0180-plot.js |
| implicitWindow | 12494 | 8 | — | 0180-plot.js |
| shownExpr | 12505 | 1 | — | 0180-plot.js |
| setItems | 12506 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12546 | 1 | — | 0190-sliders.js |
| sliderLetters | 12548 | 13 | — | 0190-sliders.js |
| withSliders | 12562 | 4 | — | 0190-sliders.js |
| sliderOf | 12569 | 9 | — | 0190-sliders.js |
| sliderSet | 12578 | 5 | — | 0190-sliders.js |
| sliderNum | 12584 | 5 | — | 0190-sliders.js |
| sliderValues | 12589 | 5 | — | 0190-sliders.js |
| sliderShown | 12594 | 1 | — | 0190-sliders.js |
| sliderBox | 12597 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12723 | 22 | — | 0190-sliders.js |
| sliderGif | 12747 | 39 | — | 0190-sliders.js |
| frameWithBand | 12787 | 12 | — | 0190-sliders.js |
| closedCurve | 12801 | 6 | — | 0190-sliders.js |
| selfCrossings | 12813 | 35 | — | 0190-sliders.js |
| crossesItself | 12848 | 38 | — | 0190-sliders.js |
| overlapShare | 12889 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12925 | 1 | — | 0190-sliders.js |
| curveValue | 12926 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12940 | 23 | — | 0190-sliders.js |
| computeCurves | 12963 | 9 | — | 0190-sliders.js |
| curvesBox | 12973 | 8 | — | 0190-sliders.js |
| drawCurves | 12981 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13001 | 10 | — | 0190-sliders.js |
| openPlot | 13011 | 197 | — | 0190-sliders.js |
| openPlotWith | 13216 | 30 | — | 0190-sliders.js |
| askEngine | 13252 | 4 | — | 0190-sliders.js |
| numValue | 13260 | 4 | — | 0190-sliders.js |
| exactText | 13265 | 4 | — | 0190-sliders.js |
| applyPending | 13270 | 45 | — | 0190-sliders.js |
| compute | 13315 | 92 | — | 0190-sliders.js |
| autoView | 13407 | 50 | — | 0190-sliders.js |
| ctlRoom | 13458 | 4 | — | 0190-sliders.js |
| withoutRoom | 13463 | 5 | — | 0190-sliders.js |
| gifRoom | 13469 | 5 | — | 0190-sliders.js |
| niceStep | 13474 | 6 | — | 0190-sliders.js |
| engineNum | 13481 | 3 | — | 0190-sliders.js |
| fmt | 13485 | 7 | — | 0190-sliders.js |
| gridValues | 13494 | 8 | — | 0190-sliders.js |
| viewOk | 13503 | 4 | — | 0190-sliders.js |
| draw | 13507 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13618 | 27 | — | 0190-sliders.js |
| shortValue | 13647 | 10 | — | 0190-sliders.js |
| zoom | 13657 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13688 | 134 | — | 0190-sliders.js |
| showPoint | 13822 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13848 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13897 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13898 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13903 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13919 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13923 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13924 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13939 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13966 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13976 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13997 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14049 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14053 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14054 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14056 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14065 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14076 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14087 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14098 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14122 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14135 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14156 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14163 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14170 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14189 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14207 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14209 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14222 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14251 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14256 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14269 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14277 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14279 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14298 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14321 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14327 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14334 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14353 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14379 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14391 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14404 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14411 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14412 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14414 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14415 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14421 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14438 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14465 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14533 | 56 | — | 0230-area.js |
| syncAreaBox | 14590 | 8 | — | 0230-area.js |
| setAreaOpen | 14600 | 11 | — | 0230-area.js |
| revToggled | 14613 | 11 | — | 0230-area.js |
| revFailed | 14632 | 6 | — | 0230-area.js |
| revLit | 14638 | 1 | — | 0230-area.js |
| revTo3d | 14639 | 25 | — | 0230-area.js |
| revHint | 14666 | 5 | — | 0230-area.js |
| revReady | 14673 | 7 | — | 0230-area.js |
| buildShapes | 14684 | 27 | — | 0230-area.js |
| buildShapes2d | 14711 | 1 | — | 0230-area.js |
| drawShape2d | 14714 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14725 | 19 | — | 0230-area.js |
| areaG | 14744 | 1 | — | 0230-area.js |
| areaTyped | 14748 | 1 | — | 0230-area.js |
| areaPairChanged | 14749 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14816 | 16 | — | 0230-area.js |
| findCrossings | 14834 | 32 | — | 0230-area.js |
| niceNumber | 14868 | 14 | — | 0230-area.js |
| short | 14882 | 1 | — | 0230-area.js |
| numberPart | 14884 | 4 | — | 0230-area.js |
| splitRoots | 14889 | 8 | — | 0230-area.js |
| computeArea | 14900 | 10 | — | 0230-area.js |
| areaKey | 14911 | 4 | — | 0230-area.js |
| showAreaMode | 14915 | 7 | — | 0230-area.js |
| setAreaMode | 14922 | 11 | — | 0230-area.js |
| revealArea | 14934 | 9 | — | 0230-area.js |
| computeAreaOnly | 14944 | 72 | — | 0230-area.js |
| numberPartVec | 15016 | 1 | — | 0230-area.js |
| seriesY | 15019 | 11 | — | 0230-area.js |
| drawArea | 15030 | 88 | — | 0230-area.js |
| fmtK | 15119 | 5 | — | 0230-area.js |
| revState | 15125 | 4 | — | 0230-area.js |
| revUndoable | 15129 | 12 | — | 0230-area.js |
| revRestore | 15141 | 7 | — | 0230-area.js |
| revOpen | 15149 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15168 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15169 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15171 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15176 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15186 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15189 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15202 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15236 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15243 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15251 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15271 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15281 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15285 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15340 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15342 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15480 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15507 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15587 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15731 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15763 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15776 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15792 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15793 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15795 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15807 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15820 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15827 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15831 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15842 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16048 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16065 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16231 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16249 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16252 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16276 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16296 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16303 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16328 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16341 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16407 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16521 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16556 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16569 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16599 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16621 | 1 | — | 0260-volume.js |
| shapeTo3d | 16623 | 7 | — | 0260-volume.js |
| buildVolume3d | 16630 | 143 | — | 0260-volume.js |
| volumeAuto | 16775 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16787 | 6 | — | 0260-volume.js |
| drawSphere | 16795 | 25 | — | 0260-volume.js |
| clearVolume | 16821 | 8 | — | 0260-volume.js |
| setVolumeShade | 16831 | 15 | — | 0260-volume.js |
| solidNow | 16854 | 7 | — | 0260-volume.js |
| showSolidValues | 16861 | 17 | — | 0260-volume.js |
| solidRefresh | 16879 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16884 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16891 | 30 | — | 0260-volume.js |
| volumeSetup | 16922 | 10 | — | 0260-volume.js |
| realRegion | 16942 | 9 | — | 0260-volume.js |
| findRealRegion | 16951 | 58 | — | 0260-volume.js |
| signChanges | 17010 | 9 | — | 0260-volume.js |
| polar | 17019 | 1 | — | 0260-volume.js |
| regionExpr | 17022 | 6 | — | 0260-volume.js |
| regionNumeric | 17030 | 10 | — | 0260-volume.js |
| regionDigits | 17041 | 1 | — | 0260-volume.js |
| regionExact | 17047 | 1 | — | 0260-volume.js |
| regionIntegral | 17050 | 9 | — | 0260-volume.js |
| aboutValue | 17060 | 1 | — | 0260-volume.js |
| computeVolume | 17063 | 32 | — | 0260-volume.js |
| encOffer | 17098 | 9 | — | 0260-volume.js |
| computeSurface | 17109 | 64 | — | 0260-volume.js |
| encD | 17196 | 1 | — | 0260-volume.js |
| encGrid | 17198 | 5 | — | 0260-volume.js |
| encParts | 17204 | 22 | — | 0260-volume.js |
| encEdge | 17228 | 14 | — | 0260-volume.js |
| nearSimples | 17243 | 12 | — | 0260-volume.js |
| nearSimple | 17255 | 1 | — | 0260-volume.js |
| shiftSq | 17257 | 1 | — | 0260-volume.js |
| encValues | 17259 | 1 | — | 0260-volume.js |
| encRound | 17261 | 39 | — | 0260-volume.js |
| encRect | 17302 | 33 | — | 0260-volume.js |
| encSum | 17337 | 28 | — | 0260-volume.js |
| encNumeric | 17367 | 6 | — | 0260-volume.js |
| encText | 17374 | 12 | — | 0260-volume.js |
| encExpr | 17388 | 13 | — | 0260-volume.js |
| encIntegral | 17403 | 20 | — | 0260-volume.js |
| encRegion | 17426 | 34 | — | 0260-volume.js |
| computeEnclosed | 17461 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17551 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17552 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17566 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17583 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17585 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17684 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17756 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17773 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17773 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17775 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17782 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17797 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17805 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17811 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17845 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17855 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17867 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17951 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17957 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17975 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18048 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18050 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18059 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18084 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18115 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18181 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18201 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18214 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18225 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18226 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18232 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18282 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18283 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18289 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18313 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18322 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18353 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18360 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18363 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18370 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18388 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18392 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18415 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18422 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18427 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18428 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18608 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18621 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18671 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18679 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18695 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18729 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18747 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18748 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18755 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18761 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18773 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18778 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18793 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18812 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18833 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18883 | 10 | — | 0290-3d-plot-1.js |
| labText | 18894 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18897 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18898 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18909 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18924 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18929 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18948 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18963 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18992 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18994 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18996 | 1 | — | 0290-3d-plot-1.js |
| digits | 18998 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19008 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19012 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19019 | 29 | — | 0290-3d-plot-1.js |
| digText | 19049 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19058 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19060 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19062 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19066 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19078 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19158 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19167 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19183 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19190 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19359 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19386 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19415 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19436 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19448 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19461 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19474 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19534 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19537 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19566 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19644 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19675 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19717 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19763 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19770 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19776 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19785 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19790 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19796 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19797 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19798 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19802 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19803 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19804 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19812 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19864 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19888 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19945 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19975 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20006 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20030 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20037 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20092 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20099 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20310 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20329 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20372 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20375 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20376 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20378 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20382 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20388 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20503 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20551 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20571 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20706 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20719 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20776 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20897 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21062 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21105 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21305 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21326 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21328 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21339 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21358 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21389 | 1 | — | 0310-3d-plot-3.js |
| pp | 21391 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21394 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21401 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21411 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21418 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21456 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21496 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21504 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21511 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21541 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21543 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21550 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21567 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21581 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21656 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21771 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21841 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21870 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21923 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21948 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22007 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22019 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22271 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22275 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23058 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23071 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23092 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23123 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23343 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23344 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23346 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23355 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23356 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23358 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23361 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23362 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23368 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23379 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23380 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23393 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23426 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23438 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23458 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23481 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23505 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23526 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23541 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23561 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23586 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23596 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23619 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23648 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24172 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24178 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24180 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24199 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24257 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24261 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24267 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24275 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24287 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24489 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24492 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24495 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24496 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24497 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24523 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24530 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24542 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24551 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24571 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24594 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24600 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24604 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24623 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24661 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24705 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24739 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24741 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24742 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24748 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24750 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24762 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24775 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24787 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24798 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24817 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24830 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24852 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24859 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24871 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24876 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24921 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24949 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24964 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25001 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25069 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25280 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25305 | 14 | — | 0380-user-definitions.js |
| noteNames | 25320 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25336 | 26 | — | 0380-user-definitions.js |
| renameDef | 25366 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25375 | 1 | — | 0380-user-definitions.js |
| openDefs | 25376 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25523 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25531 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25550 | 9 | — | 0390-exchange-rates.js |
| openRates | 25559 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25593 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25603 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25604 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25613 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25624 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25634 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25678 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25698 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25709 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25722 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25735 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25736 | 28 | — | 0400-history-search-selection.js |
| selKey | 25769 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25770 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25794 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25819 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25827 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25855 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25863 | 12 | — | 0400-history-search-selection.js |
| selMore | 25875 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25948 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25953 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25964 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25969 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25985 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25994 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26019 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26044 | 12 | — | 0410-memory-keys.js |
| showMemory | 26056 | 6 | — | 0410-memory-keys.js |
| memOp | 26068 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26085 | 3 | — | 0410-memory-keys.js |
| memAdd | 26088 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26138 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26155 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26165 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26171 | 5 | — | 0420-what-is-new.js |
| closeNews | 26178 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26179 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26224 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26247 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26248 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26251 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26262 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26264 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26293 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26303 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26308 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26317 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26367 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26369 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26385 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26394 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26403 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26421 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26443 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26461 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26470 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26487 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26490 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26496 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26505 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26515 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26526 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26549 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26570 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26571 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26585 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26591 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26597 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26612 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26716 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26723 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26751 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26757 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26766 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26773 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26782 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26787 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26792 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26793 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26794 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26803 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26808 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26819 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26826 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26850 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26853 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26870 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26901 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26908 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26911 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26914 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26918 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26929 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26948 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27163 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27181 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27183 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27191 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27194 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27203 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27210 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27217 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27245 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27246 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27250 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27262 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27276 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27338 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27371 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27460 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27473 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27506 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27569 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27571 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27607 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27614 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27616 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27617 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27619 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27619 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27620 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27622 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27624 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27625 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27628 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27632 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27632 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27634 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27635 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27636 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27638 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27640 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27653 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27659 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27662 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27663 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27667 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27728 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27738 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27748 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27851 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27926 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27976 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28049 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28089 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28094 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28100 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28158 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28167 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28189 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28195 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28241 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28260 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28266 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28272 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28318 | 1 | — | 0450-conversion.js |
| fuelFrom | 28319 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28322 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28341 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28343 | 5 | — | 0460-statistics-1.js |
| statNum | 28349 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28364 | 5 | — | 0460-statistics-1.js |
| statVal | 28373 | 4 | — | 0460-statistics-1.js |
| statPlain | 28385 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28396 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28408 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28420 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28433 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28440 | 4 | — | 0460-statistics-1.js |
| statMedian | 28450 | 1 | — | 0460-statistics-1.js |
| statSum | 28454 | 5 | — | 0460-statistics-1.js |
| statOne | 28460 | 17 | — | 0460-statistics-1.js |
| allSame | 28480 | 1 | — | 0460-statistics-1.js |
| statLine | 28483 | 17 | — | 0460-statistics-1.js |
| statR2 | 28502 | 10 | — | 0460-statistics-1.js |
| statModels | 28513 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28632 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28642 | 14 | — | 0460-statistics-1.js |
| slipKey | 28684 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28686 | 155 | — | 0460-statistics-1.js |
| importDecode | 28856 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28873 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28894 | 7 | — | 0460-statistics-1.js |
| importParse | 28902 | 33 | — | 0460-statistics-1.js |
| importFailText | 28935 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28946 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28961 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29036 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29060 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29066 | 2 | — | 0460-statistics-1.js |
| noteWord | 29069 | 1 | — | 0460-statistics-1.js |
| noteUses | 29071 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29085 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29748 | 9 | — | 0460-statistics-1.js |
| DISTS | 29758 | 7 | — | 0460-statistics-1.js |
| distCheck | 29767 | 7 | — | 0460-statistics-1.js |
| distPdf | 29775 | 14 | — | 0460-statistics-1.js |
| distMoments | 29810 | 7 | — | 0470-statistics-2.js |
| distRange | 29817 | 8 | — | 0470-statistics-2.js |
| distExpr | 29831 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29848 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29891 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29919 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29935 | 8 | — | 0470-statistics-2.js |
| tickNum | 29943 | 1 | — | 0470-statistics-2.js |
| binStep | 29947 | 10 | — | 0470-statistics-2.js |
| statPoly | 29958 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29979 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29981 | 1 | — | 0470-statistics-2.js |
| statsNow | 29987 | 1 | — | 0470-statistics-2.js |
| statsWith | 29994 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30006 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30029 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30043 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30780 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31145 | 1 | — | 0480-tools-1.js |
| toolMatches | 31146 | 6 | — | 0480-tools-1.js |
| toolTexts | 31157 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31170 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31179 | 4 | — | 0480-tools-1.js |
| toolMoment | 31188 | 1 | — | 0480-tools-1.js |
| toolCopy | 31189 | 1 | — | 0480-tools-1.js |
| toolKeep | 31190 | 1 | — | 0480-tools-1.js |
| toolMemo | 31192 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31193 | 1 | — | 0480-tools-1.js |
| itApi | 31194 | 8 | — | 0480-tools-1.js |
| loadCAD | 31203 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31209 | 4 | — | 0480-tools-1.js |
| cadApi | 31213 | 12 | — | 0480-tools-1.js |
| openCAD | 31225 | 4 | — | 0480-tools-1.js |
| pickCad | 31231 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31256 | 8 | — | 0480-tools-1.js |
| cadArrived | 31264 | 26 | — | 0480-tools-1.js |
| loadAR | 31291 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31294 | 4 | — | 0480-tools-1.js |
| arApi | 31300 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31307 | 3 | — | 0480-tools-1.js |
| loadTech | 31313 | 4 | — | 0480-tools-1.js |
| jsonOf | 31317 | 1 | — | 0480-tools-1.js |
| techApi | 31318 | 23 | — | 0480-tools-1.js |
| openTech | 31341 | 3 | — | 0480-tools-1.js |
| addToolLine | 31346 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31359 | 1 | — | 0480-tools-1.js |
| itKindOf | 31364 | 15 | — | 0480-tools-1.js |
| itWork | 31379 | 4 | — | 0480-tools-1.js |
| itPreview | 31384 | 8 | — | 0480-tools-1.js |
| itCommit | 31393 | 8 | — | 0480-tools-1.js |
| updateItBand | 31404 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31420 | 3 | — | 0480-tools-1.js |
| useTool | 31423 | 11 | — | 0480-tools-1.js |
| toolRow | 31434 | 5 | — | 0480-tools-1.js |
| openTools | 31439 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31482 | 2 | — | 0480-tools-1.js |
| PV | 31485 | 23 | — | 0480-tools-1.js |
| PHYS | 31510 | 144 | — | 0480-tools-1.js |
| sigDigits | 31655 | 8 | — | 0480-tools-1.js |
| sigRound | 31665 | 13 | — | 0480-tools-1.js |
| unitShow | 31679 | 1 | — | 0480-tools-1.js |
| supNum | 31680 | 1 | — | 0480-tools-1.js |
| unitDim | 31683 | 8 | — | 0480-tools-1.js |
| physValue | 31693 | 11 | — | 0480-tools-1.js |
| physParse | 31705 | 6 | — | 0480-tools-1.js |
| physSolve | 31712 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31752 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31951 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31952 | 1 | — | 0480-tools-1.js |
| prRng | 31955 | 5 | — | 0480-tools-1.js |
| prGcd | 31960 | 1 | — | 0480-tools-1.js |
| prQ | 31961 | 1 | — | 0480-tools-1.js |
| prQtext | 31962 | 1 | — | 0480-tools-1.js |
| prPoly | 31965 | 9 | — | 0480-tools-1.js |
| prMake | 31975 | 75 | — | 0480-tools-1.js |
| prSteps | 32051 | 1 | — | 0480-tools-1.js |
| prAsk | 32052 | 6 | — | 0480-tools-1.js |
| prAnswer | 32059 | 8 | — | 0480-tools-1.js |
| prParts | 32068 | 7 | — | 0480-tools-1.js |
| prJudge | 32076 | 23 | — | 0480-tools-1.js |
| prHint | 32100 | 11 | — | 0480-tools-1.js |
| prRedo | 32111 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32112 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32113 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32117 | 2 | — | 0480-tools-1.js |
| prIsIT | 32119 | 1 | — | 0480-tools-1.js |
| prSub | 32120 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32121 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32122 | 76 | — | 0480-tools-1.js |
| prAskIT | 32198 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32224 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32236 | 18 | — | 0480-tools-1.js |
| prHintIT | 32255 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32283 | 32 | — | 0480-tools-1.js |
| itGoName | 32431 | 6 | — | 0490-tools-2.js |
| itGo | 32437 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32442 | 23 | — | 0490-tools-2.js |
| openITIndex | 32465 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32479 | 13 | — | 0490-tools-2.js |
| prPrint | 32492 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32502 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32612 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32696 | 1 | — | 0490-tools-2.js |
| cardOf | 32705 | 1 | — | 0490-tools-2.js |
| levelName | 32706 | 1 | — | 0490-tools-2.js |
| openLearn | 32707 | 30 | — | 0490-tools-2.js |
| cardGraph | 32738 | 34 | — | 0490-tools-2.js |
| cardExample | 32775 | 18 | — | 0490-tools-2.js |
| cardSection | 32793 | 1 | — | 0490-tools-2.js |
| symLearned | 32810 | 1 | — | 0490-tools-2.js |
| symDictInto | 32811 | 26 | — | 0490-tools-2.js |
| symExample | 32839 | 5 | — | 0490-tools-2.js |
| symSlider | 32845 | 25 | — | 0490-tools-2.js |
| openSymCard | 32871 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32898 | 33 | — | 0490-tools-2.js |
| openCard | 32932 | 34 | — | 0490-tools-2.js |
| autoArgs | 32967 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32977 | 27 | — | 0490-tools-2.js |
| keyWhere | 33008 | 8 | — | 0490-tools-2.js |
| howShown | 33016 | 1 | — | 0490-tools-2.js |
| howGo | 33017 | 1 | — | 0490-tools-2.js |
| howRow | 33018 | 9 | — | 0490-tools-2.js |
| cardForLine | 33028 | 24 | — | 0490-tools-2.js |
| cardKeys | 33053 | 1 | — | 0490-tools-2.js |
| cardHow | 33058 | 7 | — | 0490-tools-2.js |
| lsE | 33066 | 1 | — | 0490-tools-2.js |
| lsS | 33067 | 1 | — | 0490-tools-2.js |
| lessonFill | 33078 | 10 | — | 0490-tools-2.js |
| prHow | 33089 | 1 | — | 0490-tools-2.js |
| unitSheet | 33092 | 10 | — | 0490-tools-2.js |
| newestLine | 33105 | 1 | — | 0490-tools-2.js |
| openToolId | 33106 | 1 | — | 0490-tools-2.js |
| open3dTry | 33107 | 7 | — | 0490-tools-2.js |
| needLine | 33114 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33115 | 36 | — | 0490-tools-2.js |
| openAppCard | 33151 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33170 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33175 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33183 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33195 | 8 | — | 0500-lists.js |
| openLists | 33203 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33213 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33272 | 2 | — | 0510-result-actions.js |
| copyActs | 33274 | 1 | — | 0510-result-actions.js |
| valueSheet | 33275 | 6 | — | 0510-result-actions.js |
| resultSheet | 33283 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33297 | 7 | — | 0510-result-actions.js |
| keepResult | 33309 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33476 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33678 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33714 | 10 | — | 0520-settings.js |
| fitBar | 33730 | 8 | — | 0520-settings.js |
| fitEntry | 33748 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33764 | 10 | — | 0520-settings.js |
| precisionSheet | 33775 | 14 | — | 0520-settings.js |
| cycle | 33789 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33815 | 5 | — | 0530-about.js |
| shareApp | 33821 | 6 | — | 0530-about.js |
| sendFeedback | 33829 | 9 | — | 0530-about.js |
| openAbout | 33838 | 51 | — | 0530-about.js |
| loadLicenses | 33890 | 10 | — | 0530-about.js |
| openLicenses | 33900 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33930 | 1 | — | 0540-pro.js |
| proPrompt | 33936 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33973 | 5 | — | 0540-pro.js |
| openTerms | 33981 | 1 | — | 0540-pro.js |
| cautionLine | 33987 | 4 | — | 0540-pro.js |
| joinSentences | 33992 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33997 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34009 | 1 | — | 0540-pro.js |
| PRO_LINE | 34011 | 24 | — | 0540-pro.js |
| PRO_INFO | 34036 | 32 | — | 0540-pro.js |
| proFeatures | 34072 | 7 | — | 0540-pro.js |
| proIco | 34102 | 6 | — | 0540-pro.js |
| freeFeatures | 34109 | 6 | — | 0540-pro.js |
| openPro | 34115 | 7 | — | 0540-pro.js |
| proStrip | 34126 | 18 | — | 0540-pro.js |
| fillPro | 34144 | 78 | — | 0540-pro.js |
| buyPro | 34222 | 4 | — | 0540-pro.js |
| restorePro | 34226 | 5 | — | 0540-pro.js |
| proChanged | 34232 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34248 | 30 | — | 0550-export.js |
| plainNumber | 34283 | 10 | — | 0550-export.js |
| clearHistImport | 34301 | 4 | histImport | 0550-export.js |
| importHistory | 34305 | 6 | histImport | 0550-export.js |
| csvContext | 34326 | 6 | — | 0550-export.js |
| readContext | 34332 | 13 | — | 0550-export.js |
| mapSnapshot | 34345 | 1 | — | 0550-export.js |
| fitFormOk | 34350 | 1 | — | 0550-export.js |
| histArith | 34356 | 28 | — | 0550-export.js |
| histValueOk | 34384 | 1 | — | 0550-export.js |
| histDec | 34392 | 1 | — | 0550-export.js |
| histKindCell | 34400 | 1 | — | 0550-export.js |
| histValueCell | 34407 | 1 | — | 0550-export.js |
| histSolFits | 34410 | 9 | — | 0550-export.js |
| histValueFits | 34422 | 21 | — | 0550-export.js |
| histToolFromFile | 34447 | 15 | — | 0550-export.js |
| histKeyExpr | 34463 | 1 | — | 0550-export.js |
| histFromComma | 34465 | 7 | — | 0550-export.js |
| histFromFile | 34476 | 6 | — | 0550-export.js |
| histExprFromFile | 34485 | 4 | — | 0550-export.js |
| histMinute | 34491 | 1 | — | 0550-export.js |
| histFileSame | 34504 | 23 | — | 0550-export.js |
| histAnswerKey | 34530 | 6 | — | 0550-export.js |
| histSameLine | 34539 | 2 | — | 0550-export.js |
| renumberRead | 34545 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34560 | 6 | — | 0550-export.js |
| parseHistoryFile | 34567 | 91 | — | 0550-export.js |
| histCsvKey | 34683 | 1 | — | 0550-export.js |
| readHistoryFile | 34692 | 85 | histPinned | 0550-export.js |
| historyFileText | 34781 | 1 | — | 0550-export.js |
| exportHistory | 34784 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34815 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34820 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34828 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34838 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34844 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34853 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34871 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34901 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34924 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34931 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34966 | 7 | — | 0570-back-pause.js |
| resetKeys | 34977 | 5 | — | 0570-back-pause.js |
| resetSheet | 34982 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35007 | 12 | — | 0570-back-pause.js |
| undoReady | 35021 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35025 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35027 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35030 | 7 | — | 0570-back-pause.js |
| resetAll | 35037 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35067 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35073 | 10 | — | 0570-back-pause.js |
| resetUndo | 35083 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35143 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35152 | 4 | — | 0570-back-pause.js |
| plainObj | 35156 | 1 | — | 0570-back-pause.js |
| keptInner | 35158 | 1 | — | 0570-back-pause.js |
| nameOk | 35160 | 1 | — | 0570-back-pause.js |
| textOk | 35161 | 1 | — | 0570-back-pause.js |
| defVarOk | 35162 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35163 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35166 | 2 | — | 0570-back-pause.js |
| backupValue | 35169 | 53 | — | 0570-back-pause.js |
| backupCheck | 35225 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35274 | 4 | — | 0570-back-pause.js |
| utf8Size | 35299 | 10 | — | 0570-back-pause.js |
| megabytes | 35309 | 1 | — | 0570-back-pause.js |
| groupedInt | 35310 | 1 | — | 0570-back-pause.js |
| backupOver | 35312 | 35 | — | 0570-back-pause.js |
| backupData | 35348 | 23 | — | 0570-back-pause.js |
| backupExport | 35371 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35408 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35422 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35440 | 13 | — | 0570-back-pause.js |
| backupArrived | 35454 | 7 | — | 0570-back-pause.js |
| backupSheet | 35462 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35492 | 12 | — | 0570-back-pause.js |
| backupApply | 35504 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35552 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35553 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35586 | 3 | — | 0580-boot.js |
| activeSkin | 35589 | 1 | — | 0580-boot.js |
| skinFace | 35591 | 6 | — | 0580-boot.js |
| openSettingAt | 35598 | 8 | — | 0580-boot.js |
| openThemes | 35607 | 5 | — | 0580-boot.js |
| closeSkinTip | 35617 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35618 | 21 | skinTip | 0580-boot.js |
| tellBars | 35642 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35652 | 7 | — | 0580-boot.js |
| addKeyHint | 35660 | 4 | — | 0580-boot.js |
| syncKeyHints | 35664 | 6 | — | 0580-boot.js |
| fitKeyHints | 35672 | 13 | — | 0580-boot.js |
| applyTheme | 35686 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35717 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35741 | 20 | — | 0580-boot.js |
| chooseLanguage | 35764 | 5 | — | 0580-boot.js |
| langAutoLabel | 35770 | 5 | — | 0580-boot.js |
| langAutoNote | 35775 | 1 | — | 0580-boot.js |
| setLanguage | 35776 | 25 | — | 0580-boot.js |
| boot | 35825 | 28 | — | 0580-boot.js |
| startupMark | 35858 | 8 | — | 0580-boot.js |
| startEngine | 35866 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
