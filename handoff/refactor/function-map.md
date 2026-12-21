# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,842、ページの関数の一番上の関数 1,566、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22216 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29963 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29009 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23589 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21960 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5021 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26864 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25010 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15788 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33393 | 202 | settings | 0520-settings.js |
| liquidPaint | 21046 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24228 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPlot | 12994 | 193 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31669 | 191 | tools | 0480-tools-1.js |
| openWhole | 8624 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18371 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20040 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19133 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16011 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20838 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30697 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28610 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25317 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31427 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16575 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15533 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10834 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15288 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13655 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20512 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10982 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27094 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10357 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25490 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7778 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25618 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28883 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11859 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35470 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 4998 | 3 | 2 | commit, commitWork |
| stopping | 4998 | 3 | 2 | commit, commitWork |
| skinTip | 35535 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1465 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4998 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11321 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11859 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11859 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34215 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26309 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| olderJob | 7778 | 3 | 1 | renderHistory |
| engineName | 33722 | 3 | 1 | startEngine |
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
| applyHistEdit | 10834 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10974 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10983 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11000 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11009 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11030 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11036 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11057 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11063 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11073 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11088 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11120 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11125 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11164 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11183 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11227 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11294 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11302 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11322 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11327 | 14 | — | 0160-examples.js |
| runStarter | 11341 | 6 | nextOpts | 0160-examples.js |
| useExample | 11489 | 5 | — | 0160-examples.js |
| openExamples | 11494 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11528 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11563 | 7 | — | 0170-catalogs.js |
| catName | 11607 | 1 | — | 0170-catalogs.js |
| openCatalog | 11726 | 73 | — | 0170-catalogs.js |
| catalogRow | 11799 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11832 | 11 | — | 0170-catalogs.js |
| useItem | 11843 | 5 | — | 0170-catalogs.js |
| unitText | 11885 | 5 | — | 0170-catalogs.js |
| loadSugData | 11890 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11897 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11925 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11941 | 15 | — | 0170-catalogs.js |
| unitsIn | 11958 | 14 | — | 0170-catalogs.js |
| unitNote | 11972 | 1 | — | 0170-catalogs.js |
| conversionChips | 11974 | 13 | — | 0170-catalogs.js |
| nameChips | 11989 | 40 | — | 0170-catalogs.js |
| unitCategory | 12030 | 4 | — | 0170-catalogs.js |
| showSuggest | 12034 | 11 | — | 0170-catalogs.js |
| applySuggest | 12046 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12067 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12107 | 62 | — | 0170-catalogs.js |
| argContext | 12174 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12192 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12227 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12255 | 1 | — | 0180-plot.js |
| topParts | 12257 | 12 | — | 0180-plot.js |
| topEquals | 12270 | 9 | — | 0180-plot.js |
| lineItems | 12282 | 28 | — | 0180-plot.js |
| equal2dKey | 12314 | 1 | — | 0180-plot.js |
| equal2dFor | 12315 | 9 | — | 0180-plot.js |
| plotItems | 12324 | 7 | — | 0180-plot.js |
| itemDefines | 12334 | 1 | — | 0180-plot.js |
| boxKind | 12348 | 1 | — | 0180-plot.js |
| tRange | 12350 | 1 | — | 0180-plot.js |
| sampleCurve | 12352 | 27 | — | 0180-plot.js |
| marchCells | 12381 | 48 | — | 0180-plot.js |
| gridAxis | 12429 | 1 | — | 0180-plot.js |
| computeImplicit | 12431 | 45 | — | 0180-plot.js |
| implicitWindow | 12477 | 8 | — | 0180-plot.js |
| shownExpr | 12488 | 1 | — | 0180-plot.js |
| setItems | 12489 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12529 | 1 | — | 0190-sliders.js |
| sliderLetters | 12531 | 13 | — | 0190-sliders.js |
| withSliders | 12545 | 4 | — | 0190-sliders.js |
| sliderOf | 12552 | 9 | — | 0190-sliders.js |
| sliderSet | 12561 | 5 | — | 0190-sliders.js |
| sliderNum | 12567 | 5 | — | 0190-sliders.js |
| sliderValues | 12572 | 5 | — | 0190-sliders.js |
| sliderShown | 12577 | 1 | — | 0190-sliders.js |
| sliderBox | 12580 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12706 | 22 | — | 0190-sliders.js |
| sliderGif | 12730 | 39 | — | 0190-sliders.js |
| frameWithBand | 12770 | 12 | — | 0190-sliders.js |
| closedCurve | 12784 | 6 | — | 0190-sliders.js |
| selfCrossings | 12796 | 35 | — | 0190-sliders.js |
| crossesItself | 12831 | 38 | — | 0190-sliders.js |
| overlapShare | 12872 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12908 | 1 | — | 0190-sliders.js |
| curveValue | 12909 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12923 | 23 | — | 0190-sliders.js |
| computeCurves | 12946 | 9 | — | 0190-sliders.js |
| curvesBox | 12956 | 8 | — | 0190-sliders.js |
| drawCurves | 12964 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12984 | 10 | — | 0190-sliders.js |
| openPlot | 12994 | 193 | — | 0190-sliders.js |
| openPlotWith | 13195 | 30 | — | 0190-sliders.js |
| askEngine | 13231 | 4 | — | 0190-sliders.js |
| numValue | 13239 | 4 | — | 0190-sliders.js |
| exactText | 13244 | 4 | — | 0190-sliders.js |
| applyPending | 13249 | 35 | — | 0190-sliders.js |
| compute | 13284 | 90 | — | 0190-sliders.js |
| autoView | 13374 | 50 | — | 0190-sliders.js |
| ctlRoom | 13425 | 4 | — | 0190-sliders.js |
| withoutRoom | 13430 | 5 | — | 0190-sliders.js |
| gifRoom | 13436 | 5 | — | 0190-sliders.js |
| niceStep | 13441 | 6 | — | 0190-sliders.js |
| engineNum | 13448 | 3 | — | 0190-sliders.js |
| fmt | 13452 | 7 | — | 0190-sliders.js |
| gridValues | 13461 | 8 | — | 0190-sliders.js |
| viewOk | 13470 | 4 | — | 0190-sliders.js |
| draw | 13474 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13585 | 27 | — | 0190-sliders.js |
| shortValue | 13614 | 10 | — | 0190-sliders.js |
| zoom | 13624 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13655 | 134 | — | 0190-sliders.js |
| showPoint | 13789 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13815 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13864 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13865 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13870 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13886 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13890 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13891 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13906 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13932 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13939 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13954 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13995 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13999 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14000 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14002 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14011 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14022 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14033 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14044 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14068 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14081 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14102 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14109 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14116 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14135 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14153 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14155 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14168 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14195 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14197 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14202 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14215 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14223 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14225 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14244 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14267 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14273 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14280 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14299 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14325 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14337 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14350 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14357 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14358 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14360 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14361 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14367 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14384 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14411 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14479 | 56 | — | 0230-area.js |
| syncAreaBox | 14536 | 8 | — | 0230-area.js |
| setAreaOpen | 14546 | 11 | — | 0230-area.js |
| revToggled | 14559 | 11 | — | 0230-area.js |
| revFailed | 14578 | 6 | — | 0230-area.js |
| revLit | 14584 | 1 | — | 0230-area.js |
| revTo3d | 14585 | 25 | — | 0230-area.js |
| revHint | 14612 | 5 | — | 0230-area.js |
| revReady | 14619 | 7 | — | 0230-area.js |
| buildShapes | 14630 | 27 | — | 0230-area.js |
| buildShapes2d | 14657 | 1 | — | 0230-area.js |
| drawShape2d | 14660 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14671 | 19 | — | 0230-area.js |
| areaG | 14690 | 1 | — | 0230-area.js |
| areaTyped | 14694 | 1 | — | 0230-area.js |
| areaPairChanged | 14695 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14762 | 16 | — | 0230-area.js |
| findCrossings | 14780 | 32 | — | 0230-area.js |
| niceNumber | 14814 | 14 | — | 0230-area.js |
| short | 14828 | 1 | — | 0230-area.js |
| numberPart | 14830 | 4 | — | 0230-area.js |
| splitRoots | 14835 | 8 | — | 0230-area.js |
| computeArea | 14846 | 10 | — | 0230-area.js |
| areaKey | 14857 | 4 | — | 0230-area.js |
| showAreaMode | 14861 | 7 | — | 0230-area.js |
| setAreaMode | 14868 | 11 | — | 0230-area.js |
| revealArea | 14880 | 9 | — | 0230-area.js |
| computeAreaOnly | 14890 | 72 | — | 0230-area.js |
| numberPartVec | 14962 | 1 | — | 0230-area.js |
| seriesY | 14965 | 11 | — | 0230-area.js |
| drawArea | 14976 | 88 | — | 0230-area.js |
| fmtK | 15065 | 5 | — | 0230-area.js |
| revState | 15071 | 4 | — | 0230-area.js |
| revUndoable | 15075 | 12 | — | 0230-area.js |
| revRestore | 15087 | 7 | — | 0230-area.js |
| revOpen | 15095 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15114 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15115 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15117 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15122 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15132 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15135 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15148 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15182 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15189 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15197 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15217 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15227 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15231 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15286 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15288 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15426 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15453 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15533 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15677 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15709 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15722 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15738 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15739 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15741 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15753 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15766 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15773 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15777 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15788 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15994 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16011 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16177 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16195 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16198 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16222 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16242 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16249 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16274 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16287 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16353 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16467 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16502 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16515 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16544 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16566 | 1 | — | 0260-volume.js |
| shapeTo3d | 16568 | 7 | — | 0260-volume.js |
| buildVolume3d | 16575 | 143 | — | 0260-volume.js |
| volumeAuto | 16720 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16732 | 6 | — | 0260-volume.js |
| drawSphere | 16740 | 25 | — | 0260-volume.js |
| clearVolume | 16766 | 8 | — | 0260-volume.js |
| setVolumeShade | 16776 | 14 | — | 0260-volume.js |
| solidNow | 16798 | 7 | — | 0260-volume.js |
| showSolidValues | 16805 | 17 | — | 0260-volume.js |
| solidRefresh | 16823 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16828 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16835 | 30 | — | 0260-volume.js |
| volumeSetup | 16866 | 10 | — | 0260-volume.js |
| realRegion | 16886 | 9 | — | 0260-volume.js |
| findRealRegion | 16895 | 58 | — | 0260-volume.js |
| signChanges | 16954 | 9 | — | 0260-volume.js |
| polar | 16963 | 1 | — | 0260-volume.js |
| regionExpr | 16966 | 6 | — | 0260-volume.js |
| regionNumeric | 16974 | 10 | — | 0260-volume.js |
| regionDigits | 16985 | 1 | — | 0260-volume.js |
| regionExact | 16991 | 1 | — | 0260-volume.js |
| regionIntegral | 16994 | 9 | — | 0260-volume.js |
| aboutValue | 17004 | 1 | — | 0260-volume.js |
| computeVolume | 17007 | 32 | — | 0260-volume.js |
| encOffer | 17042 | 9 | — | 0260-volume.js |
| computeSurface | 17053 | 64 | — | 0260-volume.js |
| encD | 17140 | 1 | — | 0260-volume.js |
| encGrid | 17142 | 5 | — | 0260-volume.js |
| encParts | 17148 | 22 | — | 0260-volume.js |
| encEdge | 17172 | 14 | — | 0260-volume.js |
| nearSimples | 17187 | 12 | — | 0260-volume.js |
| nearSimple | 17199 | 1 | — | 0260-volume.js |
| shiftSq | 17201 | 1 | — | 0260-volume.js |
| encValues | 17203 | 1 | — | 0260-volume.js |
| encRound | 17205 | 39 | — | 0260-volume.js |
| encRect | 17246 | 33 | — | 0260-volume.js |
| encSum | 17281 | 28 | — | 0260-volume.js |
| encNumeric | 17311 | 6 | — | 0260-volume.js |
| encText | 17318 | 12 | — | 0260-volume.js |
| encExpr | 17332 | 13 | — | 0260-volume.js |
| encIntegral | 17347 | 20 | — | 0260-volume.js |
| encRegion | 17370 | 34 | — | 0260-volume.js |
| computeEnclosed | 17405 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17495 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17496 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17510 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17527 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17529 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17628 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17700 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17717 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17717 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17719 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17726 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17741 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17749 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17755 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17789 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17799 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17810 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17894 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17900 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17918 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17991 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17993 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18002 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18027 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18058 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18124 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18144 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18157 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18168 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18169 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18175 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18225 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18226 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18232 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18256 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18265 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18296 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18303 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18306 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18313 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18331 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18335 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18358 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18365 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18370 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18371 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18551 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18564 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18614 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18622 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18638 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18672 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18690 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18691 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18698 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18704 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18716 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18721 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18736 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18755 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18776 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18826 | 10 | — | 0290-3d-plot-1.js |
| labText | 18837 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18840 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18841 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18852 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18867 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18872 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18891 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18906 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18935 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18937 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18939 | 1 | — | 0290-3d-plot-1.js |
| digits | 18941 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18951 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18955 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18962 | 29 | — | 0290-3d-plot-1.js |
| digText | 18992 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19001 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19003 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19005 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19009 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19021 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19101 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19110 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19126 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19133 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19300 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19327 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19356 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19377 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19389 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19402 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19415 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19475 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19478 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19507 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19585 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19616 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19658 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19704 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19711 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19717 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19726 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19731 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19737 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19738 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19739 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19743 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19744 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19745 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19753 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19805 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19829 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19886 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19916 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19947 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19971 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19978 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20033 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20040 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20251 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20270 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20313 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20316 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20317 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20319 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20323 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20329 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20444 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20492 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20512 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20647 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20660 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20717 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20838 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21003 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21046 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21246 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21267 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21269 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21280 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21299 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21330 | 1 | — | 0310-3d-plot-3.js |
| pp | 21332 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21335 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21342 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21352 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21359 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21397 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21437 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21445 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21452 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21482 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21484 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21491 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21508 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21522 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21597 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21712 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21782 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21811 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21864 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21889 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21948 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21960 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22212 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22216 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22999 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23012 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23033 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23064 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23284 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23285 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23287 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23296 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23297 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23299 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23302 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23303 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23309 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23320 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23321 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23334 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23367 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23379 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23399 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23422 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23446 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23467 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23482 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23502 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23527 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23537 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23560 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23589 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24113 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24119 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24121 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24140 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24198 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24202 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24208 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24216 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24228 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24430 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24433 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24436 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24437 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24438 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24464 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24471 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24483 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24492 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24512 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24535 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24541 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24545 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24564 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24602 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24646 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24680 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24682 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24683 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24689 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24691 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24703 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24716 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24728 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24739 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24758 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24771 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24793 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24800 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24812 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24817 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24862 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24890 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24905 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24942 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25010 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25221 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25246 | 14 | — | 0380-user-definitions.js |
| noteNames | 25261 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25277 | 26 | — | 0380-user-definitions.js |
| renameDef | 25307 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25316 | 1 | — | 0380-user-definitions.js |
| openDefs | 25317 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25464 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25472 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25491 | 9 | — | 0390-exchange-rates.js |
| openRates | 25500 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25534 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25544 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25545 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25554 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25565 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25575 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25619 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25639 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25650 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25663 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25676 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25677 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25712 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25713 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25727 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25751 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25755 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25774 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25782 | 12 | — | 0400-history-search-selection.js |
| selMore | 25794 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25864 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25869 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25880 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25885 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25901 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25910 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25935 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25960 | 12 | — | 0410-memory-keys.js |
| showMemory | 25972 | 6 | — | 0410-memory-keys.js |
| memOp | 25984 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26001 | 3 | — | 0410-memory-keys.js |
| memAdd | 26004 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26054 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26071 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26081 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26087 | 5 | — | 0420-what-is-new.js |
| closeNews | 26094 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26095 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26140 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26163 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26164 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26167 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26178 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26180 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26209 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26219 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26224 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26233 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26283 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26285 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26301 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26310 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26319 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26337 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26359 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26377 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26386 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26403 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26406 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26412 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26421 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26431 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26442 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26465 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26486 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26487 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26501 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26507 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26513 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26528 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26632 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26639 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26667 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26673 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26682 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26689 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26698 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26703 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26708 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26709 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26710 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26719 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26724 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26735 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26742 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26766 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26769 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26786 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26817 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26824 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26827 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26830 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26834 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26845 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26864 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27079 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27097 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27099 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27107 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27110 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27119 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27126 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27133 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27161 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27162 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27166 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27178 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27192 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27254 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27287 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27376 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27389 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27422 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27485 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27487 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27523 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27530 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27532 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27533 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27535 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27535 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27536 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27538 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27540 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27541 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27544 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27548 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27548 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27550 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27551 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27552 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27554 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27556 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27569 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27575 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27578 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27579 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27583 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27644 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27654 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27664 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27767 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27842 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27892 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27965 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28005 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28010 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28016 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28074 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28081 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28083 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28103 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28105 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28107 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28111 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28157 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28176 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28182 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28188 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28234 | 1 | — | 0450-conversion.js |
| fuelFrom | 28235 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28238 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28257 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28259 | 5 | — | 0460-statistics-1.js |
| statNum | 28265 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28280 | 5 | — | 0460-statistics-1.js |
| statVal | 28289 | 4 | — | 0460-statistics-1.js |
| statPlain | 28300 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28321 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28333 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28344 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28357 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28364 | 4 | — | 0460-statistics-1.js |
| statMedian | 28374 | 1 | — | 0460-statistics-1.js |
| statSum | 28378 | 5 | — | 0460-statistics-1.js |
| statOne | 28384 | 17 | — | 0460-statistics-1.js |
| allSame | 28404 | 1 | — | 0460-statistics-1.js |
| statLine | 28407 | 17 | — | 0460-statistics-1.js |
| statR2 | 28426 | 10 | — | 0460-statistics-1.js |
| statModels | 28437 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28556 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28566 | 14 | — | 0460-statistics-1.js |
| slipKey | 28608 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28610 | 155 | — | 0460-statistics-1.js |
| importDecode | 28780 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28797 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28818 | 7 | — | 0460-statistics-1.js |
| importParse | 28826 | 33 | — | 0460-statistics-1.js |
| importFailText | 28859 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28870 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28885 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28960 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28984 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28990 | 2 | — | 0460-statistics-1.js |
| noteWord | 28993 | 1 | — | 0460-statistics-1.js |
| noteUses | 28995 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29009 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29672 | 9 | — | 0460-statistics-1.js |
| DISTS | 29682 | 7 | — | 0460-statistics-1.js |
| distCheck | 29691 | 7 | — | 0460-statistics-1.js |
| distPdf | 29699 | 14 | — | 0460-statistics-1.js |
| distMoments | 29734 | 7 | — | 0470-statistics-2.js |
| distRange | 29741 | 8 | — | 0470-statistics-2.js |
| distExpr | 29755 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29772 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29815 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29843 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29859 | 8 | — | 0470-statistics-2.js |
| tickNum | 29867 | 1 | — | 0470-statistics-2.js |
| binStep | 29871 | 10 | — | 0470-statistics-2.js |
| statPoly | 29882 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29903 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29905 | 1 | — | 0470-statistics-2.js |
| statsNow | 29911 | 1 | — | 0470-statistics-2.js |
| statsWith | 29915 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29926 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29949 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29963 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30697 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31062 | 1 | — | 0480-tools-1.js |
| toolMatches | 31063 | 6 | — | 0480-tools-1.js |
| toolTexts | 31074 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31087 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31096 | 4 | — | 0480-tools-1.js |
| toolMoment | 31105 | 1 | — | 0480-tools-1.js |
| toolCopy | 31106 | 1 | — | 0480-tools-1.js |
| toolKeep | 31107 | 1 | — | 0480-tools-1.js |
| toolMemo | 31109 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31110 | 1 | — | 0480-tools-1.js |
| itApi | 31111 | 8 | — | 0480-tools-1.js |
| loadCAD | 31120 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31126 | 4 | — | 0480-tools-1.js |
| cadApi | 31130 | 12 | — | 0480-tools-1.js |
| openCAD | 31142 | 4 | — | 0480-tools-1.js |
| pickCad | 31148 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31173 | 8 | — | 0480-tools-1.js |
| cadArrived | 31181 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31208 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31211 | 4 | — | 0480-tools-1.js |
| arApi | 31217 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31224 | 3 | — | 0480-tools-1.js |
| loadTech | 31230 | 4 | — | 0480-tools-1.js |
| jsonOf | 31234 | 1 | — | 0480-tools-1.js |
| techApi | 31235 | 23 | — | 0480-tools-1.js |
| openTech | 31258 | 3 | — | 0480-tools-1.js |
| addToolLine | 31263 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31276 | 1 | — | 0480-tools-1.js |
| itKindOf | 31281 | 15 | — | 0480-tools-1.js |
| itWork | 31296 | 4 | — | 0480-tools-1.js |
| itPreview | 31301 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31310 | 8 | — | 0480-tools-1.js |
| updateItBand | 31321 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31337 | 3 | — | 0480-tools-1.js |
| useTool | 31340 | 11 | — | 0480-tools-1.js |
| toolRow | 31351 | 5 | — | 0480-tools-1.js |
| openTools | 31356 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31399 | 2 | — | 0480-tools-1.js |
| PV | 31402 | 23 | — | 0480-tools-1.js |
| PHYS | 31427 | 144 | — | 0480-tools-1.js |
| sigDigits | 31572 | 8 | — | 0480-tools-1.js |
| sigRound | 31582 | 13 | — | 0480-tools-1.js |
| unitShow | 31596 | 1 | — | 0480-tools-1.js |
| supNum | 31597 | 1 | — | 0480-tools-1.js |
| unitDim | 31600 | 8 | — | 0480-tools-1.js |
| physValue | 31610 | 11 | — | 0480-tools-1.js |
| physParse | 31622 | 6 | — | 0480-tools-1.js |
| physSolve | 31629 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31669 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31868 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31869 | 1 | — | 0480-tools-1.js |
| prRng | 31872 | 5 | — | 0480-tools-1.js |
| prGcd | 31877 | 1 | — | 0480-tools-1.js |
| prQ | 31878 | 1 | — | 0480-tools-1.js |
| prQtext | 31879 | 1 | — | 0480-tools-1.js |
| prPoly | 31882 | 9 | — | 0480-tools-1.js |
| prMake | 31892 | 75 | — | 0480-tools-1.js |
| prSteps | 31968 | 1 | — | 0480-tools-1.js |
| prAsk | 31969 | 6 | — | 0480-tools-1.js |
| prAnswer | 31976 | 8 | — | 0480-tools-1.js |
| prParts | 31985 | 7 | — | 0480-tools-1.js |
| prJudge | 31993 | 23 | — | 0480-tools-1.js |
| prHint | 32017 | 11 | — | 0480-tools-1.js |
| prRedo | 32028 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32029 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32030 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32034 | 2 | — | 0480-tools-1.js |
| prIsIT | 32036 | 1 | — | 0480-tools-1.js |
| prSub | 32037 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32038 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32039 | 76 | — | 0480-tools-1.js |
| prAskIT | 32115 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32141 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32153 | 18 | — | 0480-tools-1.js |
| prHintIT | 32172 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32200 | 32 | — | 0480-tools-1.js |
| itGoName | 32348 | 6 | — | 0490-tools-2.js |
| itGo | 32354 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32359 | 23 | — | 0490-tools-2.js |
| openITIndex | 32382 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32396 | 13 | — | 0490-tools-2.js |
| prPrint | 32409 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32419 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32529 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32613 | 1 | — | 0490-tools-2.js |
| cardOf | 32622 | 1 | — | 0490-tools-2.js |
| levelName | 32623 | 1 | — | 0490-tools-2.js |
| openLearn | 32624 | 30 | — | 0490-tools-2.js |
| cardGraph | 32655 | 34 | — | 0490-tools-2.js |
| cardExample | 32692 | 18 | — | 0490-tools-2.js |
| cardSection | 32710 | 1 | — | 0490-tools-2.js |
| symLearned | 32727 | 1 | — | 0490-tools-2.js |
| symDictInto | 32728 | 26 | — | 0490-tools-2.js |
| symExample | 32756 | 5 | — | 0490-tools-2.js |
| symSlider | 32762 | 25 | — | 0490-tools-2.js |
| openSymCard | 32788 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32815 | 33 | — | 0490-tools-2.js |
| openCard | 32849 | 34 | — | 0490-tools-2.js |
| autoArgs | 32884 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32894 | 27 | — | 0490-tools-2.js |
| keyWhere | 32925 | 8 | — | 0490-tools-2.js |
| howShown | 32933 | 1 | — | 0490-tools-2.js |
| howGo | 32934 | 1 | — | 0490-tools-2.js |
| howRow | 32935 | 9 | — | 0490-tools-2.js |
| cardForLine | 32945 | 24 | — | 0490-tools-2.js |
| cardKeys | 32970 | 1 | — | 0490-tools-2.js |
| cardHow | 32975 | 7 | — | 0490-tools-2.js |
| lsE | 32983 | 1 | — | 0490-tools-2.js |
| lsS | 32984 | 1 | — | 0490-tools-2.js |
| lessonFill | 32995 | 10 | — | 0490-tools-2.js |
| prHow | 33006 | 1 | — | 0490-tools-2.js |
| unitSheet | 33009 | 10 | — | 0490-tools-2.js |
| newestLine | 33022 | 1 | — | 0490-tools-2.js |
| openToolId | 33023 | 1 | — | 0490-tools-2.js |
| open3dTry | 33024 | 7 | — | 0490-tools-2.js |
| needLine | 33031 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33032 | 36 | — | 0490-tools-2.js |
| openAppCard | 33068 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33087 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33092 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33100 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33112 | 8 | — | 0500-lists.js |
| openLists | 33120 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33130 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33189 | 2 | — | 0510-result-actions.js |
| copyActs | 33191 | 1 | — | 0510-result-actions.js |
| valueSheet | 33192 | 6 | — | 0510-result-actions.js |
| resultSheet | 33200 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33214 | 7 | — | 0510-result-actions.js |
| keepResult | 33226 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33393 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33595 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33631 | 10 | — | 0520-settings.js |
| fitBar | 33647 | 8 | — | 0520-settings.js |
| fitEntry | 33665 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33681 | 10 | — | 0520-settings.js |
| precisionSheet | 33692 | 14 | — | 0520-settings.js |
| cycle | 33706 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33732 | 5 | — | 0530-about.js |
| shareApp | 33738 | 6 | — | 0530-about.js |
| sendFeedback | 33746 | 9 | — | 0530-about.js |
| openAbout | 33755 | 51 | — | 0530-about.js |
| loadLicenses | 33807 | 10 | — | 0530-about.js |
| openLicenses | 33817 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33847 | 1 | — | 0540-pro.js |
| proPrompt | 33853 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33890 | 5 | — | 0540-pro.js |
| openTerms | 33898 | 1 | — | 0540-pro.js |
| cautionLine | 33904 | 4 | — | 0540-pro.js |
| joinSentences | 33909 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33914 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33926 | 1 | — | 0540-pro.js |
| PRO_LINE | 33928 | 24 | — | 0540-pro.js |
| PRO_INFO | 33953 | 32 | — | 0540-pro.js |
| proFeatures | 33989 | 7 | — | 0540-pro.js |
| proIco | 34019 | 6 | — | 0540-pro.js |
| freeFeatures | 34026 | 6 | — | 0540-pro.js |
| openPro | 34032 | 7 | — | 0540-pro.js |
| proStrip | 34043 | 18 | — | 0540-pro.js |
| fillPro | 34061 | 78 | — | 0540-pro.js |
| buyPro | 34139 | 4 | — | 0540-pro.js |
| restorePro | 34143 | 5 | — | 0540-pro.js |
| proChanged | 34149 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34165 | 30 | — | 0550-export.js |
| plainNumber | 34200 | 10 | — | 0550-export.js |
| clearHistImport | 34218 | 4 | histImport | 0550-export.js |
| importHistory | 34222 | 6 | histImport | 0550-export.js |
| csvContext | 34243 | 6 | — | 0550-export.js |
| readContext | 34249 | 13 | — | 0550-export.js |
| mapSnapshot | 34262 | 1 | — | 0550-export.js |
| fitFormOk | 34267 | 1 | — | 0550-export.js |
| histArith | 34273 | 28 | — | 0550-export.js |
| histValueOk | 34301 | 1 | — | 0550-export.js |
| histDec | 34309 | 1 | — | 0550-export.js |
| histKindCell | 34317 | 1 | — | 0550-export.js |
| histValueCell | 34324 | 1 | — | 0550-export.js |
| histSolFits | 34327 | 9 | — | 0550-export.js |
| histValueFits | 34339 | 21 | — | 0550-export.js |
| histToolFromFile | 34364 | 15 | — | 0550-export.js |
| histKeyExpr | 34380 | 1 | — | 0550-export.js |
| histFromComma | 34382 | 7 | — | 0550-export.js |
| histFromFile | 34393 | 6 | — | 0550-export.js |
| histExprFromFile | 34402 | 4 | — | 0550-export.js |
| histMinute | 34408 | 1 | — | 0550-export.js |
| histFileSame | 34421 | 24 | — | 0550-export.js |
| histAnswerKey | 34448 | 6 | — | 0550-export.js |
| histSameLine | 34454 | 13 | — | 0550-export.js |
| histMergeOk | 34470 | 1 | — | 0550-export.js |
| renumberRead | 34475 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34490 | 6 | — | 0550-export.js |
| parseHistoryFile | 34497 | 91 | — | 0550-export.js |
| histLoss | 34601 | 1 | — | 0550-export.js |
| histCsvKey | 34602 | 1 | — | 0550-export.js |
| readHistoryFile | 34611 | 85 | histPinned | 0550-export.js |
| historyFileText | 34700 | 1 | — | 0550-export.js |
| exportHistory | 34703 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34734 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34739 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34747 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34757 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34763 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34772 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34790 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34820 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34843 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34850 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34885 | 7 | — | 0570-back-pause.js |
| resetKeys | 34896 | 5 | — | 0570-back-pause.js |
| resetSheet | 34901 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34926 | 12 | — | 0570-back-pause.js |
| undoReady | 34940 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34944 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34946 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34949 | 7 | — | 0570-back-pause.js |
| resetAll | 34956 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34986 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34992 | 10 | — | 0570-back-pause.js |
| resetUndo | 35002 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35062 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35071 | 4 | — | 0570-back-pause.js |
| plainObj | 35075 | 1 | — | 0570-back-pause.js |
| keptInner | 35077 | 1 | — | 0570-back-pause.js |
| nameOk | 35079 | 1 | — | 0570-back-pause.js |
| textOk | 35080 | 1 | — | 0570-back-pause.js |
| defVarOk | 35081 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35082 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35085 | 2 | — | 0570-back-pause.js |
| backupValue | 35088 | 53 | — | 0570-back-pause.js |
| backupCheck | 35144 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35193 | 4 | — | 0570-back-pause.js |
| utf8Size | 35218 | 10 | — | 0570-back-pause.js |
| megabytes | 35228 | 1 | — | 0570-back-pause.js |
| groupedInt | 35229 | 1 | — | 0570-back-pause.js |
| backupOver | 35231 | 35 | — | 0570-back-pause.js |
| backupData | 35267 | 23 | — | 0570-back-pause.js |
| backupExport | 35290 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35327 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35341 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35359 | 13 | — | 0570-back-pause.js |
| backupArrived | 35373 | 7 | — | 0570-back-pause.js |
| backupSheet | 35381 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35411 | 12 | — | 0570-back-pause.js |
| backupApply | 35423 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35471 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35472 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35505 | 3 | — | 0580-boot.js |
| activeSkin | 35508 | 1 | — | 0580-boot.js |
| skinFace | 35510 | 6 | — | 0580-boot.js |
| openSettingAt | 35517 | 8 | — | 0580-boot.js |
| openThemes | 35526 | 5 | — | 0580-boot.js |
| closeSkinTip | 35536 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35537 | 21 | skinTip | 0580-boot.js |
| tellBars | 35561 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35571 | 7 | — | 0580-boot.js |
| addKeyHint | 35579 | 4 | — | 0580-boot.js |
| syncKeyHints | 35583 | 6 | — | 0580-boot.js |
| fitKeyHints | 35591 | 13 | — | 0580-boot.js |
| applyTheme | 35605 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35636 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35660 | 20 | — | 0580-boot.js |
| chooseLanguage | 35683 | 5 | — | 0580-boot.js |
| langAutoLabel | 35689 | 5 | — | 0580-boot.js |
| langAutoNote | 35694 | 1 | — | 0580-boot.js |
| setLanguage | 35695 | 25 | — | 0580-boot.js |
| boot | 35744 | 28 | — | 0580-boot.js |
| startupMark | 35777 | 8 | — | 0580-boot.js |
| startEngine | 35785 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
