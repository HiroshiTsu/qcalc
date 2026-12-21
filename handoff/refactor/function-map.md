# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,890、ページの関数の一番上の関数 1,566、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22264 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30011 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29057 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23637 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22008 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5021 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26912 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25058 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15831 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33441 | 202 | settings | 0520-settings.js |
| openPlot | 13000 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21094 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24276 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31717 | 191 | tools | 0480-tools-1.js |
| openWhole | 8624 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18417 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20088 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19179 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16054 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20886 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30745 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28658 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25365 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31475 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16619 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15576 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10835 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15331 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13677 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20560 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10983 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27142 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10357 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25538 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7778 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25666 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28931 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11860 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35518 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 4998 | 3 | 2 | commit, commitWork |
| stopping | 4998 | 3 | 2 | commit, commitWork |
| skinTip | 35583 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4998 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11322 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11860 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34263 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26357 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| engineName | 33770 | 3 | 1 | startEngine |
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
| renderHistory | 7779 | 39 | histPinned, olderLeft | 0120-giac-3.js |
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
| openWhole | 8624 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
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
| openSteps | 10226 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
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
| snapEntry | 10690 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10691 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10693 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10728 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10744 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10762 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10763 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10774 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10787 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10821 | 11 | — | 0150-a-line-of-the.js |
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
| updateSuggest | 12228 | 12 | — | 0170-catalogs.js |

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
| computeImplicit | 12432 | 50 | — | 0180-plot.js |
| implicitWindow | 12483 | 8 | — | 0180-plot.js |
| shownExpr | 12494 | 1 | — | 0180-plot.js |
| setItems | 12495 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12535 | 1 | — | 0190-sliders.js |
| sliderLetters | 12537 | 13 | — | 0190-sliders.js |
| withSliders | 12551 | 4 | — | 0190-sliders.js |
| sliderOf | 12558 | 9 | — | 0190-sliders.js |
| sliderSet | 12567 | 5 | — | 0190-sliders.js |
| sliderNum | 12573 | 5 | — | 0190-sliders.js |
| sliderValues | 12578 | 5 | — | 0190-sliders.js |
| sliderShown | 12583 | 1 | — | 0190-sliders.js |
| sliderBox | 12586 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12712 | 22 | — | 0190-sliders.js |
| sliderGif | 12736 | 39 | — | 0190-sliders.js |
| frameWithBand | 12776 | 12 | — | 0190-sliders.js |
| closedCurve | 12790 | 6 | — | 0190-sliders.js |
| selfCrossings | 12802 | 35 | — | 0190-sliders.js |
| crossesItself | 12837 | 38 | — | 0190-sliders.js |
| overlapShare | 12878 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12914 | 1 | — | 0190-sliders.js |
| curveValue | 12915 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12929 | 23 | — | 0190-sliders.js |
| computeCurves | 12952 | 9 | — | 0190-sliders.js |
| curvesBox | 12962 | 8 | — | 0190-sliders.js |
| drawCurves | 12970 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12990 | 10 | — | 0190-sliders.js |
| openPlot | 13000 | 197 | — | 0190-sliders.js |
| openPlotWith | 13205 | 30 | — | 0190-sliders.js |
| askEngine | 13241 | 4 | — | 0190-sliders.js |
| numValue | 13249 | 4 | — | 0190-sliders.js |
| exactText | 13254 | 4 | — | 0190-sliders.js |
| applyPending | 13259 | 45 | — | 0190-sliders.js |
| compute | 13304 | 92 | — | 0190-sliders.js |
| autoView | 13396 | 50 | — | 0190-sliders.js |
| ctlRoom | 13447 | 4 | — | 0190-sliders.js |
| withoutRoom | 13452 | 5 | — | 0190-sliders.js |
| gifRoom | 13458 | 5 | — | 0190-sliders.js |
| niceStep | 13463 | 6 | — | 0190-sliders.js |
| engineNum | 13470 | 3 | — | 0190-sliders.js |
| fmt | 13474 | 7 | — | 0190-sliders.js |
| gridValues | 13483 | 8 | — | 0190-sliders.js |
| viewOk | 13492 | 4 | — | 0190-sliders.js |
| draw | 13496 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13607 | 27 | — | 0190-sliders.js |
| shortValue | 13636 | 10 | — | 0190-sliders.js |
| zoom | 13646 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13677 | 134 | — | 0190-sliders.js |
| showPoint | 13811 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13837 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13886 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13887 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13892 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13908 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13912 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13913 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13928 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13955 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13965 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13986 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14038 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14042 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14045 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14054 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14065 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14076 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14087 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14111 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14124 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14145 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14152 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14159 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14178 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14198 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14211 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14240 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14245 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14258 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14268 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14287 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14310 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14316 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14323 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14342 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14368 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14380 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14393 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14400 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14401 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14403 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14404 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14410 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14427 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14454 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14522 | 56 | — | 0230-area.js |
| syncAreaBox | 14579 | 8 | — | 0230-area.js |
| setAreaOpen | 14589 | 11 | — | 0230-area.js |
| revToggled | 14602 | 11 | — | 0230-area.js |
| revFailed | 14621 | 6 | — | 0230-area.js |
| revLit | 14627 | 1 | — | 0230-area.js |
| revTo3d | 14628 | 25 | — | 0230-area.js |
| revHint | 14655 | 5 | — | 0230-area.js |
| revReady | 14662 | 7 | — | 0230-area.js |
| buildShapes | 14673 | 27 | — | 0230-area.js |
| buildShapes2d | 14700 | 1 | — | 0230-area.js |
| drawShape2d | 14703 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14714 | 19 | — | 0230-area.js |
| areaG | 14733 | 1 | — | 0230-area.js |
| areaTyped | 14737 | 1 | — | 0230-area.js |
| areaPairChanged | 14738 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14805 | 16 | — | 0230-area.js |
| findCrossings | 14823 | 32 | — | 0230-area.js |
| niceNumber | 14857 | 14 | — | 0230-area.js |
| short | 14871 | 1 | — | 0230-area.js |
| numberPart | 14873 | 4 | — | 0230-area.js |
| splitRoots | 14878 | 8 | — | 0230-area.js |
| computeArea | 14889 | 10 | — | 0230-area.js |
| areaKey | 14900 | 4 | — | 0230-area.js |
| showAreaMode | 14904 | 7 | — | 0230-area.js |
| setAreaMode | 14911 | 11 | — | 0230-area.js |
| revealArea | 14923 | 9 | — | 0230-area.js |
| computeAreaOnly | 14933 | 72 | — | 0230-area.js |
| numberPartVec | 15005 | 1 | — | 0230-area.js |
| seriesY | 15008 | 11 | — | 0230-area.js |
| drawArea | 15019 | 88 | — | 0230-area.js |
| fmtK | 15108 | 5 | — | 0230-area.js |
| revState | 15114 | 4 | — | 0230-area.js |
| revUndoable | 15118 | 12 | — | 0230-area.js |
| revRestore | 15130 | 7 | — | 0230-area.js |
| revOpen | 15138 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15157 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15158 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15160 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15165 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15175 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15178 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15191 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15225 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15232 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15240 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15260 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15270 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15274 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15329 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15331 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15469 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15496 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15576 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15720 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15752 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15765 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15781 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15782 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15784 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15796 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15809 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15816 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15820 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15831 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16037 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16054 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16220 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16238 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16241 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16265 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16285 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16292 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16317 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16330 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16396 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16510 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16545 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16558 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16588 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16610 | 1 | — | 0260-volume.js |
| shapeTo3d | 16612 | 7 | — | 0260-volume.js |
| buildVolume3d | 16619 | 143 | — | 0260-volume.js |
| volumeAuto | 16764 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16776 | 6 | — | 0260-volume.js |
| drawSphere | 16784 | 25 | — | 0260-volume.js |
| clearVolume | 16810 | 8 | — | 0260-volume.js |
| setVolumeShade | 16820 | 15 | — | 0260-volume.js |
| solidNow | 16843 | 7 | — | 0260-volume.js |
| showSolidValues | 16850 | 17 | — | 0260-volume.js |
| solidRefresh | 16868 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16873 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16880 | 30 | — | 0260-volume.js |
| volumeSetup | 16911 | 10 | — | 0260-volume.js |
| realRegion | 16931 | 9 | — | 0260-volume.js |
| findRealRegion | 16940 | 58 | — | 0260-volume.js |
| signChanges | 16999 | 9 | — | 0260-volume.js |
| polar | 17008 | 1 | — | 0260-volume.js |
| regionExpr | 17011 | 6 | — | 0260-volume.js |
| regionNumeric | 17019 | 10 | — | 0260-volume.js |
| regionDigits | 17030 | 1 | — | 0260-volume.js |
| regionExact | 17036 | 1 | — | 0260-volume.js |
| regionIntegral | 17039 | 9 | — | 0260-volume.js |
| aboutValue | 17049 | 1 | — | 0260-volume.js |
| computeVolume | 17052 | 32 | — | 0260-volume.js |
| encOffer | 17087 | 9 | — | 0260-volume.js |
| computeSurface | 17098 | 64 | — | 0260-volume.js |
| encD | 17185 | 1 | — | 0260-volume.js |
| encGrid | 17187 | 5 | — | 0260-volume.js |
| encParts | 17193 | 22 | — | 0260-volume.js |
| encEdge | 17217 | 14 | — | 0260-volume.js |
| nearSimples | 17232 | 12 | — | 0260-volume.js |
| nearSimple | 17244 | 1 | — | 0260-volume.js |
| shiftSq | 17246 | 1 | — | 0260-volume.js |
| encValues | 17248 | 1 | — | 0260-volume.js |
| encRound | 17250 | 39 | — | 0260-volume.js |
| encRect | 17291 | 33 | — | 0260-volume.js |
| encSum | 17326 | 28 | — | 0260-volume.js |
| encNumeric | 17356 | 6 | — | 0260-volume.js |
| encText | 17363 | 12 | — | 0260-volume.js |
| encExpr | 17377 | 13 | — | 0260-volume.js |
| encIntegral | 17392 | 20 | — | 0260-volume.js |
| encRegion | 17415 | 34 | — | 0260-volume.js |
| computeEnclosed | 17450 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17540 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17541 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17555 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17572 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17574 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17673 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17745 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17762 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17762 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17764 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17771 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17786 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17794 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17800 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17834 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17844 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17856 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17940 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17946 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17964 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18037 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18039 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18048 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18073 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18104 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18170 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18190 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18203 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18214 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18215 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18221 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18271 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18272 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18278 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18302 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18311 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18342 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18349 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18352 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18359 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18377 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18381 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18404 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18411 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18416 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18417 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18597 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18610 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18660 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18668 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18684 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18718 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18736 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18737 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18744 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18750 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18762 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18767 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18782 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18801 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18822 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18872 | 10 | — | 0290-3d-plot-1.js |
| labText | 18883 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18886 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18887 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18898 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18913 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18918 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18937 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18952 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18981 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18983 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18985 | 1 | — | 0290-3d-plot-1.js |
| digits | 18987 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18997 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19001 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19008 | 29 | — | 0290-3d-plot-1.js |
| digText | 19038 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19047 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19049 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19051 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19055 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19067 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19147 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19156 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19172 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19179 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19348 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19375 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19404 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19425 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19437 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19450 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19463 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19523 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19526 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19555 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19633 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19664 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19706 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19752 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19759 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19765 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19774 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19779 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19785 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19786 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19787 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19791 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19792 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19793 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19801 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19853 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19877 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19934 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19964 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19995 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20019 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20026 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20081 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20088 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20299 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20318 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20361 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20364 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20365 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20367 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20371 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20377 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20492 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20540 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20560 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20695 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20708 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20765 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20886 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21051 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21094 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21294 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21315 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21317 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21328 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21347 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21378 | 1 | — | 0310-3d-plot-3.js |
| pp | 21380 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21383 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21390 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21400 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21407 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21445 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21485 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21493 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21500 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21530 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21532 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21539 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21556 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21570 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21645 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21760 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21830 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21859 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21912 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21937 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21996 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22008 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22260 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22264 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23047 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23060 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23081 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23112 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23332 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23333 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23335 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23344 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23345 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23347 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23350 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23351 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23357 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23368 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23369 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23382 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23415 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23427 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23447 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23470 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23494 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23515 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23530 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23550 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23575 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23585 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23608 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23637 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24161 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24167 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24169 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24188 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24246 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24250 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24256 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24264 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24276 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24478 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24481 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24484 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24485 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24486 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24512 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24519 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24531 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24540 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24560 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24583 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24589 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24593 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24612 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24650 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24694 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24728 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24730 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24731 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24737 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24739 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24751 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24764 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24776 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24787 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24806 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24819 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24841 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24848 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24860 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24865 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24910 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24938 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24953 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24990 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25058 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25269 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25294 | 14 | — | 0380-user-definitions.js |
| noteNames | 25309 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25325 | 26 | — | 0380-user-definitions.js |
| renameDef | 25355 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25364 | 1 | — | 0380-user-definitions.js |
| openDefs | 25365 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25512 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25520 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25539 | 9 | — | 0390-exchange-rates.js |
| openRates | 25548 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25582 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25592 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25593 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25602 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25613 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25623 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25667 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25687 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25698 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25711 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25724 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25725 | 30 | — | 0400-history-search-selection.js |
| selKey | 25760 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25761 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25775 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25799 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25803 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25822 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25830 | 12 | — | 0400-history-search-selection.js |
| selMore | 25842 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25912 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25917 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25928 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25933 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25949 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25958 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25983 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26008 | 12 | — | 0410-memory-keys.js |
| showMemory | 26020 | 6 | — | 0410-memory-keys.js |
| memOp | 26032 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26049 | 3 | — | 0410-memory-keys.js |
| memAdd | 26052 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26102 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26119 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26129 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26135 | 5 | — | 0420-what-is-new.js |
| closeNews | 26142 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26143 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26188 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26211 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26212 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26215 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26226 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26228 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26257 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26267 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26272 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26281 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26331 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26333 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26349 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26358 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26367 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26385 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26407 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26425 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26434 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26451 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26454 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26460 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26469 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26479 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26490 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26513 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26534 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26535 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26549 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26555 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26561 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26576 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26680 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26687 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26715 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26721 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26730 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26737 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26746 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26751 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26756 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26757 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26758 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26767 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26772 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26783 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26790 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26814 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26817 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26834 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26865 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26872 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26875 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26878 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26882 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26893 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26912 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27127 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27145 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27147 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27155 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27158 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27167 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27174 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27181 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27209 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27210 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27214 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27226 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27240 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27302 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27335 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27424 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27437 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27470 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27533 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27535 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27571 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27578 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27580 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27581 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27583 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27583 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27584 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27586 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27588 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27589 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27592 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27596 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27596 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27598 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27599 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27600 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27602 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27604 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27617 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27623 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27626 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27627 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27631 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27692 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27702 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27712 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27815 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27890 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27940 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28013 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28053 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28058 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28064 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28122 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28131 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28152 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28153 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28155 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28159 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28205 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28224 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28230 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28236 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28282 | 1 | — | 0450-conversion.js |
| fuelFrom | 28283 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28286 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28305 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28307 | 5 | — | 0460-statistics-1.js |
| statNum | 28313 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28328 | 5 | — | 0460-statistics-1.js |
| statVal | 28337 | 4 | — | 0460-statistics-1.js |
| statPlain | 28348 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28369 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28381 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28392 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28405 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28412 | 4 | — | 0460-statistics-1.js |
| statMedian | 28422 | 1 | — | 0460-statistics-1.js |
| statSum | 28426 | 5 | — | 0460-statistics-1.js |
| statOne | 28432 | 17 | — | 0460-statistics-1.js |
| allSame | 28452 | 1 | — | 0460-statistics-1.js |
| statLine | 28455 | 17 | — | 0460-statistics-1.js |
| statR2 | 28474 | 10 | — | 0460-statistics-1.js |
| statModels | 28485 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28604 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28614 | 14 | — | 0460-statistics-1.js |
| slipKey | 28656 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28658 | 155 | — | 0460-statistics-1.js |
| importDecode | 28828 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28845 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28866 | 7 | — | 0460-statistics-1.js |
| importParse | 28874 | 33 | — | 0460-statistics-1.js |
| importFailText | 28907 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28918 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28933 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29008 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29032 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29038 | 2 | — | 0460-statistics-1.js |
| noteWord | 29041 | 1 | — | 0460-statistics-1.js |
| noteUses | 29043 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29057 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29720 | 9 | — | 0460-statistics-1.js |
| DISTS | 29730 | 7 | — | 0460-statistics-1.js |
| distCheck | 29739 | 7 | — | 0460-statistics-1.js |
| distPdf | 29747 | 14 | — | 0460-statistics-1.js |
| distMoments | 29782 | 7 | — | 0470-statistics-2.js |
| distRange | 29789 | 8 | — | 0470-statistics-2.js |
| distExpr | 29803 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29820 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29863 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29891 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29907 | 8 | — | 0470-statistics-2.js |
| tickNum | 29915 | 1 | — | 0470-statistics-2.js |
| binStep | 29919 | 10 | — | 0470-statistics-2.js |
| statPoly | 29930 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29951 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29953 | 1 | — | 0470-statistics-2.js |
| statsNow | 29959 | 1 | — | 0470-statistics-2.js |
| statsWith | 29963 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29974 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29997 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30011 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30745 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31110 | 1 | — | 0480-tools-1.js |
| toolMatches | 31111 | 6 | — | 0480-tools-1.js |
| toolTexts | 31122 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31135 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31144 | 4 | — | 0480-tools-1.js |
| toolMoment | 31153 | 1 | — | 0480-tools-1.js |
| toolCopy | 31154 | 1 | — | 0480-tools-1.js |
| toolKeep | 31155 | 1 | — | 0480-tools-1.js |
| toolMemo | 31157 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31158 | 1 | — | 0480-tools-1.js |
| itApi | 31159 | 8 | — | 0480-tools-1.js |
| loadCAD | 31168 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31174 | 4 | — | 0480-tools-1.js |
| cadApi | 31178 | 12 | — | 0480-tools-1.js |
| openCAD | 31190 | 4 | — | 0480-tools-1.js |
| pickCad | 31196 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31221 | 8 | — | 0480-tools-1.js |
| cadArrived | 31229 | 26 | — | 0480-tools-1.js |
| loadAR | 31256 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31259 | 4 | — | 0480-tools-1.js |
| arApi | 31265 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31272 | 3 | — | 0480-tools-1.js |
| loadTech | 31278 | 4 | — | 0480-tools-1.js |
| jsonOf | 31282 | 1 | — | 0480-tools-1.js |
| techApi | 31283 | 23 | — | 0480-tools-1.js |
| openTech | 31306 | 3 | — | 0480-tools-1.js |
| addToolLine | 31311 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31324 | 1 | — | 0480-tools-1.js |
| itKindOf | 31329 | 15 | — | 0480-tools-1.js |
| itWork | 31344 | 4 | — | 0480-tools-1.js |
| itPreview | 31349 | 8 | — | 0480-tools-1.js |
| itCommit | 31358 | 8 | — | 0480-tools-1.js |
| updateItBand | 31369 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31385 | 3 | — | 0480-tools-1.js |
| useTool | 31388 | 11 | — | 0480-tools-1.js |
| toolRow | 31399 | 5 | — | 0480-tools-1.js |
| openTools | 31404 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31447 | 2 | — | 0480-tools-1.js |
| PV | 31450 | 23 | — | 0480-tools-1.js |
| PHYS | 31475 | 144 | — | 0480-tools-1.js |
| sigDigits | 31620 | 8 | — | 0480-tools-1.js |
| sigRound | 31630 | 13 | — | 0480-tools-1.js |
| unitShow | 31644 | 1 | — | 0480-tools-1.js |
| supNum | 31645 | 1 | — | 0480-tools-1.js |
| unitDim | 31648 | 8 | — | 0480-tools-1.js |
| physValue | 31658 | 11 | — | 0480-tools-1.js |
| physParse | 31670 | 6 | — | 0480-tools-1.js |
| physSolve | 31677 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31717 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31916 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31917 | 1 | — | 0480-tools-1.js |
| prRng | 31920 | 5 | — | 0480-tools-1.js |
| prGcd | 31925 | 1 | — | 0480-tools-1.js |
| prQ | 31926 | 1 | — | 0480-tools-1.js |
| prQtext | 31927 | 1 | — | 0480-tools-1.js |
| prPoly | 31930 | 9 | — | 0480-tools-1.js |
| prMake | 31940 | 75 | — | 0480-tools-1.js |
| prSteps | 32016 | 1 | — | 0480-tools-1.js |
| prAsk | 32017 | 6 | — | 0480-tools-1.js |
| prAnswer | 32024 | 8 | — | 0480-tools-1.js |
| prParts | 32033 | 7 | — | 0480-tools-1.js |
| prJudge | 32041 | 23 | — | 0480-tools-1.js |
| prHint | 32065 | 11 | — | 0480-tools-1.js |
| prRedo | 32076 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32077 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32078 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32082 | 2 | — | 0480-tools-1.js |
| prIsIT | 32084 | 1 | — | 0480-tools-1.js |
| prSub | 32085 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32086 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32087 | 76 | — | 0480-tools-1.js |
| prAskIT | 32163 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32189 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32201 | 18 | — | 0480-tools-1.js |
| prHintIT | 32220 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32248 | 32 | — | 0480-tools-1.js |
| itGoName | 32396 | 6 | — | 0490-tools-2.js |
| itGo | 32402 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32407 | 23 | — | 0490-tools-2.js |
| openITIndex | 32430 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32444 | 13 | — | 0490-tools-2.js |
| prPrint | 32457 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32467 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32577 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32661 | 1 | — | 0490-tools-2.js |
| cardOf | 32670 | 1 | — | 0490-tools-2.js |
| levelName | 32671 | 1 | — | 0490-tools-2.js |
| openLearn | 32672 | 30 | — | 0490-tools-2.js |
| cardGraph | 32703 | 34 | — | 0490-tools-2.js |
| cardExample | 32740 | 18 | — | 0490-tools-2.js |
| cardSection | 32758 | 1 | — | 0490-tools-2.js |
| symLearned | 32775 | 1 | — | 0490-tools-2.js |
| symDictInto | 32776 | 26 | — | 0490-tools-2.js |
| symExample | 32804 | 5 | — | 0490-tools-2.js |
| symSlider | 32810 | 25 | — | 0490-tools-2.js |
| openSymCard | 32836 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32863 | 33 | — | 0490-tools-2.js |
| openCard | 32897 | 34 | — | 0490-tools-2.js |
| autoArgs | 32932 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32942 | 27 | — | 0490-tools-2.js |
| keyWhere | 32973 | 8 | — | 0490-tools-2.js |
| howShown | 32981 | 1 | — | 0490-tools-2.js |
| howGo | 32982 | 1 | — | 0490-tools-2.js |
| howRow | 32983 | 9 | — | 0490-tools-2.js |
| cardForLine | 32993 | 24 | — | 0490-tools-2.js |
| cardKeys | 33018 | 1 | — | 0490-tools-2.js |
| cardHow | 33023 | 7 | — | 0490-tools-2.js |
| lsE | 33031 | 1 | — | 0490-tools-2.js |
| lsS | 33032 | 1 | — | 0490-tools-2.js |
| lessonFill | 33043 | 10 | — | 0490-tools-2.js |
| prHow | 33054 | 1 | — | 0490-tools-2.js |
| unitSheet | 33057 | 10 | — | 0490-tools-2.js |
| newestLine | 33070 | 1 | — | 0490-tools-2.js |
| openToolId | 33071 | 1 | — | 0490-tools-2.js |
| open3dTry | 33072 | 7 | — | 0490-tools-2.js |
| needLine | 33079 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33080 | 36 | — | 0490-tools-2.js |
| openAppCard | 33116 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33135 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33140 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33148 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33160 | 8 | — | 0500-lists.js |
| openLists | 33168 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33178 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33237 | 2 | — | 0510-result-actions.js |
| copyActs | 33239 | 1 | — | 0510-result-actions.js |
| valueSheet | 33240 | 6 | — | 0510-result-actions.js |
| resultSheet | 33248 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33262 | 7 | — | 0510-result-actions.js |
| keepResult | 33274 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33441 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33643 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33679 | 10 | — | 0520-settings.js |
| fitBar | 33695 | 8 | — | 0520-settings.js |
| fitEntry | 33713 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33729 | 10 | — | 0520-settings.js |
| precisionSheet | 33740 | 14 | — | 0520-settings.js |
| cycle | 33754 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33780 | 5 | — | 0530-about.js |
| shareApp | 33786 | 6 | — | 0530-about.js |
| sendFeedback | 33794 | 9 | — | 0530-about.js |
| openAbout | 33803 | 51 | — | 0530-about.js |
| loadLicenses | 33855 | 10 | — | 0530-about.js |
| openLicenses | 33865 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33895 | 1 | — | 0540-pro.js |
| proPrompt | 33901 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33938 | 5 | — | 0540-pro.js |
| openTerms | 33946 | 1 | — | 0540-pro.js |
| cautionLine | 33952 | 4 | — | 0540-pro.js |
| joinSentences | 33957 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33962 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33974 | 1 | — | 0540-pro.js |
| PRO_LINE | 33976 | 24 | — | 0540-pro.js |
| PRO_INFO | 34001 | 32 | — | 0540-pro.js |
| proFeatures | 34037 | 7 | — | 0540-pro.js |
| proIco | 34067 | 6 | — | 0540-pro.js |
| freeFeatures | 34074 | 6 | — | 0540-pro.js |
| openPro | 34080 | 7 | — | 0540-pro.js |
| proStrip | 34091 | 18 | — | 0540-pro.js |
| fillPro | 34109 | 78 | — | 0540-pro.js |
| buyPro | 34187 | 4 | — | 0540-pro.js |
| restorePro | 34191 | 5 | — | 0540-pro.js |
| proChanged | 34197 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34213 | 30 | — | 0550-export.js |
| plainNumber | 34248 | 10 | — | 0550-export.js |
| clearHistImport | 34266 | 4 | histImport | 0550-export.js |
| importHistory | 34270 | 6 | histImport | 0550-export.js |
| csvContext | 34291 | 6 | — | 0550-export.js |
| readContext | 34297 | 13 | — | 0550-export.js |
| mapSnapshot | 34310 | 1 | — | 0550-export.js |
| fitFormOk | 34315 | 1 | — | 0550-export.js |
| histArith | 34321 | 28 | — | 0550-export.js |
| histValueOk | 34349 | 1 | — | 0550-export.js |
| histDec | 34357 | 1 | — | 0550-export.js |
| histKindCell | 34365 | 1 | — | 0550-export.js |
| histValueCell | 34372 | 1 | — | 0550-export.js |
| histSolFits | 34375 | 9 | — | 0550-export.js |
| histValueFits | 34387 | 21 | — | 0550-export.js |
| histToolFromFile | 34412 | 15 | — | 0550-export.js |
| histKeyExpr | 34428 | 1 | — | 0550-export.js |
| histFromComma | 34430 | 7 | — | 0550-export.js |
| histFromFile | 34441 | 6 | — | 0550-export.js |
| histExprFromFile | 34450 | 4 | — | 0550-export.js |
| histMinute | 34456 | 1 | — | 0550-export.js |
| histFileSame | 34469 | 24 | — | 0550-export.js |
| histAnswerKey | 34496 | 6 | — | 0550-export.js |
| histSameLine | 34502 | 13 | — | 0550-export.js |
| histMergeOk | 34518 | 1 | — | 0550-export.js |
| renumberRead | 34523 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34538 | 6 | — | 0550-export.js |
| parseHistoryFile | 34545 | 91 | — | 0550-export.js |
| histLoss | 34649 | 1 | — | 0550-export.js |
| histCsvKey | 34650 | 1 | — | 0550-export.js |
| readHistoryFile | 34659 | 85 | histPinned | 0550-export.js |
| historyFileText | 34748 | 1 | — | 0550-export.js |
| exportHistory | 34751 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34782 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34787 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34795 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34805 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34811 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34820 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34838 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34868 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34891 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34898 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34933 | 7 | — | 0570-back-pause.js |
| resetKeys | 34944 | 5 | — | 0570-back-pause.js |
| resetSheet | 34949 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34974 | 12 | — | 0570-back-pause.js |
| undoReady | 34988 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34992 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34994 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34997 | 7 | — | 0570-back-pause.js |
| resetAll | 35004 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35034 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35040 | 10 | — | 0570-back-pause.js |
| resetUndo | 35050 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35110 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35119 | 4 | — | 0570-back-pause.js |
| plainObj | 35123 | 1 | — | 0570-back-pause.js |
| keptInner | 35125 | 1 | — | 0570-back-pause.js |
| nameOk | 35127 | 1 | — | 0570-back-pause.js |
| textOk | 35128 | 1 | — | 0570-back-pause.js |
| defVarOk | 35129 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35130 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35133 | 2 | — | 0570-back-pause.js |
| backupValue | 35136 | 53 | — | 0570-back-pause.js |
| backupCheck | 35192 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35241 | 4 | — | 0570-back-pause.js |
| utf8Size | 35266 | 10 | — | 0570-back-pause.js |
| megabytes | 35276 | 1 | — | 0570-back-pause.js |
| groupedInt | 35277 | 1 | — | 0570-back-pause.js |
| backupOver | 35279 | 35 | — | 0570-back-pause.js |
| backupData | 35315 | 23 | — | 0570-back-pause.js |
| backupExport | 35338 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35375 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35389 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35407 | 13 | — | 0570-back-pause.js |
| backupArrived | 35421 | 7 | — | 0570-back-pause.js |
| backupSheet | 35429 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35459 | 12 | — | 0570-back-pause.js |
| backupApply | 35471 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35519 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35520 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35553 | 3 | — | 0580-boot.js |
| activeSkin | 35556 | 1 | — | 0580-boot.js |
| skinFace | 35558 | 6 | — | 0580-boot.js |
| openSettingAt | 35565 | 8 | — | 0580-boot.js |
| openThemes | 35574 | 5 | — | 0580-boot.js |
| closeSkinTip | 35584 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35585 | 21 | skinTip | 0580-boot.js |
| tellBars | 35609 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35619 | 7 | — | 0580-boot.js |
| addKeyHint | 35627 | 4 | — | 0580-boot.js |
| syncKeyHints | 35631 | 6 | — | 0580-boot.js |
| fitKeyHints | 35639 | 13 | — | 0580-boot.js |
| applyTheme | 35653 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35684 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35708 | 20 | — | 0580-boot.js |
| chooseLanguage | 35731 | 5 | — | 0580-boot.js |
| langAutoLabel | 35737 | 5 | — | 0580-boot.js |
| langAutoNote | 35742 | 1 | — | 0580-boot.js |
| setLanguage | 35743 | 25 | — | 0580-boot.js |
| boot | 35792 | 28 | — | 0580-boot.js |
| startupMark | 35825 | 8 | — | 0580-boot.js |
| startEngine | 35833 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
