# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,717、ページの関数の一番上の関数 1,600、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22893 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30701 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29730 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24279 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5225 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22637 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27588 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25707 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34210 | 205 | settings | 0520-settings.js |
| openPlot | 13525 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16443 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24924 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21723 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32459 | 193 | tools | 0480-tools-1.js |
| openWhole | 8960 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19037 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31439 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20716 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19803 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16666 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21515 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29330 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11292 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26016 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32213 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17231 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16188 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15942 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14227 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21189 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11454 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1695 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2686 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27822 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1569 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10715 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1702 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2192 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2427 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26189 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8094 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2651 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26317 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29603 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1699 | 46 | 2 | keepLine, releaseKept |
| histSel | 1677 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1704 | 7 | 2 | liveCell, liveCellOff |
| page | 1986 | 7 | 2 | setPage, settingsChanged |
| sugData | 12368 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36345 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1677 | 4 | 2 | closeNews, showNews |
| memory | 1679 | 4 | 2 | memAdd, memOp |
| fromBand | 1705 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 538 | 3 | 2 | ansAgain, ansBack |
| committing | 5202 | 3 | 2 | commit, commitWork |
| stopping | 5202 | 3 | 2 | commit, commitWork |
| skinTip | 36410 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1677 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1704 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1775 | 2 | 2 | autoFold, foldKeys |
| refitT | 754 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 835 | 1 | 2 | openSettings, saveSettings |
| livePending | 1703 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5202 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11827 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12368 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35031 | 1 | 2 | clearHistImport, importHistory |
| S | 803 | 80 | 1 | openSettings |
| NF | 874 | 45 | 1 | applyNumFmt |
| commaMode | 874 | 35 | 1 | applyNumFmt |
| engineReady | 3251 | 11 | 1 | startEngine |
| ansNos | 1586 | 8 | 1 | setAnsNos |
| PRO | 1136 | 6 | 1 | proChanged |
| keysFolded | 2236 | 6 | 1 | foldKeys |
| dualKeys | 2192 | 5 | 1 | applyDualKeys |
| histTouching | 1718 | 4 | 1 | histTouchEnd |
| rpnKeys | 2145 | 4 | 1 | buildKeypad |
| digitsSeen | 27032 | 4 | 1 | digitsMark |
| histReveal | 1708 | 3 | 1 | revealHistLine |
| pinch | 1835 | 3 | 1 | bindPinch |
| engineName | 34544 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 548 | 2 | 1 | setAnsFromPage |
| liveRes | 1703 | 2 | 1 | showPreview |
| progEl | 2364 | 2 | 1 | progBand |
| previewTimer | 3251 | 2 | 1 | exprChanged |
| busyTimer | 5202 | 2 | 1 | commitWork |
| flashTimer | 5499 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 754 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 554 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 732 | 1 | — | 0040-settings.js |
| clampText | 733 | 1 | — | 0040-settings.js |
| textFactor | 734 | 1 | — | 0040-settings.js |
| textScale | 735 | 1 | — | 0040-settings.js |
| histScale | 736 | 1 | — | 0040-settings.js |
| wrapMode | 744 | 1 | — | 0040-settings.js |
| wrapChars | 745 | 1 | — | 0040-settings.js |
| applyWrap | 746 | 5 | — | 0040-settings.js |
| applyTextSize | 755 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 771 | 5 | refitT | 0040-settings.js |
| setTextFactor | 778 | 8 | — | 0040-settings.js |
| saveSettings | 836 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 856 | 4 | — | 0050-number-format.js |
| localeFormat | 863 | 11 | — | 0050-number-format.js |
| groupLike | 881 | 14 | — | 0050-number-format.js |
| applyNumFmt | 896 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 928 | 13 | — | 0050-number-format.js |
| isDigit | 941 | 1 | — | 0050-number-format.js |
| ungroupDots | 947 | 4 | — | 0050-number-format.js |
| toInternal | 951 | 10 | — | 0050-number-format.js |
| basedPoint | 962 | 1 | — | 0050-number-format.js |
| toDisplay | 964 | 8 | — | 0050-number-format.js |
| mathSource | 989 | 13 | — | 0050-number-format.js |
| commaMath | 1003 | 17 | — | 0050-number-format.js |
| decSign | 1021 | 1 | — | 0050-number-format.js |
| digitSpaces | 1033 | 22 | — | 0050-number-format.js |
| groupedRun | 1058 | 11 | — | 0050-number-format.js |
| inverseProblem | 1072 | 7 | — | 0050-number-format.js |
| treeProblem | 1081 | 10 | — | 0050-number-format.js |
| formatProblem | 1091 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1137 | 8 | — | 0060-pro.js |
| proOffered | 1145 | 1 | — | 0060-pro.js |
| hasPro | 1146 | 1 | — | 0060-pro.js |
| proGate | 1217 | 6 | — | 0060-pro.js |
| maxPrecision | 1223 | 1 | — | 0060-pro.js |
| try3dLeft | 1233 | 4 | — | 0060-pro.js |
| can3d | 1237 | 1 | — | 0060-pro.js |
| may3d | 1239 | 1 | — | 0060-pro.js |
| open3dOk | 1241 | 6 | — | 0060-pro.js |
| startTry3d | 1247 | 6 | — | 0060-pro.js |
| endTry3d | 1254 | 7 | — | 0060-pro.js |
| showTry3d | 1261 | 1 | — | 0060-pro.js |
| trycadLeft | 1266 | 1 | — | 0060-pro.js |
| trycadMark | 1270 | 1 | — | 0060-pro.js |
| trycadWasOn | 1271 | 1 | — | 0060-pro.js |
| cadOk | 1272 | 12 | — | 0060-pro.js |
| endTrycad | 1284 | 6 | — | 0060-pro.js |
| left3d | 1292 | 6 | — | 0060-pro.js |
| reviewApi | 1322 | 4 | — | 0060-pro.js |
| reviewRec | 1326 | 1 | — | 0060-pro.js |
| installTime | 1334 | 6 | — | 0060-pro.js |
| reviewWhy | 1341 | 22 | — | 0060-pro.js |
| reviewMoment | 1364 | 6 | — | 0060-pro.js |
| askReview | 1370 | 6 | — | 0060-pro.js |
| reviewNote | 1376 | 1 | — | 0060-pro.js |
| noteUse | 1382 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1387 | 9 | — | 0060-pro.js |
| reviewDone | 1397 | 7 | — | 0060-pro.js |
| decimalsOnly | 1411 | 1 | — | 0060-pro.js |
| optsFor | 1412 | 4 | — | 0060-pro.js |
| addNotes | 1419 | 4 | — | 0060-pro.js |
| exactBeside | 1426 | 4 | — | 0060-pro.js |
| plainerForms | 1430 | 16 | — | 0060-pro.js |
| engineOpts | 1446 | 7 | — | 0060-pro.js |
| timeLimit | 1476 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1494 | 14 | — | 0070-history.js |
| histLineCheck | 1534 | 16 | — | 0070-history.js |
| validAnsNo | 1550 | 1 | — | 0070-history.js |
| histNoOf | 1568 | 1 | — | 0070-history.js |
| numberLines | 1571 | 6 | histNo | 0070-history.js |
| ansSkip | 1585 | 1 | — | 0070-history.js |
| setAnsNos | 1594 | 4 | ansNos | 0070-history.js |
| ansOf | 1600 | 13 | — | 0070-history.js |
| ansFollowHistory | 1615 | 12 | — | 0070-history.js |
| ansNowIndex | 1628 | 6 | — | 0070-history.js |
| toAsk | 1649 | 1 | — | 0070-history.js |
| askUses | 1650 | 16 | — | 0070-history.js |
| saveHistoryNow | 1667 | 1 | — | 0070-history.js |
| trimHistory | 1670 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1729 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1735 | 1 | — | 0080-elements-1.js |
| histUser | 1736 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1737 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1763 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1778 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1789 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1811 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1817 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1836 | 1 | — | 0080-elements-1.js |
| pinchApply | 1839 | 9 | — | 0080-elements-1.js |
| freezeLong | 1852 | 9 | — | 0080-elements-1.js |
| thawLong | 1861 | 1 | — | 0080-elements-1.js |
| bindPinch | 1862 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1972 | 1 | — | 0080-elements-1.js |
| makeKey | 2011 | 44 | — | 0080-elements-1.js |
| bindPress | 2058 | 26 | — | 0080-elements-1.js |
| openVarPop | 2087 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2101 | 1 | — | 0080-elements-1.js |
| symPage | 2105 | 23 | — | 0080-elements-1.js |
| symFields | 2129 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2146 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2194 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2217 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2218 | 12 | — | 0080-elements-1.js |
| foldKeys | 2237 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2253 | 35 | — | 0080-elements-1.js |
| setPage | 2288 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2301 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2314 | 9 | — | 0080-elements-1.js |
| progOn | 2334 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2335 | 4 | — | 0080-elements-1.js |
| progType | 2340 | 7 | — | 0080-elements-1.js |
| progInt | 2348 | 5 | — | 0080-elements-1.js |
| progParts | 2353 | 11 | — | 0080-elements-1.js |
| progBand | 2365 | 10 | progEl | 0080-elements-1.js |
| progSave | 2375 | 1 | — | 0080-elements-1.js |
| rpnClean | 2391 | 9 | — | 0080-elements-1.js |
| rpnItem | 2401 | 8 | — | 0080-elements-1.js |
| rpnLine | 2410 | 1 | — | 0080-elements-1.js |
| rpnFill | 2412 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2419 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2426 | 1 | — | 0080-elements-1.js |
| rpnSave | 2428 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2429 | 1 | — | 0080-elements-1.js |
| rpnKey | 2433 | 7 | — | 0080-elements-1.js |
| rpnArg | 2443 | 14 | — | 0080-elements-1.js |
| rpnWork | 2460 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2470 | 1 | — | 0080-elements-1.js |
| rpnTake | 2471 | 15 | — | 0080-elements-1.js |
| rpnOp | 2486 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2511 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2522 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2533 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2539 | 7 | — | 0080-elements-1.js |
| rpnShown | 2550 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2563 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2594 | 6 | — | 0080-elements-1.js |
| progRefresh | 2601 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2606 | 37 | — | 0080-elements-1.js |
| offerUndo | 2652 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2657 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2675 | 8 | — | 0080-elements-1.js |
| tgt | 2687 | 1 | — | 0080-elements-1.js |
| targetChanged | 2688 | 1 | — | 0080-elements-1.js |
| boxSelected | 2690 | 1 | — | 0080-elements-1.js |
| insert | 2691 | 32 | — | 0080-elements-1.js |
| naturalKey | 2728 | 17 | — | 0080-elements-1.js |
| naturalMove | 2747 | 11 | — | 0080-elements-1.js |
| mlOn | 2765 | 1 | — | 0080-elements-1.js |
| mlSetup | 2776 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2805 | 1 | — | 0080-elements-1.js |
| mlFromField | 2808 | 12 | — | 0080-elements-1.js |
| mlChanged | 2821 | 12 | — | 0080-elements-1.js |
| mlWords | 2834 | 5 | — | 0080-elements-1.js |
| mlTeX | 2844 | 15 | — | 0080-elements-1.js |
| mlInsert | 2860 | 11 | — | 0080-elements-1.js |
| mlAction | 2872 | 9 | — | 0080-elements-1.js |
| action | 2881 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2971 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3089 | 14 | — | 0080-elements-1.js |
| autosize | 3103 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3125 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3132 | 15 | — | 0080-elements-1.js |
| revealX | 3147 | 15 | — | 0080-elements-1.js |
| focusExpr | 3162 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3180 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3213 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3229 | 12 | — | 0090-elements-2.js |
| normalizeField | 3241 | 7 | — | 0090-elements-2.js |
| noteField | 3258 | 9 | — | 0090-elements-2.js |
| stepField | 3267 | 13 | — | 0090-elements-2.js |
| syncTyping | 3282 | 1 | — | 0090-elements-2.js |
| exprChanged | 3283 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3304 | 1 | — | 0090-elements-2.js |
| updateMathView | 3308 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3338 | 8 | — | 0090-elements-2.js |
| mathMarks | 3349 | 9 | — | 0090-elements-2.js |
| naturalSource | 3361 | 8 | — | 0090-elements-2.js |
| revealAt | 3369 | 10 | — | 0090-elements-2.js |
| revealIn | 3380 | 5 | — | 0090-elements-2.js |
| inputNotes | 3420 | 82 | — | 0090-elements-2.js |
| withNotes | 3503 | 10 | — | 0090-elements-2.js |
| previewFor | 3515 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3542 | 9 | — | 0090-elements-2.js |
| previewRefs | 3554 | 9 | — | 0090-elements-2.js |
| runPreview | 3563 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3599 | 16 | — | 0090-elements-2.js |
| shownText | 3616 | 6 | — | 0090-elements-2.js |
| displayResult | 3622 | 6 | — | 0090-elements-2.js |
| copyResultText | 3630 | 5 | — | 0090-elements-2.js |
| latexOf | 3638 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3672 | 20 | — | 0090-elements-2.js |
| ungroupText | 3694 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3700 | 4 | — | 0090-elements-2.js |
| resultText | 3704 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3715 | 40 | — | 0090-elements-2.js |
| supText | 3768 | 1 | — | 0090-elements-2.js |
| topApprox | 3770 | 13 | — | 0090-elements-2.js |
| resultLines | 3784 | 7 | — | 0090-elements-2.js |
| hasUnits | 3792 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3798 | 7 | — | 0090-elements-2.js |
| numberNodes | 3808 | 41 | — | 0090-elements-2.js |
| plainInto | 3850 | 14 | — | 0090-elements-2.js |
| groupText | 3870 | 14 | — | 0090-elements-2.js |
| mathWords | 3888 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3952 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3983 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4020 | 7 | — | 0090-elements-2.js |
| showResult | 4027 | 20 | — | 0090-elements-2.js |
| showReply | 4047 | 1 | — | 0090-elements-2.js |
| fitLines | 4050 | 27 | — | 0090-elements-2.js |
| isMathWord | 4080 | 1 | — | 0090-elements-2.js |
| mathResult | 4083 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4224 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4225 | 6 | — | 0090-elements-2.js |
| endsOpen | 4232 | 1 | — | 0090-elements-2.js |
| localMessage | 4233 | 13 | — | 0090-elements-2.js |
| sayable | 4254 | 1 | — | 0090-elements-2.js |
| POLE | 4255 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4256 | 1 | — | 0090-elements-2.js |
| typedCall | 4258 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4269 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4281 | 1 | — | 0100-giac-1.js |
| casKind | 4282 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4301 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4313 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4323 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4333 | 10 | — | 0100-giac-1.js |
| casHint | 4344 | 13 | — | 0100-giac-1.js |
| casLoad | 4360 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4364 | 9 | — | 0100-giac-1.js |
| casFailText | 4375 | 1 | — | 0100-giac-1.js |
| casPlain | 4382 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4383 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4388 | 6 | — | 0100-giac-1.js |
| casSame | 4396 | 5 | — | 0100-giac-1.js |
| casNum | 4417 | 6 | — | 0100-giac-1.js |
| casClose | 4425 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4430 | 1 | — | 0100-giac-1.js |
| listOf | 4431 | 1 | — | 0100-giac-1.js |
| casCheck | 4432 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4540 | 5 | — | 0100-giac-1.js |
| casDefinite | 4550 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4602 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4634 | 23 | — | 0100-giac-1.js |
| topSplit | 4658 | 9 | — | 0100-giac-1.js |
| casAngled | 4673 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4679 | 12 | — | 0100-giac-1.js |
| casTry | 4691 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4826 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4847 | 58 | — | 0100-giac-1.js |
| topArgs | 4906 | 10 | — | 0100-giac-1.js |
| orderNote | 4920 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4923 | 1 | — | 0100-giac-1.js |
| engineForm | 4924 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4925 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4926 | 44 | — | 0100-giac-1.js |
| exactAgain | 4981 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4992 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5029 | 15 | — | 0100-giac-1.js |
| quantityName | 5044 | 1 | — | 0100-giac-1.js |
| dimText | 5046 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5058 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5063 | 25 | — | 0100-giac-1.js |
| showPreview | 5096 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5108 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5109 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5110 | 36 | — | 0100-giac-1.js |
| inchHint | 5149 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5160 | 1 | — | 0100-giac-1.js |
| symbolNote | 5163 | 20 | — | 0100-giac-1.js |
| inchNote | 5183 | 11 | — | 0100-giac-1.js |
| cutMessage | 5195 | 6 | — | 0100-giac-1.js |
| commit | 5213 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5225 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5493 | 1 | — | 0100-giac-1.js |
| keptStale | 5494 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5496 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5500 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5507 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5551 | 19 | — | 0100-giac-1.js |
| releaseKept | 5572 | 31 | kept | 0100-giac-1.js |
| keptCut | 5609 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5657 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5681 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5691 | 16 | — | 0100-giac-1.js |
| definitionMade | 5707 | 30 | — | 0100-giac-1.js |
| setInput | 5737 | 8 | — | 0100-giac-1.js |
| hasAns | 5751 | 1 | — | 0110-giac-2.js |
| ansResolved | 5752 | 13 | — | 0110-giac-2.js |
| ansAgain | 5770 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5794 | 7 | — | 0110-giac-2.js |
| announce | 5826 | 7 | — | 0110-giac-2.js |
| formBoxes | 5859 | 1 | — | 0110-giac-2.js |
| cfRow | 5861 | 1 | — | 0110-giac-2.js |
| cfCol | 5862 | 1 | — | 0110-giac-2.js |
| cfOp | 5863 | 1 | — | 0110-giac-2.js |
| cfBig | 5864 | 1 | — | 0110-giac-2.js |
| cfT | 5865 | 1 | — | 0110-giac-2.js |
| cfLbl | 5866 | 1 | — | 0110-giac-2.js |
| textWidth | 5966 | 1 | — | 0110-giac-2.js |
| cfTeX | 5968 | 1 | — | 0110-giac-2.js |
| renderTeX | 5969 | 4 | — | 0110-giac-2.js |
| scanBox | 5977 | 11 | — | 0110-giac-2.js |
| boxText | 5989 | 5 | — | 0110-giac-2.js |
| isName | 5994 | 1 | — | 0110-giac-2.js |
| asUnknown | 5997 | 5 | — | 0110-giac-2.js |
| formUnknown | 6005 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6007 | 9 | — | 0110-giac-2.js |
| formVar | 6017 | 5 | — | 0110-giac-2.js |
| formValue | 6022 | 10 | — | 0110-giac-2.js |
| eqNames | 6033 | 4 | — | 0110-giac-2.js |
| countEq | 6037 | 1 | — | 0110-giac-2.js |
| formProblems | 6039 | 36 | — | 0110-giac-2.js |
| formMissing | 6076 | 9 | — | 0110-giac-2.js |
| openForm | 6086 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6209 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6271 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6295 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6345 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6349 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6384 | 7 | — | 0110-giac-2.js |
| showCellPos | 6391 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6396 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6424 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6434 | 1 | — | 0110-giac-2.js |
| buildEquations | 6435 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6469 | 2 | — | 0110-giac-2.js |
| removeEquation | 6471 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6482 | 6 | — | 0110-giac-2.js |
| eqSide | 6489 | 5 | — | 0110-giac-2.js |
| solveExpr | 6494 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6508 | 4 | — | 0110-giac-2.js |
| closeForm | 6512 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6524 | 4 | — | 0110-giac-2.js |
| focusBox | 6531 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6540 | 11 | — | 0110-giac-2.js |
| formEnter | 6554 | 17 | — | 0110-giac-2.js |
| formChanged | 6571 | 67 | — | 0110-giac-2.js |
| revealResult | 6642 | 14 | — | 0110-giac-2.js |
| formInsert | 6657 | 17 | — | 0110-giac-2.js |
| formCalculate | 6674 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6707 | 8 | — | 0110-giac-2.js |
| formRestore | 6715 | 8 | — | 0110-giac-2.js |
| formRemember | 6724 | 19 | — | 0110-giac-2.js |
| keepDraft | 6746 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6751 | 5 | — | 0110-giac-2.js |
| formStep | 6757 | 14 | — | 0110-giac-2.js |
| formClear | 6771 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6782 | 23 | — | 0110-giac-2.js |
| matrixCells | 6806 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6816 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6829 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6846 | 11 | — | 0110-giac-2.js |
| pasteValue | 6859 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6867 | 10 | — | 0110-giac-2.js |
| pastedValues | 6878 | 12 | — | 0110-giac-2.js |
| pasteText | 6892 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6898 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6965 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6974 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7003 | 27 | — | 0110-giac-2.js |
| parseBlock | 7030 | 17 | — | 0110-giac-2.js |
| formPaste | 7047 | 42 | — | 0110-giac-2.js |
| splitTop | 7091 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7102 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7145 | 8 | — | 0110-giac-2.js |
| hasX | 7159 | 1 | — | 0110-giac-2.js |
| r6 | 7160 | 1 | — | 0110-giac-2.js |
| eqVars | 7161 | 4 | — | 0110-giac-2.js |
| formGraphable | 7165 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7185 | 11 | — | 0110-giac-2.js |
| around | 7196 | 1 | — | 0110-giac-2.js |
| pairText | 7197 | 1 | — | 0110-giac-2.js |
| formGraph | 7198 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7282 | 11 | — | 0120-giac-3.js |
| plotSystem | 7294 | 15 | — | 0120-giac-3.js |
| matrixRows | 7320 | 15 | — | 0120-giac-3.js |
| graphRoute | 7335 | 32 | — | 0120-giac-3.js |
| graphOf | 7367 | 23 | — | 0120-giac-3.js |
| graphLabel | 7391 | 2 | — | 0120-giac-3.js |
| plottable | 7398 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7407 | 1 | — | 0120-giac-3.js |
| beforeClose | 7409 | 4 | — | 0120-giac-3.js |
| selectBox | 7415 | 17 | — | 0120-giac-3.js |
| firstPart | 7434 | 5 | — | 0120-giac-3.js |
| referenceParts | 7452 | 1 | — | 0120-giac-3.js |
| referenceText | 7453 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7454 | 1 | — | 0120-giac-3.js |
| lineRefs | 7456 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7457 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7479 | 16 | — | 0120-giac-3.js |
| rowValue | 7525 | 7 | — | 0120-giac-3.js |
| insertText | 7535 | 7 | — | 0120-giac-3.js |
| wrapValue | 7542 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7556 | 7 | — | 0120-giac-3.js |
| roundHowText | 7564 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7570 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7595 | 4 | — | 0120-giac-3.js |
| halfUlp | 7600 | 6 | — | 0120-giac-3.js |
| keptValue | 7613 | 7 | — | 0120-giac-3.js |
| applyUnc | 7622 | 10 | — | 0120-giac-3.js |
| settlePM | 7636 | 1 | — | 0120-giac-3.js |
| settleUnc | 7641 | 21 | — | 0120-giac-3.js |
| pmRight | 7680 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7681 | 1 | — | 0120-giac-3.js |
| lossKind | 7682 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7697 | 1 | — | 0120-giac-3.js |
| lossFound | 7700 | 17 | — | 0120-giac-3.js |
| settleLoss | 7719 | 31 | — | 0120-giac-3.js |
| lossPreview | 7752 | 6 | — | 0120-giac-3.js |
| decParts | 7760 | 6 | — | 0120-giac-3.js |
| sigDigits | 7767 | 1 | — | 0120-giac-3.js |
| roundSig | 7769 | 12 | — | 0120-giac-3.js |
| decAgree | 7782 | 7 | — | 0120-giac-3.js |
| curPrecision | 7790 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7794 | 1 | — | 0120-giac-3.js |
| ansBack | 7810 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7828 | 1 | — | 0120-giac-3.js |
| bigGet | 7834 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7837 | 1 | — | 0120-giac-3.js |
| bigTried | 7838 | 1 | — | 0120-giac-3.js |
| hpGet | 7839 | 1 | — | 0120-giac-3.js |
| selUnc | 7843 | 5 | — | 0120-giac-3.js |
| lineUsable | 7849 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7851 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7855 | 5 | — | 0120-giac-3.js |
| refApprox | 7861 | 12 | — | 0120-giac-3.js |
| refineRefs | 7877 | 31 | — | 0120-giac-3.js |
| askExact | 7914 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7921 | 10 | — | 0120-giac-3.js |
| knowSure | 7933 | 17 | — | 0120-giac-3.js |
| sureRefs | 7951 | 1 | — | 0120-giac-3.js |
| lineAgain | 7957 | 1 | — | 0120-giac-3.js |
| bigExact | 7958 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8000 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8012 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8018 | 4 | — | 0120-giac-3.js |
| insertResult | 8023 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8061 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8070 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8072 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8078 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8079 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8087 | 1 | — | 0120-giac-3.js |
| renderHistory | 8095 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8134 | 4 | — | 0120-giac-3.js |
| drawOlder | 8138 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8153 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8157 | 12 | — | 0120-giac-3.js |
| historyItem | 8170 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8233 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8259 | 16 | — | 0120-giac-3.js |
| oneItems | 8281 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8282 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8283 | 11 | — | 0120-giac-3.js |
| oneLines | 8294 | 14 | — | 0120-giac-3.js |
| edgeFade | 8310 | 6 | — | 0120-giac-3.js |
| fadeSel | 8320 | 1 | — | 0120-giac-3.js |
| fadesIn | 8321 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8334 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8343 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8369 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8420 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8421 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8429 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8463 | 92 | — | 0120-giac-3.js |
| functionOfX | 8558 | 8 | — | 0120-giac-3.js |
| outerParens | 8567 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8586 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8645 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8655 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8665 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8678 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8682 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8694 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8707 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8710 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8730 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8736 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8737 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8744 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8773 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8774 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8778 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8798 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8913 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8960 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9149 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9214 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9246 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9267 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10379 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10391 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10414 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10417 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10423 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10424 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10441 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10445 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10446 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10458 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10469 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10531 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10570 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10699 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10741 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10748 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10749 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10762 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10763 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10764 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10770 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10796 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10804 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10870 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10912 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10921 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10930 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10939 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10949 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10963 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10979 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10984 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10996 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10997 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10999 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11002 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11009 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11021 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11022 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11024 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11033 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11048 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11059 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11060 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11077 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11093 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11108 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11122 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11123 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11125 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11172 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11190 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11198 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11219 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11220 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11231 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11244 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11278 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11292 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11446 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11455 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11473 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11482 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11503 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11509 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11530 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11536 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11546 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11561 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11593 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11598 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11637 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11666 | 17 | — | 0150-a-line-of-the.js |
| panel | 11685 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11730 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11799 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11807 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11828 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11833 | 14 | — | 0160-examples.js |
| runStarter | 11847 | 6 | nextOpts | 0160-examples.js |
| useExample | 11997 | 5 | — | 0160-examples.js |
| openExamples | 12002 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12036 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12071 | 7 | — | 0170-catalogs.js |
| catName | 12115 | 1 | — | 0170-catalogs.js |
| openCatalog | 12234 | 73 | — | 0170-catalogs.js |
| catalogRow | 12307 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12341 | 11 | — | 0170-catalogs.js |
| useItem | 12352 | 5 | — | 0170-catalogs.js |
| unitText | 12394 | 5 | — | 0170-catalogs.js |
| loadSugData | 12399 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12406 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12434 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12450 | 15 | — | 0170-catalogs.js |
| unitsIn | 12467 | 14 | — | 0170-catalogs.js |
| unitNote | 12481 | 1 | — | 0170-catalogs.js |
| conversionChips | 12497 | 13 | — | 0170-catalogs.js |
| nameChips | 12512 | 40 | — | 0170-catalogs.js |
| unitCategory | 12553 | 4 | — | 0170-catalogs.js |
| showSuggest | 12557 | 11 | — | 0170-catalogs.js |
| applySuggest | 12569 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12590 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12632 | 62 | — | 0170-catalogs.js |
| argContext | 12699 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12717 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12753 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12781 | 1 | — | 0180-plot.js |
| topParts | 12783 | 12 | — | 0180-plot.js |
| topEquals | 12796 | 9 | — | 0180-plot.js |
| lineItems | 12808 | 28 | — | 0180-plot.js |
| equal2dKey | 12840 | 1 | — | 0180-plot.js |
| equal2dFor | 12841 | 9 | — | 0180-plot.js |
| plotItems | 12850 | 7 | — | 0180-plot.js |
| itemDefines | 12860 | 1 | — | 0180-plot.js |
| boxKind | 12874 | 1 | — | 0180-plot.js |
| tRange | 12876 | 1 | — | 0180-plot.js |
| sampleCurve | 12878 | 27 | — | 0180-plot.js |
| marchCells | 12907 | 48 | — | 0180-plot.js |
| gridAxis | 12955 | 1 | — | 0180-plot.js |
| computeImplicit | 12957 | 50 | — | 0180-plot.js |
| implicitWindow | 13008 | 8 | — | 0180-plot.js |
| shownExpr | 13019 | 1 | — | 0180-plot.js |
| setItems | 13020 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13061 | 1 | — | 0190-sliders.js |
| sliderLetters | 13063 | 13 | — | 0190-sliders.js |
| withSliders | 13077 | 4 | — | 0190-sliders.js |
| sliderOf | 13084 | 9 | — | 0190-sliders.js |
| sliderSet | 13093 | 5 | — | 0190-sliders.js |
| sliderValues | 13098 | 5 | — | 0190-sliders.js |
| sliderShown | 13103 | 1 | — | 0190-sliders.js |
| sliderBox | 13106 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13232 | 22 | — | 0190-sliders.js |
| sliderGif | 13256 | 39 | — | 0190-sliders.js |
| frameWithBand | 13296 | 12 | — | 0190-sliders.js |
| closedCurve | 13310 | 6 | — | 0190-sliders.js |
| selfCrossings | 13322 | 35 | — | 0190-sliders.js |
| crossesItself | 13357 | 38 | — | 0190-sliders.js |
| overlapShare | 13398 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13434 | 1 | — | 0190-sliders.js |
| curveValue | 13435 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13451 | 23 | — | 0190-sliders.js |
| computeCurves | 13474 | 12 | — | 0190-sliders.js |
| curvesBox | 13487 | 8 | — | 0190-sliders.js |
| drawCurves | 13495 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13515 | 10 | — | 0190-sliders.js |
| openPlot | 13525 | 204 | — | 0190-sliders.js |
| openPlotWith | 13737 | 30 | — | 0190-sliders.js |
| askEngine | 13773 | 4 | — | 0190-sliders.js |
| numValue | 13781 | 5 | — | 0190-sliders.js |
| exactText | 13787 | 4 | — | 0190-sliders.js |
| withoutC | 13794 | 8 | — | 0190-sliders.js |
| applyPending | 13803 | 45 | — | 0190-sliders.js |
| compute | 13848 | 98 | — | 0190-sliders.js |
| autoView | 13946 | 50 | — | 0190-sliders.js |
| ctlRoom | 13997 | 4 | — | 0190-sliders.js |
| withoutRoom | 14002 | 5 | — | 0190-sliders.js |
| gifRoom | 14008 | 5 | — | 0190-sliders.js |
| niceStep | 14013 | 6 | — | 0190-sliders.js |
| engineNum | 14020 | 3 | — | 0190-sliders.js |
| fmt | 14024 | 7 | — | 0190-sliders.js |
| gridValues | 14033 | 8 | — | 0190-sliders.js |
| viewOk | 14042 | 4 | — | 0190-sliders.js |
| draw | 14046 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14157 | 27 | — | 0190-sliders.js |
| shortValue | 14186 | 10 | — | 0190-sliders.js |
| zoom | 14196 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14227 | 134 | — | 0190-sliders.js |
| showPoint | 14361 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14387 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14435 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14436 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14441 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14457 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14461 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14462 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14477 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14506 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14516 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14537 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14589 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14593 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14594 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14596 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14600 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14611 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14622 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14633 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14658 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14673 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14694 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14708 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14727 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14745 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14747 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14760 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14789 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14794 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14807 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14815 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14817 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14836 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14859 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14865 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14873 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14892 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14923 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14935 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14948 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14950 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14955 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14961 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14962 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14964 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14965 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14972 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14990 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15017 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15085 | 62 | — | 0230-area.js |
| syncAreaBox | 15148 | 8 | — | 0230-area.js |
| setAreaOpen | 15158 | 11 | — | 0230-area.js |
| revToggled | 15171 | 11 | — | 0230-area.js |
| revFailed | 15190 | 6 | — | 0230-area.js |
| revLit | 15196 | 1 | — | 0230-area.js |
| revTo3d | 15197 | 25 | — | 0230-area.js |
| revHint | 15224 | 13 | — | 0230-area.js |
| revReady | 15239 | 7 | — | 0230-area.js |
| buildShapes | 15250 | 27 | — | 0230-area.js |
| buildShapes2d | 15277 | 1 | — | 0230-area.js |
| drawShape2d | 15280 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15291 | 23 | — | 0230-area.js |
| areaG | 15314 | 1 | — | 0230-area.js |
| areaTyped | 15318 | 1 | — | 0230-area.js |
| areaPairChanged | 15319 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15391 | 16 | — | 0230-area.js |
| findCrossings | 15411 | 34 | — | 0230-area.js |
| crossingsOver | 15448 | 12 | — | 0230-area.js |
| niceNumber | 15462 | 14 | — | 0230-area.js |
| short | 15476 | 1 | — | 0230-area.js |
| numberPart | 15478 | 4 | — | 0230-area.js |
| splitRoots | 15483 | 8 | — | 0230-area.js |
| computeArea | 15494 | 11 | — | 0230-area.js |
| areaKey | 15506 | 4 | — | 0230-area.js |
| showAreaMode | 15510 | 7 | — | 0230-area.js |
| setAreaMode | 15517 | 11 | — | 0230-area.js |
| revealArea | 15529 | 9 | — | 0230-area.js |
| computeAreaOnly | 15539 | 75 | — | 0230-area.js |
| seriesY | 15616 | 11 | — | 0230-area.js |
| drawArea | 15627 | 88 | — | 0230-area.js |
| fmtK | 15716 | 5 | — | 0230-area.js |
| revState | 15722 | 4 | — | 0230-area.js |
| revUndoable | 15726 | 12 | — | 0230-area.js |
| revRestore | 15738 | 7 | — | 0230-area.js |
| revOpen | 15746 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15765 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15766 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15768 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15773 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15785 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15788 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15802 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15836 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15843 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15851 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15871 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15881 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15885 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15940 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15942 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16080 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16107 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16188 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16332 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16364 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16377 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16393 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16394 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16396 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16408 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16421 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16428 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16432 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16443 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16649 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16666 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16832 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16850 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16853 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16877 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16897 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16904 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16929 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16942 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17008 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17122 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17157 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17170 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17200 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17222 | 1 | — | 0260-volume.js |
| shapeTo3d | 17224 | 7 | — | 0260-volume.js |
| buildVolume3d | 17231 | 143 | — | 0260-volume.js |
| volumeAuto | 17376 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17388 | 6 | — | 0260-volume.js |
| drawSphere | 17396 | 25 | — | 0260-volume.js |
| clearVolume | 17422 | 8 | — | 0260-volume.js |
| setVolumeShade | 17432 | 15 | — | 0260-volume.js |
| solidNow | 17455 | 7 | — | 0260-volume.js |
| showSolidValues | 17462 | 17 | — | 0260-volume.js |
| solidRefresh | 17480 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17485 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17492 | 30 | — | 0260-volume.js |
| volumeSetup | 17523 | 10 | — | 0260-volume.js |
| realRegion | 17543 | 10 | — | 0260-volume.js |
| findRealRegion | 17553 | 58 | — | 0260-volume.js |
| signChanges | 17612 | 9 | — | 0260-volume.js |
| polar | 17621 | 1 | — | 0260-volume.js |
| regionExpr | 17624 | 6 | — | 0260-volume.js |
| regionNumeric | 17632 | 10 | — | 0260-volume.js |
| regionDigits | 17643 | 1 | — | 0260-volume.js |
| regionExact | 17649 | 1 | — | 0260-volume.js |
| regionIntegral | 17652 | 9 | — | 0260-volume.js |
| aboutValue | 17662 | 1 | — | 0260-volume.js |
| computeVolume | 17665 | 32 | — | 0260-volume.js |
| encOffer | 17700 | 9 | — | 0260-volume.js |
| computeSurface | 17711 | 64 | — | 0260-volume.js |
| encD | 17798 | 1 | — | 0260-volume.js |
| encGrid | 17800 | 5 | — | 0260-volume.js |
| encParts | 17806 | 22 | — | 0260-volume.js |
| encEdge | 17830 | 14 | — | 0260-volume.js |
| nearSimples | 17845 | 12 | — | 0260-volume.js |
| nearSimple | 17857 | 1 | — | 0260-volume.js |
| shiftSq | 17859 | 1 | — | 0260-volume.js |
| encValues | 17861 | 1 | — | 0260-volume.js |
| encRound | 17863 | 39 | — | 0260-volume.js |
| encRect | 17904 | 33 | — | 0260-volume.js |
| encSum | 17939 | 28 | — | 0260-volume.js |
| encNumeric | 17969 | 6 | — | 0260-volume.js |
| encText | 17976 | 12 | — | 0260-volume.js |
| encExpr | 17990 | 13 | — | 0260-volume.js |
| encIntegral | 18005 | 20 | — | 0260-volume.js |
| encRegion | 18028 | 34 | — | 0260-volume.js |
| computeEnclosed | 18063 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18153 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18154 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18167 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18179 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18200 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18202 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18301 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18373 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18390 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18390 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18392 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18399 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18414 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18422 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18428 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18462 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18472 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18484 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18568 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18574 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18583 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18656 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18658 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18667 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18692 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18723 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18789 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18809 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18822 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18833 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18834 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18840 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18890 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18891 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18897 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18921 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18930 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18961 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18968 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18971 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18978 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18996 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19000 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19024 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19031 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19036 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19037 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19221 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19234 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19284 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19292 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19308 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19342 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19360 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19361 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19368 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19374 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19386 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19391 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19406 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19425 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19446 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19496 | 10 | — | 0290-3d-plot-1.js |
| labText | 19507 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19510 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19511 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19522 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19537 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19542 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19561 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19576 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19605 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19607 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19609 | 1 | — | 0290-3d-plot-1.js |
| digits | 19611 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19621 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19625 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19632 | 29 | — | 0290-3d-plot-1.js |
| digText | 19662 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19671 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19673 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19675 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19679 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19691 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19771 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19780 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19796 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19803 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19976 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20003 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20032 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20053 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20065 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20078 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20091 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20151 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20154 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20183 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20261 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20292 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20334 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20380 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20387 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20393 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20402 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20407 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20413 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20414 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20415 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20419 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20420 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20421 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20429 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20481 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20505 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20562 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20592 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20623 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20647 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20654 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20709 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20716 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20927 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20946 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20989 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20992 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20993 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20995 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20999 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21005 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21120 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21169 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21189 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21324 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21337 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21394 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21515 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21680 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21723 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21923 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21944 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21946 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21957 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21976 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22007 | 1 | — | 0310-3d-plot-3.js |
| pp | 22009 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22012 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22019 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22029 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22036 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22074 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22114 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22122 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22129 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22159 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22161 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22168 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22185 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22199 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22274 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22389 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22459 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22488 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22541 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22566 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22625 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22637 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22889 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22893 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23676 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23689 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23710 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23741 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23961 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23962 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23964 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23973 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23974 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23976 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23979 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23980 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23986 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23997 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23998 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24011 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24044 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24058 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24078 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24101 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24125 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24146 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24161 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24181 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24207 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24217 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24240 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24253 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24279 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24809 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24815 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24817 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24836 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24894 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24898 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24904 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24912 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24924 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25127 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25130 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25133 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25134 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25135 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25161 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25168 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25180 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25189 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25209 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25232 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25238 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25242 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25261 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25299 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25343 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25377 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25379 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25380 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25386 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25388 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25400 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25413 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25425 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25436 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25455 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25468 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25490 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25497 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25509 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25514 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25559 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25587 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25602 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25639 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25707 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25920 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25945 | 14 | — | 0380-user-definitions.js |
| noteNames | 25960 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25976 | 26 | — | 0380-user-definitions.js |
| renameDef | 26006 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26015 | 1 | — | 0380-user-definitions.js |
| openDefs | 26016 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26163 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26171 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26190 | 9 | — | 0390-exchange-rates.js |
| openRates | 26199 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26233 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26243 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26244 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26253 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26264 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26274 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26318 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26339 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26351 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26364 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26377 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26378 | 28 | — | 0400-history-search-selection.js |
| selKey | 26411 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26412 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26436 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26461 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26469 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26497 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26505 | 12 | — | 0400-history-search-selection.js |
| selMore | 26517 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26590 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26595 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26607 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26608 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26624 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26633 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26658 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26683 | 12 | — | 0410-memory-keys.js |
| showMemory | 26695 | 6 | — | 0410-memory-keys.js |
| memOp | 26707 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26724 | 3 | — | 0410-memory-keys.js |
| memAdd | 26727 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26777 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26794 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26804 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26810 | 5 | — | 0420-what-is-new.js |
| closeNews | 26817 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26818 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26863 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26886 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26887 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26890 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26901 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26903 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26932 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26942 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26947 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26956 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27006 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27008 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27024 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27033 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27042 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27060 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27082 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27100 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27109 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27126 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27129 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27135 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27144 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27154 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27165 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27189 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27210 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27211 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27225 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27231 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27237 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27252 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27356 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27363 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27391 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27397 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27406 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27413 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27422 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27427 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27432 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27433 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27434 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27443 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27448 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27459 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27466 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27490 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27493 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27510 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27541 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27548 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27551 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27554 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27558 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27569 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27588 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27807 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27825 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27827 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27835 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27838 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27847 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27854 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27861 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27889 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27890 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27894 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27906 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27920 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27982 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28015 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28104 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28117 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28150 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28213 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28215 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28251 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28279 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28284 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28297 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28303 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28306 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28307 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28311 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28372 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28382 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28392 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28495 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28570 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28620 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28693 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28733 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28738 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28744 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28802 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28811 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28831 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28832 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28835 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28838 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28839 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28885 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28900 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28904 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28910 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28916 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28962 | 1 | — | 0450-conversion.js |
| fuelFrom | 28963 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28966 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28985 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28987 | 5 | — | 0460-statistics-1.js |
| statNum | 28993 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29008 | 5 | — | 0460-statistics-1.js |
| statVal | 29017 | 4 | — | 0460-statistics-1.js |
| statPlain | 29029 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29040 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29052 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29064 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29077 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29084 | 4 | — | 0460-statistics-1.js |
| statMedian | 29094 | 1 | — | 0460-statistics-1.js |
| statSum | 29098 | 5 | — | 0460-statistics-1.js |
| statOne | 29104 | 17 | — | 0460-statistics-1.js |
| allSame | 29124 | 1 | — | 0460-statistics-1.js |
| statLine | 29127 | 17 | — | 0460-statistics-1.js |
| statR2 | 29146 | 10 | — | 0460-statistics-1.js |
| statModels | 29157 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29276 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29286 | 14 | — | 0460-statistics-1.js |
| slipKey | 29328 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29330 | 155 | — | 0460-statistics-1.js |
| importDecode | 29500 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29517 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29538 | 7 | — | 0460-statistics-1.js |
| importParse | 29546 | 33 | — | 0460-statistics-1.js |
| importFailText | 29579 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29590 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29605 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29680 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29704 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29710 | 2 | — | 0460-statistics-1.js |
| noteWord | 29714 | 1 | — | 0460-statistics-1.js |
| noteUses | 29716 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29730 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30406 | 9 | — | 0460-statistics-1.js |
| DISTS | 30416 | 7 | — | 0460-statistics-1.js |
| distCheck | 30425 | 7 | — | 0460-statistics-1.js |
| distPdf | 30433 | 14 | — | 0460-statistics-1.js |
| distMoments | 30468 | 7 | — | 0470-statistics-2.js |
| distRange | 30475 | 8 | — | 0470-statistics-2.js |
| distExpr | 30489 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30506 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30549 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30577 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30593 | 8 | — | 0470-statistics-2.js |
| tickNum | 30601 | 1 | — | 0470-statistics-2.js |
| binStep | 30605 | 10 | — | 0470-statistics-2.js |
| statPoly | 30616 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30637 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30639 | 1 | — | 0470-statistics-2.js |
| statsNow | 30645 | 1 | — | 0470-statistics-2.js |
| statsWith | 30652 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30664 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30687 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30701 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31439 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31824 | 1 | — | 0480-tools-1.js |
| toolMatches | 31825 | 6 | — | 0480-tools-1.js |
| toolTexts | 31836 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31849 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31858 | 4 | — | 0480-tools-1.js |
| toolMoment | 31867 | 1 | — | 0480-tools-1.js |
| toolCopy | 31868 | 1 | — | 0480-tools-1.js |
| toolKeep | 31869 | 1 | — | 0480-tools-1.js |
| toolMemo | 31871 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31872 | 1 | — | 0480-tools-1.js |
| itApi | 31873 | 8 | — | 0480-tools-1.js |
| loadCAD | 31882 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31888 | 4 | — | 0480-tools-1.js |
| cadApi | 31892 | 12 | — | 0480-tools-1.js |
| openCAD | 31904 | 4 | — | 0480-tools-1.js |
| pickCad | 31910 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31935 | 8 | — | 0480-tools-1.js |
| cadArrived | 31943 | 26 | — | 0480-tools-1.js |
| loadAR | 31970 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31973 | 4 | — | 0480-tools-1.js |
| arApi | 31979 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31986 | 3 | — | 0480-tools-1.js |
| loadTech | 31992 | 4 | — | 0480-tools-1.js |
| jsonOf | 31996 | 1 | — | 0480-tools-1.js |
| techApi | 31997 | 23 | — | 0480-tools-1.js |
| openTech | 32020 | 3 | — | 0480-tools-1.js |
| addToolLine | 32025 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32039 | 1 | — | 0480-tools-1.js |
| itKindOf | 32044 | 15 | — | 0480-tools-1.js |
| itWork | 32059 | 4 | — | 0480-tools-1.js |
| itPreview | 32064 | 8 | — | 0480-tools-1.js |
| itCommit | 32073 | 8 | — | 0480-tools-1.js |
| updateItBand | 32084 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32100 | 3 | — | 0480-tools-1.js |
| useTool | 32103 | 11 | — | 0480-tools-1.js |
| toolRow | 32114 | 5 | — | 0480-tools-1.js |
| openTools | 32119 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32185 | 2 | — | 0480-tools-1.js |
| PV | 32188 | 23 | — | 0480-tools-1.js |
| PHYS | 32213 | 144 | — | 0480-tools-1.js |
| sigDigits | 32358 | 8 | — | 0480-tools-1.js |
| sigRound | 32368 | 13 | — | 0480-tools-1.js |
| unitShow | 32382 | 1 | — | 0480-tools-1.js |
| supNum | 32383 | 1 | — | 0480-tools-1.js |
| unitDim | 32386 | 8 | — | 0480-tools-1.js |
| physValue | 32396 | 14 | — | 0480-tools-1.js |
| physParse | 32411 | 6 | — | 0480-tools-1.js |
| physSolve | 32418 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32459 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32660 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32661 | 1 | — | 0480-tools-1.js |
| prRng | 32664 | 5 | — | 0480-tools-1.js |
| prGcd | 32669 | 1 | — | 0480-tools-1.js |
| prQ | 32670 | 1 | — | 0480-tools-1.js |
| prQtext | 32671 | 1 | — | 0480-tools-1.js |
| prPoly | 32674 | 9 | — | 0480-tools-1.js |
| prMake | 32684 | 75 | — | 0480-tools-1.js |
| prSteps | 32760 | 1 | — | 0480-tools-1.js |
| prAsk | 32761 | 6 | — | 0480-tools-1.js |
| prAnswer | 32768 | 8 | — | 0480-tools-1.js |
| prParts | 32777 | 7 | — | 0480-tools-1.js |
| prJudge | 32785 | 23 | — | 0480-tools-1.js |
| prHint | 32809 | 11 | — | 0480-tools-1.js |
| prRedo | 32820 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32821 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32822 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32826 | 2 | — | 0480-tools-1.js |
| prIsIT | 32828 | 1 | — | 0480-tools-1.js |
| prSub | 32829 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32830 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32831 | 76 | — | 0480-tools-1.js |
| prAskIT | 32907 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32933 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32945 | 18 | — | 0480-tools-1.js |
| prHintIT | 32964 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32992 | 32 | — | 0480-tools-1.js |
| itGoName | 33140 | 6 | — | 0490-tools-2.js |
| itGo | 33146 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33151 | 23 | — | 0490-tools-2.js |
| openITIndex | 33174 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33188 | 13 | — | 0490-tools-2.js |
| prPrint | 33201 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33211 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33321 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33405 | 1 | — | 0490-tools-2.js |
| cardOf | 33414 | 1 | — | 0490-tools-2.js |
| levelName | 33415 | 1 | — | 0490-tools-2.js |
| openLearn | 33416 | 30 | — | 0490-tools-2.js |
| cardGraph | 33447 | 34 | — | 0490-tools-2.js |
| cardExample | 33485 | 18 | — | 0490-tools-2.js |
| cardSection | 33503 | 1 | — | 0490-tools-2.js |
| symLearned | 33520 | 1 | — | 0490-tools-2.js |
| symDictInto | 33521 | 26 | — | 0490-tools-2.js |
| symExample | 33551 | 7 | — | 0490-tools-2.js |
| symSlider | 33559 | 25 | — | 0490-tools-2.js |
| openSymCard | 33585 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33612 | 33 | — | 0490-tools-2.js |
| openCard | 33646 | 34 | — | 0490-tools-2.js |
| autoArgs | 33681 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33691 | 27 | — | 0490-tools-2.js |
| keyWhere | 33722 | 8 | — | 0490-tools-2.js |
| howShown | 33730 | 1 | — | 0490-tools-2.js |
| howGo | 33731 | 1 | — | 0490-tools-2.js |
| howRow | 33732 | 9 | — | 0490-tools-2.js |
| cardForLine | 33742 | 24 | — | 0490-tools-2.js |
| cardKeys | 33767 | 1 | — | 0490-tools-2.js |
| cardHow | 33772 | 7 | — | 0490-tools-2.js |
| lsE | 33780 | 1 | — | 0490-tools-2.js |
| lsS | 33781 | 1 | — | 0490-tools-2.js |
| lessonFill | 33792 | 10 | — | 0490-tools-2.js |
| prHow | 33803 | 1 | — | 0490-tools-2.js |
| unitSheet | 33806 | 10 | — | 0490-tools-2.js |
| newestLine | 33819 | 1 | — | 0490-tools-2.js |
| openToolId | 33820 | 1 | — | 0490-tools-2.js |
| open3dTry | 33821 | 7 | — | 0490-tools-2.js |
| needLine | 33828 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33829 | 36 | — | 0490-tools-2.js |
| openAppCard | 33865 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33884 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33889 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33897 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33909 | 8 | — | 0500-lists.js |
| openLists | 33917 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33927 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33993 | 2 | — | 0510-result-actions.js |
| copyActs | 33995 | 1 | — | 0510-result-actions.js |
| valueSheet | 33996 | 6 | — | 0510-result-actions.js |
| resultSheet | 34010 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34023 | 7 | — | 0510-result-actions.js |
| keepResult | 34037 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34210 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34415 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34452 | 11 | — | 0520-settings.js |
| fitBar | 34469 | 8 | — | 0520-settings.js |
| fitEntry | 34487 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34503 | 10 | — | 0520-settings.js |
| precisionSheet | 34514 | 14 | — | 0520-settings.js |
| cycle | 34528 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34554 | 5 | — | 0530-about.js |
| shareApp | 34560 | 6 | — | 0530-about.js |
| sendFeedback | 34568 | 9 | — | 0530-about.js |
| openAbout | 34577 | 51 | — | 0530-about.js |
| loadLicenses | 34629 | 10 | — | 0530-about.js |
| openLicenses | 34639 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34669 | 1 | — | 0540-pro.js |
| proPrompt | 34675 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34712 | 5 | — | 0540-pro.js |
| openTerms | 34720 | 1 | — | 0540-pro.js |
| cautionLine | 34726 | 4 | — | 0540-pro.js |
| joinSentences | 34731 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34736 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34748 | 1 | — | 0540-pro.js |
| PRO_LINE | 34750 | 24 | — | 0540-pro.js |
| PRO_INFO | 34775 | 32 | — | 0540-pro.js |
| proFeatures | 34811 | 7 | — | 0540-pro.js |
| proIco | 34841 | 6 | — | 0540-pro.js |
| freeFeatures | 34848 | 6 | — | 0540-pro.js |
| openPro | 34854 | 7 | — | 0540-pro.js |
| proStrip | 34865 | 18 | — | 0540-pro.js |
| fillPro | 34883 | 78 | — | 0540-pro.js |
| buyPro | 34961 | 4 | — | 0540-pro.js |
| restorePro | 34965 | 5 | — | 0540-pro.js |
| proChanged | 34971 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34987 | 30 | — | 0550-export.js |
| plainNumber | 35022 | 4 | — | 0550-export.js |
| clearHistImport | 35034 | 4 | histImport | 0550-export.js |
| importHistory | 35038 | 6 | histImport | 0550-export.js |
| csvContext | 35059 | 6 | — | 0550-export.js |
| readContext | 35065 | 13 | — | 0550-export.js |
| mapSnapshot | 35078 | 1 | — | 0550-export.js |
| fitFormOk | 35083 | 1 | — | 0550-export.js |
| histArith | 35089 | 28 | — | 0550-export.js |
| histValueOk | 35117 | 1 | — | 0550-export.js |
| histDec | 35125 | 1 | — | 0550-export.js |
| histKindCell | 35133 | 1 | — | 0550-export.js |
| histValueCell | 35140 | 1 | — | 0550-export.js |
| histSolFits | 35143 | 9 | — | 0550-export.js |
| histValueFits | 35155 | 21 | — | 0550-export.js |
| histToolFromFile | 35180 | 15 | — | 0550-export.js |
| histKeyExpr | 35196 | 1 | — | 0550-export.js |
| histFromComma | 35198 | 7 | — | 0550-export.js |
| histFromFile | 35209 | 6 | — | 0550-export.js |
| histExprFromFile | 35218 | 4 | — | 0550-export.js |
| histMinute | 35224 | 1 | — | 0550-export.js |
| histFileSame | 35237 | 23 | — | 0550-export.js |
| histAnswerKey | 35263 | 6 | — | 0550-export.js |
| histSameLine | 35272 | 2 | — | 0550-export.js |
| renumberRead | 35278 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35293 | 6 | — | 0550-export.js |
| parseHistoryFile | 35300 | 91 | — | 0550-export.js |
| histCsvKey | 35416 | 1 | — | 0550-export.js |
| readHistoryFile | 35425 | 85 | histPinned | 0550-export.js |
| historyFileText | 35514 | 1 | — | 0550-export.js |
| exportHistory | 35517 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35548 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35553 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35561 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35571 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35577 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35586 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35604 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35634 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35657 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35664 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35699 | 7 | — | 0570-back-pause.js |
| resetKeys | 35710 | 5 | — | 0570-back-pause.js |
| resetSheet | 35715 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35740 | 12 | — | 0570-back-pause.js |
| undoReady | 35754 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35758 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35760 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35763 | 7 | — | 0570-back-pause.js |
| resetAll | 35770 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35800 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35809 | 23 | — | 0570-back-pause.js |
| defsOf | 35832 | 1 | — | 0570-back-pause.js |
| namesGone | 35834 | 10 | — | 0570-back-pause.js |
| putBackLater | 35847 | 7 | — | 0570-back-pause.js |
| lostSheet | 35856 | 10 | — | 0570-back-pause.js |
| resetUndo | 35866 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35927 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35936 | 4 | — | 0570-back-pause.js |
| plainObj | 35940 | 1 | — | 0570-back-pause.js |
| keptInner | 35942 | 1 | — | 0570-back-pause.js |
| nameOk | 35944 | 1 | — | 0570-back-pause.js |
| textOk | 35945 | 1 | — | 0570-back-pause.js |
| defVarOk | 35946 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35947 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35950 | 2 | — | 0570-back-pause.js |
| backupValue | 35953 | 57 | — | 0570-back-pause.js |
| backupCheck | 36013 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36062 | 4 | — | 0570-back-pause.js |
| utf8Size | 36087 | 10 | — | 0570-back-pause.js |
| megabytes | 36097 | 1 | — | 0570-back-pause.js |
| groupedInt | 36098 | 1 | — | 0570-back-pause.js |
| backupOver | 36100 | 35 | — | 0570-back-pause.js |
| backupData | 36136 | 24 | — | 0570-back-pause.js |
| backupExport | 36160 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36197 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36211 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36229 | 13 | — | 0570-back-pause.js |
| backupArrived | 36243 | 7 | — | 0570-back-pause.js |
| backupSheet | 36251 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36281 | 1 | — | 0570-back-pause.js |
| defineEach | 36283 | 12 | — | 0570-back-pause.js |
| backupApply | 36295 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36346 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36347 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36380 | 3 | — | 0580-boot.js |
| activeSkin | 36383 | 1 | — | 0580-boot.js |
| skinFace | 36385 | 6 | — | 0580-boot.js |
| openSettingAt | 36392 | 8 | — | 0580-boot.js |
| openThemes | 36401 | 5 | — | 0580-boot.js |
| closeSkinTip | 36411 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36412 | 21 | skinTip | 0580-boot.js |
| tellBars | 36436 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36446 | 7 | — | 0580-boot.js |
| addKeyHint | 36454 | 4 | — | 0580-boot.js |
| syncKeyHints | 36458 | 6 | — | 0580-boot.js |
| fitKeyHints | 36466 | 13 | — | 0580-boot.js |
| applyTheme | 36480 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36511 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36535 | 20 | — | 0580-boot.js |
| chooseLanguage | 36558 | 5 | — | 0580-boot.js |
| langAutoLabel | 36564 | 5 | — | 0580-boot.js |
| langAutoNote | 36569 | 1 | — | 0580-boot.js |
| setLanguage | 36570 | 25 | — | 0580-boot.js |
| boot | 36619 | 28 | — | 0580-boot.js |
| startupMark | 36652 | 8 | — | 0580-boot.js |
| startEngine | 36660 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
