# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,729、ページの関数の一番上の関数 1,601、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22905 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30713 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29742 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24291 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5237 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22649 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27600 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25719 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34222 | 205 | settings | 0520-settings.js |
| openPlot | 13537 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16455 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24936 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21735 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32471 | 193 | tools | 0480-tools-1.js |
| openWhole | 8972 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19049 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31451 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20728 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19815 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16678 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21527 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29342 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11304 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26028 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32225 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17243 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16200 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15954 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14239 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21201 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11466 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1695 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2686 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27834 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1569 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10727 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1702 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2192 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2427 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26201 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8106 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2651 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26329 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29615 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1699 | 46 | 2 | keepLine, releaseKept |
| histSel | 1677 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1704 | 7 | 2 | liveCell, liveCellOff |
| page | 1986 | 7 | 2 | setPage, settingsChanged |
| sugData | 12380 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36357 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1677 | 4 | 2 | closeNews, showNews |
| memory | 1679 | 4 | 2 | memAdd, memOp |
| fromBand | 1705 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 538 | 3 | 2 | ansAgain, ansBack |
| committing | 5214 | 3 | 2 | commit, commitWork |
| stopping | 5214 | 3 | 2 | commit, commitWork |
| skinTip | 36422 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1677 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1704 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1775 | 2 | 2 | autoFold, foldKeys |
| refitT | 754 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 835 | 1 | 2 | openSettings, saveSettings |
| livePending | 1703 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5214 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11839 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12380 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35043 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27044 | 4 | 1 | digitsMark |
| histReveal | 1708 | 3 | 1 | revealHistLine |
| pinch | 1835 | 3 | 1 | bindPinch |
| engineName | 34556 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 548 | 2 | 1 | setAnsFromPage |
| liveRes | 1703 | 2 | 1 | showPreview |
| progEl | 2364 | 2 | 1 | progBand |
| previewTimer | 3251 | 2 | 1 | exprChanged |
| busyTimer | 5214 | 2 | 1 | commitWork |
| flashTimer | 5511 | 2 | 1 | flashRecorded |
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
| casSigned | 4694 | 9 | — | 0100-giac-1.js |
| casTry | 4703 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4838 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4859 | 58 | — | 0100-giac-1.js |
| topArgs | 4918 | 10 | — | 0100-giac-1.js |
| orderNote | 4932 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4935 | 1 | — | 0100-giac-1.js |
| engineForm | 4936 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4937 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4938 | 44 | — | 0100-giac-1.js |
| exactAgain | 4993 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5004 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5041 | 15 | — | 0100-giac-1.js |
| quantityName | 5056 | 1 | — | 0100-giac-1.js |
| dimText | 5058 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5070 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5075 | 25 | — | 0100-giac-1.js |
| showPreview | 5108 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5120 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5121 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5122 | 36 | — | 0100-giac-1.js |
| inchHint | 5161 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5172 | 1 | — | 0100-giac-1.js |
| symbolNote | 5175 | 20 | — | 0100-giac-1.js |
| inchNote | 5195 | 11 | — | 0100-giac-1.js |
| cutMessage | 5207 | 6 | — | 0100-giac-1.js |
| commit | 5225 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5237 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5505 | 1 | — | 0100-giac-1.js |
| keptStale | 5506 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5508 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5512 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5519 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5563 | 19 | — | 0100-giac-1.js |
| releaseKept | 5584 | 31 | kept | 0100-giac-1.js |
| keptCut | 5621 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5669 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5693 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5703 | 16 | — | 0100-giac-1.js |
| definitionMade | 5719 | 30 | — | 0100-giac-1.js |
| setInput | 5749 | 8 | — | 0100-giac-1.js |
| hasAns | 5763 | 1 | — | 0110-giac-2.js |
| ansResolved | 5764 | 13 | — | 0110-giac-2.js |
| ansAgain | 5782 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5806 | 7 | — | 0110-giac-2.js |
| announce | 5838 | 7 | — | 0110-giac-2.js |
| formBoxes | 5871 | 1 | — | 0110-giac-2.js |
| cfRow | 5873 | 1 | — | 0110-giac-2.js |
| cfCol | 5874 | 1 | — | 0110-giac-2.js |
| cfOp | 5875 | 1 | — | 0110-giac-2.js |
| cfBig | 5876 | 1 | — | 0110-giac-2.js |
| cfT | 5877 | 1 | — | 0110-giac-2.js |
| cfLbl | 5878 | 1 | — | 0110-giac-2.js |
| textWidth | 5978 | 1 | — | 0110-giac-2.js |
| cfTeX | 5980 | 1 | — | 0110-giac-2.js |
| renderTeX | 5981 | 4 | — | 0110-giac-2.js |
| scanBox | 5989 | 11 | — | 0110-giac-2.js |
| boxText | 6001 | 5 | — | 0110-giac-2.js |
| isName | 6006 | 1 | — | 0110-giac-2.js |
| asUnknown | 6009 | 5 | — | 0110-giac-2.js |
| formUnknown | 6017 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6019 | 9 | — | 0110-giac-2.js |
| formVar | 6029 | 5 | — | 0110-giac-2.js |
| formValue | 6034 | 10 | — | 0110-giac-2.js |
| eqNames | 6045 | 4 | — | 0110-giac-2.js |
| countEq | 6049 | 1 | — | 0110-giac-2.js |
| formProblems | 6051 | 36 | — | 0110-giac-2.js |
| formMissing | 6088 | 9 | — | 0110-giac-2.js |
| openForm | 6098 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6221 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6283 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6307 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6357 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6361 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6396 | 7 | — | 0110-giac-2.js |
| showCellPos | 6403 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6408 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6436 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6446 | 1 | — | 0110-giac-2.js |
| buildEquations | 6447 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6481 | 2 | — | 0110-giac-2.js |
| removeEquation | 6483 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6494 | 6 | — | 0110-giac-2.js |
| eqSide | 6501 | 5 | — | 0110-giac-2.js |
| solveExpr | 6506 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6520 | 4 | — | 0110-giac-2.js |
| closeForm | 6524 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6536 | 4 | — | 0110-giac-2.js |
| focusBox | 6543 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6552 | 11 | — | 0110-giac-2.js |
| formEnter | 6566 | 17 | — | 0110-giac-2.js |
| formChanged | 6583 | 67 | — | 0110-giac-2.js |
| revealResult | 6654 | 14 | — | 0110-giac-2.js |
| formInsert | 6669 | 17 | — | 0110-giac-2.js |
| formCalculate | 6686 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6719 | 8 | — | 0110-giac-2.js |
| formRestore | 6727 | 8 | — | 0110-giac-2.js |
| formRemember | 6736 | 19 | — | 0110-giac-2.js |
| keepDraft | 6758 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6763 | 5 | — | 0110-giac-2.js |
| formStep | 6769 | 14 | — | 0110-giac-2.js |
| formClear | 6783 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6794 | 23 | — | 0110-giac-2.js |
| matrixCells | 6818 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6828 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6841 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6858 | 11 | — | 0110-giac-2.js |
| pasteValue | 6871 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6879 | 10 | — | 0110-giac-2.js |
| pastedValues | 6890 | 12 | — | 0110-giac-2.js |
| pasteText | 6904 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6910 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6977 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6986 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7015 | 27 | — | 0110-giac-2.js |
| parseBlock | 7042 | 17 | — | 0110-giac-2.js |
| formPaste | 7059 | 42 | — | 0110-giac-2.js |
| splitTop | 7103 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7114 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7157 | 8 | — | 0110-giac-2.js |
| hasX | 7171 | 1 | — | 0110-giac-2.js |
| r6 | 7172 | 1 | — | 0110-giac-2.js |
| eqVars | 7173 | 4 | — | 0110-giac-2.js |
| formGraphable | 7177 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7197 | 11 | — | 0110-giac-2.js |
| around | 7208 | 1 | — | 0110-giac-2.js |
| pairText | 7209 | 1 | — | 0110-giac-2.js |
| formGraph | 7210 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7294 | 11 | — | 0120-giac-3.js |
| plotSystem | 7306 | 15 | — | 0120-giac-3.js |
| matrixRows | 7332 | 15 | — | 0120-giac-3.js |
| graphRoute | 7347 | 32 | — | 0120-giac-3.js |
| graphOf | 7379 | 23 | — | 0120-giac-3.js |
| graphLabel | 7403 | 2 | — | 0120-giac-3.js |
| plottable | 7410 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7419 | 1 | — | 0120-giac-3.js |
| beforeClose | 7421 | 4 | — | 0120-giac-3.js |
| selectBox | 7427 | 17 | — | 0120-giac-3.js |
| firstPart | 7446 | 5 | — | 0120-giac-3.js |
| referenceParts | 7464 | 1 | — | 0120-giac-3.js |
| referenceText | 7465 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7466 | 1 | — | 0120-giac-3.js |
| lineRefs | 7468 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7469 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7491 | 16 | — | 0120-giac-3.js |
| rowValue | 7537 | 7 | — | 0120-giac-3.js |
| insertText | 7547 | 7 | — | 0120-giac-3.js |
| wrapValue | 7554 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7568 | 7 | — | 0120-giac-3.js |
| roundHowText | 7576 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7582 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7607 | 4 | — | 0120-giac-3.js |
| halfUlp | 7612 | 6 | — | 0120-giac-3.js |
| keptValue | 7625 | 7 | — | 0120-giac-3.js |
| applyUnc | 7634 | 10 | — | 0120-giac-3.js |
| settlePM | 7648 | 1 | — | 0120-giac-3.js |
| settleUnc | 7653 | 21 | — | 0120-giac-3.js |
| pmRight | 7692 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7693 | 1 | — | 0120-giac-3.js |
| lossKind | 7694 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7709 | 1 | — | 0120-giac-3.js |
| lossFound | 7712 | 17 | — | 0120-giac-3.js |
| settleLoss | 7731 | 31 | — | 0120-giac-3.js |
| lossPreview | 7764 | 6 | — | 0120-giac-3.js |
| decParts | 7772 | 6 | — | 0120-giac-3.js |
| sigDigits | 7779 | 1 | — | 0120-giac-3.js |
| roundSig | 7781 | 12 | — | 0120-giac-3.js |
| decAgree | 7794 | 7 | — | 0120-giac-3.js |
| curPrecision | 7802 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7806 | 1 | — | 0120-giac-3.js |
| ansBack | 7822 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7840 | 1 | — | 0120-giac-3.js |
| bigGet | 7846 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7849 | 1 | — | 0120-giac-3.js |
| bigTried | 7850 | 1 | — | 0120-giac-3.js |
| hpGet | 7851 | 1 | — | 0120-giac-3.js |
| selUnc | 7855 | 5 | — | 0120-giac-3.js |
| lineUsable | 7861 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7863 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7867 | 5 | — | 0120-giac-3.js |
| refApprox | 7873 | 12 | — | 0120-giac-3.js |
| refineRefs | 7889 | 31 | — | 0120-giac-3.js |
| askExact | 7926 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7933 | 10 | — | 0120-giac-3.js |
| knowSure | 7945 | 17 | — | 0120-giac-3.js |
| sureRefs | 7963 | 1 | — | 0120-giac-3.js |
| lineAgain | 7969 | 1 | — | 0120-giac-3.js |
| bigExact | 7970 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8012 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8024 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8030 | 4 | — | 0120-giac-3.js |
| insertResult | 8035 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8073 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8082 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8084 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8090 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8091 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8099 | 1 | — | 0120-giac-3.js |
| renderHistory | 8107 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8146 | 4 | — | 0120-giac-3.js |
| drawOlder | 8150 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8165 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8169 | 12 | — | 0120-giac-3.js |
| historyItem | 8182 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8245 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8271 | 16 | — | 0120-giac-3.js |
| oneItems | 8293 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8294 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8295 | 11 | — | 0120-giac-3.js |
| oneLines | 8306 | 14 | — | 0120-giac-3.js |
| edgeFade | 8322 | 6 | — | 0120-giac-3.js |
| fadeSel | 8332 | 1 | — | 0120-giac-3.js |
| fadesIn | 8333 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8346 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8355 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8381 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8432 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8433 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8441 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8475 | 92 | — | 0120-giac-3.js |
| functionOfX | 8570 | 8 | — | 0120-giac-3.js |
| outerParens | 8579 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8598 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8657 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8667 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8677 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8690 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8694 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8706 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8719 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8722 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8742 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8748 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8749 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8756 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8785 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8786 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8790 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8810 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8925 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8972 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9161 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9226 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9258 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9279 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10391 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10403 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10426 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10429 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10435 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10436 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10453 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10457 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10458 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10470 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10481 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10543 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10582 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10711 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10753 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10760 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10761 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10774 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10775 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10776 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10782 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10808 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10816 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10882 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10924 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10933 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10942 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10951 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10961 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10975 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10991 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10996 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11008 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11009 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11011 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11014 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11021 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11033 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11034 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11036 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11045 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11060 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11071 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11072 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11089 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11105 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11120 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11134 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11135 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11137 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11184 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11202 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11210 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11231 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11232 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11243 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11256 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11290 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11304 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11458 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11467 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11485 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11494 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11515 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11521 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11542 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11548 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11558 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11573 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11605 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11610 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11649 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11678 | 17 | — | 0150-a-line-of-the.js |
| panel | 11697 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11742 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11811 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11819 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11840 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11845 | 14 | — | 0160-examples.js |
| runStarter | 11859 | 6 | nextOpts | 0160-examples.js |
| useExample | 12009 | 5 | — | 0160-examples.js |
| openExamples | 12014 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12048 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12083 | 7 | — | 0170-catalogs.js |
| catName | 12127 | 1 | — | 0170-catalogs.js |
| openCatalog | 12246 | 73 | — | 0170-catalogs.js |
| catalogRow | 12319 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12353 | 11 | — | 0170-catalogs.js |
| useItem | 12364 | 5 | — | 0170-catalogs.js |
| unitText | 12406 | 5 | — | 0170-catalogs.js |
| loadSugData | 12411 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12418 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12446 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12462 | 15 | — | 0170-catalogs.js |
| unitsIn | 12479 | 14 | — | 0170-catalogs.js |
| unitNote | 12493 | 1 | — | 0170-catalogs.js |
| conversionChips | 12509 | 13 | — | 0170-catalogs.js |
| nameChips | 12524 | 40 | — | 0170-catalogs.js |
| unitCategory | 12565 | 4 | — | 0170-catalogs.js |
| showSuggest | 12569 | 11 | — | 0170-catalogs.js |
| applySuggest | 12581 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12602 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12644 | 62 | — | 0170-catalogs.js |
| argContext | 12711 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12729 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12765 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12793 | 1 | — | 0180-plot.js |
| topParts | 12795 | 12 | — | 0180-plot.js |
| topEquals | 12808 | 9 | — | 0180-plot.js |
| lineItems | 12820 | 28 | — | 0180-plot.js |
| equal2dKey | 12852 | 1 | — | 0180-plot.js |
| equal2dFor | 12853 | 9 | — | 0180-plot.js |
| plotItems | 12862 | 7 | — | 0180-plot.js |
| itemDefines | 12872 | 1 | — | 0180-plot.js |
| boxKind | 12886 | 1 | — | 0180-plot.js |
| tRange | 12888 | 1 | — | 0180-plot.js |
| sampleCurve | 12890 | 27 | — | 0180-plot.js |
| marchCells | 12919 | 48 | — | 0180-plot.js |
| gridAxis | 12967 | 1 | — | 0180-plot.js |
| computeImplicit | 12969 | 50 | — | 0180-plot.js |
| implicitWindow | 13020 | 8 | — | 0180-plot.js |
| shownExpr | 13031 | 1 | — | 0180-plot.js |
| setItems | 13032 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13073 | 1 | — | 0190-sliders.js |
| sliderLetters | 13075 | 13 | — | 0190-sliders.js |
| withSliders | 13089 | 4 | — | 0190-sliders.js |
| sliderOf | 13096 | 9 | — | 0190-sliders.js |
| sliderSet | 13105 | 5 | — | 0190-sliders.js |
| sliderValues | 13110 | 5 | — | 0190-sliders.js |
| sliderShown | 13115 | 1 | — | 0190-sliders.js |
| sliderBox | 13118 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13244 | 22 | — | 0190-sliders.js |
| sliderGif | 13268 | 39 | — | 0190-sliders.js |
| frameWithBand | 13308 | 12 | — | 0190-sliders.js |
| closedCurve | 13322 | 6 | — | 0190-sliders.js |
| selfCrossings | 13334 | 35 | — | 0190-sliders.js |
| crossesItself | 13369 | 38 | — | 0190-sliders.js |
| overlapShare | 13410 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13446 | 1 | — | 0190-sliders.js |
| curveValue | 13447 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13463 | 23 | — | 0190-sliders.js |
| computeCurves | 13486 | 12 | — | 0190-sliders.js |
| curvesBox | 13499 | 8 | — | 0190-sliders.js |
| drawCurves | 13507 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13527 | 10 | — | 0190-sliders.js |
| openPlot | 13537 | 204 | — | 0190-sliders.js |
| openPlotWith | 13749 | 30 | — | 0190-sliders.js |
| askEngine | 13785 | 4 | — | 0190-sliders.js |
| numValue | 13793 | 5 | — | 0190-sliders.js |
| exactText | 13799 | 4 | — | 0190-sliders.js |
| withoutC | 13806 | 8 | — | 0190-sliders.js |
| applyPending | 13815 | 45 | — | 0190-sliders.js |
| compute | 13860 | 98 | — | 0190-sliders.js |
| autoView | 13958 | 50 | — | 0190-sliders.js |
| ctlRoom | 14009 | 4 | — | 0190-sliders.js |
| withoutRoom | 14014 | 5 | — | 0190-sliders.js |
| gifRoom | 14020 | 5 | — | 0190-sliders.js |
| niceStep | 14025 | 6 | — | 0190-sliders.js |
| engineNum | 14032 | 3 | — | 0190-sliders.js |
| fmt | 14036 | 7 | — | 0190-sliders.js |
| gridValues | 14045 | 8 | — | 0190-sliders.js |
| viewOk | 14054 | 4 | — | 0190-sliders.js |
| draw | 14058 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14169 | 27 | — | 0190-sliders.js |
| shortValue | 14198 | 10 | — | 0190-sliders.js |
| zoom | 14208 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14239 | 134 | — | 0190-sliders.js |
| showPoint | 14373 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14399 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14447 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14448 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14453 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14469 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14473 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14474 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14489 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14518 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14528 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14549 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14601 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14606 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14612 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14623 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14634 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14645 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14670 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14685 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14706 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14713 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14720 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14739 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14757 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14759 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14772 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14799 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14801 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14806 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14819 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14827 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14829 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14848 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14871 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14877 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14885 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14904 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14935 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14947 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14960 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14962 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14967 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14973 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14974 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14976 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14977 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14984 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 15002 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15029 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15097 | 62 | — | 0230-area.js |
| syncAreaBox | 15160 | 8 | — | 0230-area.js |
| setAreaOpen | 15170 | 11 | — | 0230-area.js |
| revToggled | 15183 | 11 | — | 0230-area.js |
| revFailed | 15202 | 6 | — | 0230-area.js |
| revLit | 15208 | 1 | — | 0230-area.js |
| revTo3d | 15209 | 25 | — | 0230-area.js |
| revHint | 15236 | 13 | — | 0230-area.js |
| revReady | 15251 | 7 | — | 0230-area.js |
| buildShapes | 15262 | 27 | — | 0230-area.js |
| buildShapes2d | 15289 | 1 | — | 0230-area.js |
| drawShape2d | 15292 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15303 | 23 | — | 0230-area.js |
| areaG | 15326 | 1 | — | 0230-area.js |
| areaTyped | 15330 | 1 | — | 0230-area.js |
| areaPairChanged | 15331 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15403 | 16 | — | 0230-area.js |
| findCrossings | 15423 | 34 | — | 0230-area.js |
| crossingsOver | 15460 | 12 | — | 0230-area.js |
| niceNumber | 15474 | 14 | — | 0230-area.js |
| short | 15488 | 1 | — | 0230-area.js |
| numberPart | 15490 | 4 | — | 0230-area.js |
| splitRoots | 15495 | 8 | — | 0230-area.js |
| computeArea | 15506 | 11 | — | 0230-area.js |
| areaKey | 15518 | 4 | — | 0230-area.js |
| showAreaMode | 15522 | 7 | — | 0230-area.js |
| setAreaMode | 15529 | 11 | — | 0230-area.js |
| revealArea | 15541 | 9 | — | 0230-area.js |
| computeAreaOnly | 15551 | 75 | — | 0230-area.js |
| seriesY | 15628 | 11 | — | 0230-area.js |
| drawArea | 15639 | 88 | — | 0230-area.js |
| fmtK | 15728 | 5 | — | 0230-area.js |
| revState | 15734 | 4 | — | 0230-area.js |
| revUndoable | 15738 | 12 | — | 0230-area.js |
| revRestore | 15750 | 7 | — | 0230-area.js |
| revOpen | 15758 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15777 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15778 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15780 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15785 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15797 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15800 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15814 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15848 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15855 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15863 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15883 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15893 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15897 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15952 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15954 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16092 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16119 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16200 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16344 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16376 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16389 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16405 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16406 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16408 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16420 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16433 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16440 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16444 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16455 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16661 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16678 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16844 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16862 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16865 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16889 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16909 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16916 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16941 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16954 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17020 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17134 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17169 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17182 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17212 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17234 | 1 | — | 0260-volume.js |
| shapeTo3d | 17236 | 7 | — | 0260-volume.js |
| buildVolume3d | 17243 | 143 | — | 0260-volume.js |
| volumeAuto | 17388 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17400 | 6 | — | 0260-volume.js |
| drawSphere | 17408 | 25 | — | 0260-volume.js |
| clearVolume | 17434 | 8 | — | 0260-volume.js |
| setVolumeShade | 17444 | 15 | — | 0260-volume.js |
| solidNow | 17467 | 7 | — | 0260-volume.js |
| showSolidValues | 17474 | 17 | — | 0260-volume.js |
| solidRefresh | 17492 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17497 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17504 | 30 | — | 0260-volume.js |
| volumeSetup | 17535 | 10 | — | 0260-volume.js |
| realRegion | 17555 | 10 | — | 0260-volume.js |
| findRealRegion | 17565 | 58 | — | 0260-volume.js |
| signChanges | 17624 | 9 | — | 0260-volume.js |
| polar | 17633 | 1 | — | 0260-volume.js |
| regionExpr | 17636 | 6 | — | 0260-volume.js |
| regionNumeric | 17644 | 10 | — | 0260-volume.js |
| regionDigits | 17655 | 1 | — | 0260-volume.js |
| regionExact | 17661 | 1 | — | 0260-volume.js |
| regionIntegral | 17664 | 9 | — | 0260-volume.js |
| aboutValue | 17674 | 1 | — | 0260-volume.js |
| computeVolume | 17677 | 32 | — | 0260-volume.js |
| encOffer | 17712 | 9 | — | 0260-volume.js |
| computeSurface | 17723 | 64 | — | 0260-volume.js |
| encD | 17810 | 1 | — | 0260-volume.js |
| encGrid | 17812 | 5 | — | 0260-volume.js |
| encParts | 17818 | 22 | — | 0260-volume.js |
| encEdge | 17842 | 14 | — | 0260-volume.js |
| nearSimples | 17857 | 12 | — | 0260-volume.js |
| nearSimple | 17869 | 1 | — | 0260-volume.js |
| shiftSq | 17871 | 1 | — | 0260-volume.js |
| encValues | 17873 | 1 | — | 0260-volume.js |
| encRound | 17875 | 39 | — | 0260-volume.js |
| encRect | 17916 | 33 | — | 0260-volume.js |
| encSum | 17951 | 28 | — | 0260-volume.js |
| encNumeric | 17981 | 6 | — | 0260-volume.js |
| encText | 17988 | 12 | — | 0260-volume.js |
| encExpr | 18002 | 13 | — | 0260-volume.js |
| encIntegral | 18017 | 20 | — | 0260-volume.js |
| encRegion | 18040 | 34 | — | 0260-volume.js |
| computeEnclosed | 18075 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18165 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18166 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18179 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18191 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18212 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18214 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18313 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18385 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18402 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18402 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18404 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18411 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18426 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18434 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18440 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18474 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18484 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18496 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18580 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18586 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18595 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18668 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18670 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18679 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18704 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18735 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18801 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18821 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18834 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18845 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18846 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18852 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18902 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18903 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18909 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18933 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18942 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18973 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18980 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18983 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18990 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19008 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19012 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19036 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19043 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19048 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19049 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19233 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19246 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19296 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19304 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19320 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19354 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19372 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19373 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19380 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19386 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19398 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19403 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19418 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19437 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19458 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19508 | 10 | — | 0290-3d-plot-1.js |
| labText | 19519 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19522 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19523 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19534 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19549 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19554 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19573 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19588 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19617 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19619 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19621 | 1 | — | 0290-3d-plot-1.js |
| digits | 19623 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19633 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19637 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19644 | 29 | — | 0290-3d-plot-1.js |
| digText | 19674 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19683 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19685 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19687 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19691 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19703 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19783 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19792 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19808 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19815 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19988 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20015 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20044 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20065 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20077 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20090 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20103 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20163 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20166 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20195 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20273 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20304 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20346 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20392 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20399 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20405 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20414 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20419 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20425 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20426 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20427 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20431 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20432 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20433 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20441 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20493 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20517 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20574 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20604 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20635 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20659 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20666 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20721 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20728 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20939 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20958 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21001 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21004 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21005 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21007 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21011 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21017 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21132 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21181 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21201 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21336 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21349 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21406 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21527 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21692 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21735 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21935 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21956 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21958 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21969 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21988 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22019 | 1 | — | 0310-3d-plot-3.js |
| pp | 22021 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22024 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22031 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22041 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22048 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22086 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22126 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22134 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22141 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22171 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22173 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22180 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22197 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22211 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22286 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22401 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22471 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22500 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22553 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22578 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22637 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22649 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22901 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22905 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23688 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23701 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23722 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23753 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23973 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23974 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23976 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23985 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23986 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23988 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23991 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23992 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23998 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24009 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24010 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24023 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24056 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24070 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24090 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24113 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24137 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24158 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24173 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24193 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24219 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24229 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24252 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24265 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24291 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24821 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24827 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24829 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24848 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24906 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24910 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24916 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24924 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24936 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25139 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25142 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25145 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25146 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25147 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25173 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25180 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25192 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25201 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25221 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25244 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25250 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25254 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25273 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25311 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25355 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25389 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25391 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25392 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25398 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25400 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25412 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25425 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25437 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25448 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25467 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25480 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25502 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25509 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25521 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25526 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25571 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25599 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25614 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25651 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25719 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25932 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25957 | 14 | — | 0380-user-definitions.js |
| noteNames | 25972 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25988 | 26 | — | 0380-user-definitions.js |
| renameDef | 26018 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26027 | 1 | — | 0380-user-definitions.js |
| openDefs | 26028 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26175 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26183 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26202 | 9 | — | 0390-exchange-rates.js |
| openRates | 26211 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26245 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26255 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26256 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26265 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26276 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26286 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26330 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26351 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26363 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26376 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26389 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26390 | 28 | — | 0400-history-search-selection.js |
| selKey | 26423 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26424 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26448 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26473 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26481 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26509 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26517 | 12 | — | 0400-history-search-selection.js |
| selMore | 26529 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26602 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26607 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26619 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26620 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26636 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26645 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26670 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26695 | 12 | — | 0410-memory-keys.js |
| showMemory | 26707 | 6 | — | 0410-memory-keys.js |
| memOp | 26719 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26736 | 3 | — | 0410-memory-keys.js |
| memAdd | 26739 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26789 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26806 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26816 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26822 | 5 | — | 0420-what-is-new.js |
| closeNews | 26829 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26830 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26875 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26898 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26899 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26902 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26913 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26915 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26944 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26954 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26959 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26968 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27018 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27020 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27036 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27045 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27054 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27072 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27094 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27112 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27121 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27138 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27141 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27147 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27156 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27166 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27177 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27201 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27222 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27223 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27237 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27243 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27249 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27264 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27368 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27375 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27403 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27409 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27418 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27425 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27434 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27439 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27444 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27445 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27446 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27455 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27460 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27471 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27478 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27502 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27505 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27522 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27553 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27560 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27563 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27566 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27570 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27581 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27600 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27819 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27837 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27839 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27847 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27850 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27859 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27866 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27873 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27901 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27902 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27906 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27918 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27932 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27994 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28027 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28116 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28129 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28162 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28225 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28227 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28263 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28296 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28309 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28315 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28319 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28323 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28384 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28394 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28404 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28507 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28582 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28632 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28705 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28745 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28750 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28756 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28814 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28821 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28823 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28843 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28844 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28845 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28847 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28850 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28851 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28897 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28912 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28916 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28922 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28928 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28974 | 1 | — | 0450-conversion.js |
| fuelFrom | 28975 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28978 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28997 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28999 | 5 | — | 0460-statistics-1.js |
| statNum | 29005 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29020 | 5 | — | 0460-statistics-1.js |
| statVal | 29029 | 4 | — | 0460-statistics-1.js |
| statPlain | 29041 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29052 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29064 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29076 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29089 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29096 | 4 | — | 0460-statistics-1.js |
| statMedian | 29106 | 1 | — | 0460-statistics-1.js |
| statSum | 29110 | 5 | — | 0460-statistics-1.js |
| statOne | 29116 | 17 | — | 0460-statistics-1.js |
| allSame | 29136 | 1 | — | 0460-statistics-1.js |
| statLine | 29139 | 17 | — | 0460-statistics-1.js |
| statR2 | 29158 | 10 | — | 0460-statistics-1.js |
| statModels | 29169 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29288 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29298 | 14 | — | 0460-statistics-1.js |
| slipKey | 29340 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29342 | 155 | — | 0460-statistics-1.js |
| importDecode | 29512 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29529 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29550 | 7 | — | 0460-statistics-1.js |
| importParse | 29558 | 33 | — | 0460-statistics-1.js |
| importFailText | 29591 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29602 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29617 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29692 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29716 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29722 | 2 | — | 0460-statistics-1.js |
| noteWord | 29726 | 1 | — | 0460-statistics-1.js |
| noteUses | 29728 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29742 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30418 | 9 | — | 0460-statistics-1.js |
| DISTS | 30428 | 7 | — | 0460-statistics-1.js |
| distCheck | 30437 | 7 | — | 0460-statistics-1.js |
| distPdf | 30445 | 14 | — | 0460-statistics-1.js |
| distMoments | 30480 | 7 | — | 0470-statistics-2.js |
| distRange | 30487 | 8 | — | 0470-statistics-2.js |
| distExpr | 30501 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30518 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30561 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30589 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30605 | 8 | — | 0470-statistics-2.js |
| tickNum | 30613 | 1 | — | 0470-statistics-2.js |
| binStep | 30617 | 10 | — | 0470-statistics-2.js |
| statPoly | 30628 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30649 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30651 | 1 | — | 0470-statistics-2.js |
| statsNow | 30657 | 1 | — | 0470-statistics-2.js |
| statsWith | 30664 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30676 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30699 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30713 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31451 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31836 | 1 | — | 0480-tools-1.js |
| toolMatches | 31837 | 6 | — | 0480-tools-1.js |
| toolTexts | 31848 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31861 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31870 | 4 | — | 0480-tools-1.js |
| toolMoment | 31879 | 1 | — | 0480-tools-1.js |
| toolCopy | 31880 | 1 | — | 0480-tools-1.js |
| toolKeep | 31881 | 1 | — | 0480-tools-1.js |
| toolMemo | 31883 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31884 | 1 | — | 0480-tools-1.js |
| itApi | 31885 | 8 | — | 0480-tools-1.js |
| loadCAD | 31894 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31900 | 4 | — | 0480-tools-1.js |
| cadApi | 31904 | 12 | — | 0480-tools-1.js |
| openCAD | 31916 | 4 | — | 0480-tools-1.js |
| pickCad | 31922 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31947 | 8 | — | 0480-tools-1.js |
| cadArrived | 31955 | 26 | — | 0480-tools-1.js |
| loadAR | 31982 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31985 | 4 | — | 0480-tools-1.js |
| arApi | 31991 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31998 | 3 | — | 0480-tools-1.js |
| loadTech | 32004 | 4 | — | 0480-tools-1.js |
| jsonOf | 32008 | 1 | — | 0480-tools-1.js |
| techApi | 32009 | 23 | — | 0480-tools-1.js |
| openTech | 32032 | 3 | — | 0480-tools-1.js |
| addToolLine | 32037 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32051 | 1 | — | 0480-tools-1.js |
| itKindOf | 32056 | 15 | — | 0480-tools-1.js |
| itWork | 32071 | 4 | — | 0480-tools-1.js |
| itPreview | 32076 | 8 | — | 0480-tools-1.js |
| itCommit | 32085 | 8 | — | 0480-tools-1.js |
| updateItBand | 32096 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32112 | 3 | — | 0480-tools-1.js |
| useTool | 32115 | 11 | — | 0480-tools-1.js |
| toolRow | 32126 | 5 | — | 0480-tools-1.js |
| openTools | 32131 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32197 | 2 | — | 0480-tools-1.js |
| PV | 32200 | 23 | — | 0480-tools-1.js |
| PHYS | 32225 | 144 | — | 0480-tools-1.js |
| sigDigits | 32370 | 8 | — | 0480-tools-1.js |
| sigRound | 32380 | 13 | — | 0480-tools-1.js |
| unitShow | 32394 | 1 | — | 0480-tools-1.js |
| supNum | 32395 | 1 | — | 0480-tools-1.js |
| unitDim | 32398 | 8 | — | 0480-tools-1.js |
| physValue | 32408 | 14 | — | 0480-tools-1.js |
| physParse | 32423 | 6 | — | 0480-tools-1.js |
| physSolve | 32430 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32471 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32672 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32673 | 1 | — | 0480-tools-1.js |
| prRng | 32676 | 5 | — | 0480-tools-1.js |
| prGcd | 32681 | 1 | — | 0480-tools-1.js |
| prQ | 32682 | 1 | — | 0480-tools-1.js |
| prQtext | 32683 | 1 | — | 0480-tools-1.js |
| prPoly | 32686 | 9 | — | 0480-tools-1.js |
| prMake | 32696 | 75 | — | 0480-tools-1.js |
| prSteps | 32772 | 1 | — | 0480-tools-1.js |
| prAsk | 32773 | 6 | — | 0480-tools-1.js |
| prAnswer | 32780 | 8 | — | 0480-tools-1.js |
| prParts | 32789 | 7 | — | 0480-tools-1.js |
| prJudge | 32797 | 23 | — | 0480-tools-1.js |
| prHint | 32821 | 11 | — | 0480-tools-1.js |
| prRedo | 32832 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32833 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32834 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32838 | 2 | — | 0480-tools-1.js |
| prIsIT | 32840 | 1 | — | 0480-tools-1.js |
| prSub | 32841 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32842 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32843 | 76 | — | 0480-tools-1.js |
| prAskIT | 32919 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32945 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32957 | 18 | — | 0480-tools-1.js |
| prHintIT | 32976 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33004 | 32 | — | 0480-tools-1.js |
| itGoName | 33152 | 6 | — | 0490-tools-2.js |
| itGo | 33158 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33163 | 23 | — | 0490-tools-2.js |
| openITIndex | 33186 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33200 | 13 | — | 0490-tools-2.js |
| prPrint | 33213 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33223 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33333 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33417 | 1 | — | 0490-tools-2.js |
| cardOf | 33426 | 1 | — | 0490-tools-2.js |
| levelName | 33427 | 1 | — | 0490-tools-2.js |
| openLearn | 33428 | 30 | — | 0490-tools-2.js |
| cardGraph | 33459 | 34 | — | 0490-tools-2.js |
| cardExample | 33497 | 18 | — | 0490-tools-2.js |
| cardSection | 33515 | 1 | — | 0490-tools-2.js |
| symLearned | 33532 | 1 | — | 0490-tools-2.js |
| symDictInto | 33533 | 26 | — | 0490-tools-2.js |
| symExample | 33563 | 7 | — | 0490-tools-2.js |
| symSlider | 33571 | 25 | — | 0490-tools-2.js |
| openSymCard | 33597 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33624 | 33 | — | 0490-tools-2.js |
| openCard | 33658 | 34 | — | 0490-tools-2.js |
| autoArgs | 33693 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33703 | 27 | — | 0490-tools-2.js |
| keyWhere | 33734 | 8 | — | 0490-tools-2.js |
| howShown | 33742 | 1 | — | 0490-tools-2.js |
| howGo | 33743 | 1 | — | 0490-tools-2.js |
| howRow | 33744 | 9 | — | 0490-tools-2.js |
| cardForLine | 33754 | 24 | — | 0490-tools-2.js |
| cardKeys | 33779 | 1 | — | 0490-tools-2.js |
| cardHow | 33784 | 7 | — | 0490-tools-2.js |
| lsE | 33792 | 1 | — | 0490-tools-2.js |
| lsS | 33793 | 1 | — | 0490-tools-2.js |
| lessonFill | 33804 | 10 | — | 0490-tools-2.js |
| prHow | 33815 | 1 | — | 0490-tools-2.js |
| unitSheet | 33818 | 10 | — | 0490-tools-2.js |
| newestLine | 33831 | 1 | — | 0490-tools-2.js |
| openToolId | 33832 | 1 | — | 0490-tools-2.js |
| open3dTry | 33833 | 7 | — | 0490-tools-2.js |
| needLine | 33840 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33841 | 36 | — | 0490-tools-2.js |
| openAppCard | 33877 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33896 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33901 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33909 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33921 | 8 | — | 0500-lists.js |
| openLists | 33929 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33939 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34005 | 2 | — | 0510-result-actions.js |
| copyActs | 34007 | 1 | — | 0510-result-actions.js |
| valueSheet | 34008 | 6 | — | 0510-result-actions.js |
| resultSheet | 34022 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34035 | 7 | — | 0510-result-actions.js |
| keepResult | 34049 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34222 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34427 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34464 | 11 | — | 0520-settings.js |
| fitBar | 34481 | 8 | — | 0520-settings.js |
| fitEntry | 34499 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34515 | 10 | — | 0520-settings.js |
| precisionSheet | 34526 | 14 | — | 0520-settings.js |
| cycle | 34540 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34566 | 5 | — | 0530-about.js |
| shareApp | 34572 | 6 | — | 0530-about.js |
| sendFeedback | 34580 | 9 | — | 0530-about.js |
| openAbout | 34589 | 51 | — | 0530-about.js |
| loadLicenses | 34641 | 10 | — | 0530-about.js |
| openLicenses | 34651 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34681 | 1 | — | 0540-pro.js |
| proPrompt | 34687 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34724 | 5 | — | 0540-pro.js |
| openTerms | 34732 | 1 | — | 0540-pro.js |
| cautionLine | 34738 | 4 | — | 0540-pro.js |
| joinSentences | 34743 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34748 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34760 | 1 | — | 0540-pro.js |
| PRO_LINE | 34762 | 24 | — | 0540-pro.js |
| PRO_INFO | 34787 | 32 | — | 0540-pro.js |
| proFeatures | 34823 | 7 | — | 0540-pro.js |
| proIco | 34853 | 6 | — | 0540-pro.js |
| freeFeatures | 34860 | 6 | — | 0540-pro.js |
| openPro | 34866 | 7 | — | 0540-pro.js |
| proStrip | 34877 | 18 | — | 0540-pro.js |
| fillPro | 34895 | 78 | — | 0540-pro.js |
| buyPro | 34973 | 4 | — | 0540-pro.js |
| restorePro | 34977 | 5 | — | 0540-pro.js |
| proChanged | 34983 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34999 | 30 | — | 0550-export.js |
| plainNumber | 35034 | 4 | — | 0550-export.js |
| clearHistImport | 35046 | 4 | histImport | 0550-export.js |
| importHistory | 35050 | 6 | histImport | 0550-export.js |
| csvContext | 35071 | 6 | — | 0550-export.js |
| readContext | 35077 | 13 | — | 0550-export.js |
| mapSnapshot | 35090 | 1 | — | 0550-export.js |
| fitFormOk | 35095 | 1 | — | 0550-export.js |
| histArith | 35101 | 28 | — | 0550-export.js |
| histValueOk | 35129 | 1 | — | 0550-export.js |
| histDec | 35137 | 1 | — | 0550-export.js |
| histKindCell | 35145 | 1 | — | 0550-export.js |
| histValueCell | 35152 | 1 | — | 0550-export.js |
| histSolFits | 35155 | 9 | — | 0550-export.js |
| histValueFits | 35167 | 21 | — | 0550-export.js |
| histToolFromFile | 35192 | 15 | — | 0550-export.js |
| histKeyExpr | 35208 | 1 | — | 0550-export.js |
| histFromComma | 35210 | 7 | — | 0550-export.js |
| histFromFile | 35221 | 6 | — | 0550-export.js |
| histExprFromFile | 35230 | 4 | — | 0550-export.js |
| histMinute | 35236 | 1 | — | 0550-export.js |
| histFileSame | 35249 | 23 | — | 0550-export.js |
| histAnswerKey | 35275 | 6 | — | 0550-export.js |
| histSameLine | 35284 | 2 | — | 0550-export.js |
| renumberRead | 35290 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35305 | 6 | — | 0550-export.js |
| parseHistoryFile | 35312 | 91 | — | 0550-export.js |
| histCsvKey | 35428 | 1 | — | 0550-export.js |
| readHistoryFile | 35437 | 85 | histPinned | 0550-export.js |
| historyFileText | 35526 | 1 | — | 0550-export.js |
| exportHistory | 35529 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35560 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35565 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35573 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35583 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35589 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35598 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35616 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35646 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35669 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35676 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35711 | 7 | — | 0570-back-pause.js |
| resetKeys | 35722 | 5 | — | 0570-back-pause.js |
| resetSheet | 35727 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35752 | 12 | — | 0570-back-pause.js |
| undoReady | 35766 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35770 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35772 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35775 | 7 | — | 0570-back-pause.js |
| resetAll | 35782 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35812 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35821 | 23 | — | 0570-back-pause.js |
| defsOf | 35844 | 1 | — | 0570-back-pause.js |
| namesGone | 35846 | 10 | — | 0570-back-pause.js |
| putBackLater | 35859 | 7 | — | 0570-back-pause.js |
| lostSheet | 35868 | 10 | — | 0570-back-pause.js |
| resetUndo | 35878 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35939 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35948 | 4 | — | 0570-back-pause.js |
| plainObj | 35952 | 1 | — | 0570-back-pause.js |
| keptInner | 35954 | 1 | — | 0570-back-pause.js |
| nameOk | 35956 | 1 | — | 0570-back-pause.js |
| textOk | 35957 | 1 | — | 0570-back-pause.js |
| defVarOk | 35958 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35959 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35962 | 2 | — | 0570-back-pause.js |
| backupValue | 35965 | 57 | — | 0570-back-pause.js |
| backupCheck | 36025 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36074 | 4 | — | 0570-back-pause.js |
| utf8Size | 36099 | 10 | — | 0570-back-pause.js |
| megabytes | 36109 | 1 | — | 0570-back-pause.js |
| groupedInt | 36110 | 1 | — | 0570-back-pause.js |
| backupOver | 36112 | 35 | — | 0570-back-pause.js |
| backupData | 36148 | 24 | — | 0570-back-pause.js |
| backupExport | 36172 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36209 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36223 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36241 | 13 | — | 0570-back-pause.js |
| backupArrived | 36255 | 7 | — | 0570-back-pause.js |
| backupSheet | 36263 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36293 | 1 | — | 0570-back-pause.js |
| defineEach | 36295 | 12 | — | 0570-back-pause.js |
| backupApply | 36307 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36358 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36359 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36392 | 3 | — | 0580-boot.js |
| activeSkin | 36395 | 1 | — | 0580-boot.js |
| skinFace | 36397 | 6 | — | 0580-boot.js |
| openSettingAt | 36404 | 8 | — | 0580-boot.js |
| openThemes | 36413 | 5 | — | 0580-boot.js |
| closeSkinTip | 36423 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36424 | 21 | skinTip | 0580-boot.js |
| tellBars | 36448 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36458 | 7 | — | 0580-boot.js |
| addKeyHint | 36466 | 4 | — | 0580-boot.js |
| syncKeyHints | 36470 | 6 | — | 0580-boot.js |
| fitKeyHints | 36478 | 13 | — | 0580-boot.js |
| applyTheme | 36492 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36523 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36547 | 20 | — | 0580-boot.js |
| chooseLanguage | 36570 | 5 | — | 0580-boot.js |
| langAutoLabel | 36576 | 5 | — | 0580-boot.js |
| langAutoNote | 36581 | 1 | — | 0580-boot.js |
| setLanguage | 36582 | 25 | — | 0580-boot.js |
| boot | 36631 | 28 | — | 0580-boot.js |
| startupMark | 36664 | 8 | — | 0580-boot.js |
| startEngine | 36672 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
