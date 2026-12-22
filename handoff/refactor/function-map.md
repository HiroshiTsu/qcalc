# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,565、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22756 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30563 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29592 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24141 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22500 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5167 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27450 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25569 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34060 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16312 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13426 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24786 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21586 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32309 | 193 | tools | 0480-tools-1.js |
| openWhole | 8891 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18905 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20579 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31301 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19670 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16535 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21378 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29192 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11210 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25878 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32067 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17100 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16057 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15811 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14106 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21052 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11372 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27684 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10643 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26051 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8027 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26179 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29465 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12283 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36193 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5144 | 3 | 2 | commit, commitWork |
| stopping | 5144 | 3 | 2 | commit, commitWork |
| skinTip | 36258 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5144 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11743 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12283 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34880 | 1 | 2 | clearHistImport, importHistory |
| S | 728 | 79 | 1 | openSettings |
| NF | 799 | 45 | 1 | applyNumFmt |
| commaMode | 799 | 35 | 1 | applyNumFmt |
| engineReady | 3151 | 11 | 1 | startEngine |
| ansNos | 1492 | 8 | 1 | setAnsNos |
| PRO | 1042 | 6 | 1 | proChanged |
| keysFolded | 2142 | 6 | 1 | foldKeys |
| dualKeys | 2098 | 5 | 1 | applyDualKeys |
| histTouching | 1624 | 4 | 1 | histTouchEnd |
| rpnKeys | 2051 | 4 | 1 | buildKeypad |
| digitsSeen | 26894 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34393 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1609 | 2 | 1 | showPreview |
| progEl | 2270 | 2 | 1 | progBand |
| previewTimer | 3151 | 2 | 1 | exprChanged |
| busyTimer | 5144 | 2 | 1 | commitWork |
| flashTimer | 5438 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 679 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 524 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 657 | 1 | — | 0040-settings.js |
| clampText | 658 | 1 | — | 0040-settings.js |
| textFactor | 659 | 1 | — | 0040-settings.js |
| textScale | 660 | 1 | — | 0040-settings.js |
| histScale | 661 | 1 | — | 0040-settings.js |
| wrapMode | 669 | 1 | — | 0040-settings.js |
| wrapChars | 670 | 1 | — | 0040-settings.js |
| applyWrap | 671 | 5 | — | 0040-settings.js |
| applyTextSize | 680 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 696 | 5 | refitT | 0040-settings.js |
| setTextFactor | 703 | 8 | — | 0040-settings.js |
| saveSettings | 761 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 781 | 4 | — | 0050-number-format.js |
| localeFormat | 788 | 11 | — | 0050-number-format.js |
| groupLike | 806 | 14 | — | 0050-number-format.js |
| applyNumFmt | 821 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 851 | 13 | — | 0050-number-format.js |
| isDigit | 864 | 1 | — | 0050-number-format.js |
| ungroupDots | 870 | 4 | — | 0050-number-format.js |
| toInternal | 874 | 10 | — | 0050-number-format.js |
| toDisplay | 885 | 8 | — | 0050-number-format.js |
| mathSource | 909 | 13 | — | 0050-number-format.js |
| commaMath | 923 | 17 | — | 0050-number-format.js |
| decSign | 941 | 1 | — | 0050-number-format.js |
| digitSpaces | 953 | 22 | — | 0050-number-format.js |
| groupedRun | 978 | 11 | — | 0050-number-format.js |
| inverseProblem | 992 | 5 | — | 0050-number-format.js |
| formatProblem | 998 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1043 | 8 | — | 0060-pro.js |
| proOffered | 1051 | 1 | — | 0060-pro.js |
| hasPro | 1052 | 1 | — | 0060-pro.js |
| proGate | 1123 | 6 | — | 0060-pro.js |
| maxPrecision | 1129 | 1 | — | 0060-pro.js |
| try3dLeft | 1139 | 4 | — | 0060-pro.js |
| can3d | 1143 | 1 | — | 0060-pro.js |
| may3d | 1145 | 1 | — | 0060-pro.js |
| open3dOk | 1147 | 6 | — | 0060-pro.js |
| startTry3d | 1153 | 6 | — | 0060-pro.js |
| endTry3d | 1160 | 7 | — | 0060-pro.js |
| showTry3d | 1167 | 1 | — | 0060-pro.js |
| trycadLeft | 1172 | 1 | — | 0060-pro.js |
| trycadMark | 1176 | 1 | — | 0060-pro.js |
| trycadWasOn | 1177 | 1 | — | 0060-pro.js |
| cadOk | 1178 | 12 | — | 0060-pro.js |
| endTrycad | 1190 | 6 | — | 0060-pro.js |
| left3d | 1198 | 6 | — | 0060-pro.js |
| reviewApi | 1228 | 4 | — | 0060-pro.js |
| reviewRec | 1232 | 1 | — | 0060-pro.js |
| installTime | 1240 | 6 | — | 0060-pro.js |
| reviewWhy | 1247 | 22 | — | 0060-pro.js |
| reviewMoment | 1270 | 6 | — | 0060-pro.js |
| askReview | 1276 | 6 | — | 0060-pro.js |
| reviewNote | 1282 | 1 | — | 0060-pro.js |
| noteUse | 1288 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1293 | 9 | — | 0060-pro.js |
| reviewDone | 1303 | 7 | — | 0060-pro.js |
| decimalsOnly | 1317 | 1 | — | 0060-pro.js |
| optsFor | 1318 | 4 | — | 0060-pro.js |
| addNotes | 1325 | 4 | — | 0060-pro.js |
| exactBeside | 1332 | 4 | — | 0060-pro.js |
| plainerForms | 1336 | 16 | — | 0060-pro.js |
| engineOpts | 1352 | 7 | — | 0060-pro.js |
| timeLimit | 1382 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1400 | 14 | — | 0070-history.js |
| histLineCheck | 1440 | 16 | — | 0070-history.js |
| validAnsNo | 1456 | 1 | — | 0070-history.js |
| histNoOf | 1474 | 1 | — | 0070-history.js |
| numberLines | 1477 | 6 | histNo | 0070-history.js |
| ansSkip | 1491 | 1 | — | 0070-history.js |
| setAnsNos | 1500 | 4 | ansNos | 0070-history.js |
| ansOf | 1506 | 13 | — | 0070-history.js |
| ansFollowHistory | 1521 | 12 | — | 0070-history.js |
| ansNowIndex | 1534 | 6 | — | 0070-history.js |
| toAsk | 1555 | 1 | — | 0070-history.js |
| askUses | 1556 | 16 | — | 0070-history.js |
| saveHistoryNow | 1573 | 1 | — | 0070-history.js |
| trimHistory | 1576 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1635 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1641 | 1 | — | 0080-elements-1.js |
| histUser | 1642 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1643 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1669 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1684 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1695 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1717 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1723 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1742 | 1 | — | 0080-elements-1.js |
| pinchApply | 1745 | 9 | — | 0080-elements-1.js |
| freezeLong | 1758 | 9 | — | 0080-elements-1.js |
| thawLong | 1767 | 1 | — | 0080-elements-1.js |
| bindPinch | 1768 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1878 | 1 | — | 0080-elements-1.js |
| makeKey | 1917 | 44 | — | 0080-elements-1.js |
| bindPress | 1964 | 26 | — | 0080-elements-1.js |
| openVarPop | 1993 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2007 | 1 | — | 0080-elements-1.js |
| symPage | 2011 | 23 | — | 0080-elements-1.js |
| symFields | 2035 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2052 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2100 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2123 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2124 | 12 | — | 0080-elements-1.js |
| foldKeys | 2143 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2159 | 35 | — | 0080-elements-1.js |
| setPage | 2194 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2207 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2220 | 9 | — | 0080-elements-1.js |
| progOn | 2240 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2241 | 4 | — | 0080-elements-1.js |
| progType | 2246 | 7 | — | 0080-elements-1.js |
| progInt | 2254 | 5 | — | 0080-elements-1.js |
| progParts | 2259 | 11 | — | 0080-elements-1.js |
| progBand | 2271 | 10 | progEl | 0080-elements-1.js |
| progSave | 2281 | 1 | — | 0080-elements-1.js |
| rpnClean | 2297 | 9 | — | 0080-elements-1.js |
| rpnItem | 2307 | 8 | — | 0080-elements-1.js |
| rpnLine | 2316 | 1 | — | 0080-elements-1.js |
| rpnFill | 2318 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2325 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2332 | 1 | — | 0080-elements-1.js |
| rpnSave | 2334 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2335 | 1 | — | 0080-elements-1.js |
| rpnKey | 2339 | 7 | — | 0080-elements-1.js |
| rpnArg | 2349 | 14 | — | 0080-elements-1.js |
| rpnWork | 2366 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2376 | 1 | — | 0080-elements-1.js |
| rpnTake | 2377 | 15 | — | 0080-elements-1.js |
| rpnOp | 2392 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2417 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2428 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2439 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2445 | 7 | — | 0080-elements-1.js |
| rpnShown | 2456 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2469 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2500 | 6 | — | 0080-elements-1.js |
| progRefresh | 2507 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2512 | 37 | — | 0080-elements-1.js |
| offerUndo | 2558 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2563 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2581 | 8 | — | 0080-elements-1.js |
| tgt | 2593 | 1 | — | 0080-elements-1.js |
| targetChanged | 2594 | 1 | — | 0080-elements-1.js |
| boxSelected | 2596 | 1 | — | 0080-elements-1.js |
| insert | 2597 | 32 | — | 0080-elements-1.js |
| naturalKey | 2634 | 17 | — | 0080-elements-1.js |
| naturalMove | 2653 | 11 | — | 0080-elements-1.js |
| mlOn | 2671 | 1 | — | 0080-elements-1.js |
| mlSetup | 2682 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2711 | 1 | — | 0080-elements-1.js |
| mlFromField | 2714 | 12 | — | 0080-elements-1.js |
| mlChanged | 2727 | 12 | — | 0080-elements-1.js |
| mlWords | 2740 | 5 | — | 0080-elements-1.js |
| mlTeX | 2750 | 15 | — | 0080-elements-1.js |
| mlInsert | 2766 | 11 | — | 0080-elements-1.js |
| mlAction | 2778 | 9 | — | 0080-elements-1.js |
| action | 2787 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2877 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2995 | 14 | — | 0080-elements-1.js |
| autosize | 3009 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3031 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3038 | 15 | — | 0080-elements-1.js |
| revealX | 3053 | 15 | — | 0080-elements-1.js |
| focusExpr | 3068 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3086 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3118 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3134 | 7 | — | 0090-elements-2.js |
| normalizeField | 3141 | 7 | — | 0090-elements-2.js |
| noteField | 3158 | 9 | — | 0090-elements-2.js |
| stepField | 3167 | 13 | — | 0090-elements-2.js |
| syncTyping | 3182 | 1 | — | 0090-elements-2.js |
| exprChanged | 3183 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3204 | 1 | — | 0090-elements-2.js |
| updateMathView | 3208 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3238 | 8 | — | 0090-elements-2.js |
| mathMarks | 3249 | 9 | — | 0090-elements-2.js |
| naturalSource | 3261 | 8 | — | 0090-elements-2.js |
| revealAt | 3269 | 10 | — | 0090-elements-2.js |
| revealIn | 3280 | 5 | — | 0090-elements-2.js |
| inputNotes | 3320 | 92 | — | 0090-elements-2.js |
| withNotes | 3413 | 10 | — | 0090-elements-2.js |
| previewFor | 3425 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3452 | 9 | — | 0090-elements-2.js |
| previewRefs | 3464 | 9 | — | 0090-elements-2.js |
| runPreview | 3473 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3509 | 16 | — | 0090-elements-2.js |
| shownText | 3526 | 6 | — | 0090-elements-2.js |
| displayResult | 3532 | 6 | — | 0090-elements-2.js |
| copyResultText | 3540 | 5 | — | 0090-elements-2.js |
| latexOf | 3548 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3582 | 20 | — | 0090-elements-2.js |
| ungroupText | 3604 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3610 | 4 | — | 0090-elements-2.js |
| resultText | 3614 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3625 | 40 | — | 0090-elements-2.js |
| supText | 3678 | 1 | — | 0090-elements-2.js |
| topApprox | 3680 | 13 | — | 0090-elements-2.js |
| resultLines | 3694 | 7 | — | 0090-elements-2.js |
| hasUnits | 3702 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3708 | 7 | — | 0090-elements-2.js |
| numberNodes | 3718 | 41 | — | 0090-elements-2.js |
| plainInto | 3760 | 14 | — | 0090-elements-2.js |
| groupText | 3780 | 14 | — | 0090-elements-2.js |
| mathWords | 3798 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3862 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3893 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3930 | 7 | — | 0090-elements-2.js |
| showResult | 3937 | 20 | — | 0090-elements-2.js |
| showReply | 3957 | 1 | — | 0090-elements-2.js |
| fitLines | 3960 | 27 | — | 0090-elements-2.js |
| isMathWord | 3990 | 1 | — | 0090-elements-2.js |
| mathResult | 3993 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4134 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4135 | 6 | — | 0090-elements-2.js |
| endsOpen | 4142 | 1 | — | 0090-elements-2.js |
| localMessage | 4143 | 13 | — | 0090-elements-2.js |
| sayable | 4164 | 1 | — | 0090-elements-2.js |
| POLE | 4165 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4166 | 1 | — | 0090-elements-2.js |
| typedCall | 4168 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4179 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4192 | 1 | — | 0100-giac-1.js |
| casKind | 4193 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4212 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4224 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4234 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4244 | 10 | — | 0100-giac-1.js |
| casHint | 4255 | 13 | — | 0100-giac-1.js |
| casLoad | 4271 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4275 | 9 | — | 0100-giac-1.js |
| casFailText | 4286 | 1 | — | 0100-giac-1.js |
| casPlain | 4293 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4294 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4299 | 6 | — | 0100-giac-1.js |
| casSame | 4307 | 5 | — | 0100-giac-1.js |
| casNum | 4328 | 6 | — | 0100-giac-1.js |
| casClose | 4336 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4341 | 1 | — | 0100-giac-1.js |
| listOf | 4342 | 1 | — | 0100-giac-1.js |
| casCheck | 4343 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4451 | 5 | — | 0100-giac-1.js |
| casDefinite | 4461 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4513 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4545 | 23 | — | 0100-giac-1.js |
| topSplit | 4569 | 9 | — | 0100-giac-1.js |
| casAngled | 4584 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4590 | 12 | — | 0100-giac-1.js |
| casTry | 4602 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4737 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4756 | 65 | — | 0100-giac-1.js |
| topArgs | 4822 | 10 | — | 0100-giac-1.js |
| engineForm | 4836 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4837 | 75 | — | 0100-giac-1.js |
| exactAgain | 4923 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4934 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4971 | 15 | — | 0100-giac-1.js |
| quantityName | 4986 | 1 | — | 0100-giac-1.js |
| dimText | 4988 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5000 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5005 | 25 | — | 0100-giac-1.js |
| showPreview | 5038 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5050 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5051 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5052 | 36 | — | 0100-giac-1.js |
| inchHint | 5091 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5102 | 1 | — | 0100-giac-1.js |
| symbolNote | 5105 | 20 | — | 0100-giac-1.js |
| inchNote | 5125 | 11 | — | 0100-giac-1.js |
| cutMessage | 5137 | 6 | — | 0100-giac-1.js |
| commit | 5155 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5167 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5432 | 1 | — | 0100-giac-1.js |
| keptStale | 5433 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5435 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5439 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5446 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5490 | 19 | — | 0100-giac-1.js |
| releaseKept | 5511 | 31 | kept | 0100-giac-1.js |
| keptCut | 5548 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5596 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5620 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5630 | 16 | — | 0100-giac-1.js |
| definitionMade | 5646 | 27 | — | 0100-giac-1.js |
| setInput | 5673 | 8 | — | 0100-giac-1.js |
| hasAns | 5687 | 1 | — | 0110-giac-2.js |
| ansResolved | 5688 | 13 | — | 0110-giac-2.js |
| ansAgain | 5706 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5730 | 7 | — | 0110-giac-2.js |
| announce | 5761 | 7 | — | 0110-giac-2.js |
| formBoxes | 5794 | 1 | — | 0110-giac-2.js |
| cfRow | 5796 | 1 | — | 0110-giac-2.js |
| cfCol | 5797 | 1 | — | 0110-giac-2.js |
| cfOp | 5798 | 1 | — | 0110-giac-2.js |
| cfBig | 5799 | 1 | — | 0110-giac-2.js |
| cfT | 5800 | 1 | — | 0110-giac-2.js |
| cfLbl | 5801 | 1 | — | 0110-giac-2.js |
| textWidth | 5901 | 1 | — | 0110-giac-2.js |
| cfTeX | 5903 | 1 | — | 0110-giac-2.js |
| renderTeX | 5904 | 4 | — | 0110-giac-2.js |
| scanBox | 5912 | 11 | — | 0110-giac-2.js |
| boxText | 5924 | 5 | — | 0110-giac-2.js |
| isName | 5929 | 1 | — | 0110-giac-2.js |
| asUnknown | 5932 | 5 | — | 0110-giac-2.js |
| formUnknown | 5940 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5942 | 9 | — | 0110-giac-2.js |
| formVar | 5952 | 5 | — | 0110-giac-2.js |
| formValue | 5957 | 10 | — | 0110-giac-2.js |
| eqNames | 5968 | 4 | — | 0110-giac-2.js |
| countEq | 5972 | 1 | — | 0110-giac-2.js |
| formProblems | 5974 | 36 | — | 0110-giac-2.js |
| formMissing | 6011 | 9 | — | 0110-giac-2.js |
| openForm | 6021 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6144 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6206 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6230 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6280 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6284 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6319 | 7 | — | 0110-giac-2.js |
| showCellPos | 6326 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6331 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6359 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6369 | 1 | — | 0110-giac-2.js |
| buildEquations | 6370 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6404 | 2 | — | 0110-giac-2.js |
| removeEquation | 6406 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6417 | 6 | — | 0110-giac-2.js |
| eqSide | 6424 | 5 | — | 0110-giac-2.js |
| solveExpr | 6429 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6443 | 4 | — | 0110-giac-2.js |
| closeForm | 6447 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6459 | 4 | — | 0110-giac-2.js |
| focusBox | 6466 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6475 | 11 | — | 0110-giac-2.js |
| formEnter | 6489 | 17 | — | 0110-giac-2.js |
| formChanged | 6506 | 67 | — | 0110-giac-2.js |
| revealResult | 6577 | 14 | — | 0110-giac-2.js |
| formInsert | 6592 | 17 | — | 0110-giac-2.js |
| formCalculate | 6609 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6642 | 8 | — | 0110-giac-2.js |
| formRestore | 6650 | 8 | — | 0110-giac-2.js |
| formRemember | 6659 | 19 | — | 0110-giac-2.js |
| keepDraft | 6681 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6686 | 5 | — | 0110-giac-2.js |
| formStep | 6692 | 14 | — | 0110-giac-2.js |
| formClear | 6706 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6717 | 23 | — | 0110-giac-2.js |
| matrixCells | 6741 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6751 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6764 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6781 | 11 | — | 0110-giac-2.js |
| pasteValue | 6794 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6802 | 10 | — | 0110-giac-2.js |
| pastedValues | 6813 | 12 | — | 0110-giac-2.js |
| pasteText | 6827 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6833 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6900 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6909 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6938 | 27 | — | 0110-giac-2.js |
| parseBlock | 6965 | 17 | — | 0110-giac-2.js |
| formPaste | 6982 | 42 | — | 0110-giac-2.js |
| splitTop | 7026 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7037 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7080 | 8 | — | 0110-giac-2.js |
| hasX | 7094 | 1 | — | 0110-giac-2.js |
| hasVar | 7095 | 1 | — | 0110-giac-2.js |
| r6 | 7096 | 1 | — | 0110-giac-2.js |
| eqVars | 7097 | 4 | — | 0110-giac-2.js |
| formGraphable | 7101 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7121 | 11 | — | 0110-giac-2.js |
| around | 7132 | 1 | — | 0110-giac-2.js |
| pairText | 7133 | 1 | — | 0110-giac-2.js |
| formGraph | 7134 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7218 | 11 | — | 0120-giac-3.js |
| plotSystem | 7230 | 15 | — | 0120-giac-3.js |
| matrixRows | 7256 | 15 | — | 0120-giac-3.js |
| graphRoute | 7271 | 32 | — | 0120-giac-3.js |
| graphOf | 7303 | 23 | — | 0120-giac-3.js |
| graphLabel | 7327 | 2 | — | 0120-giac-3.js |
| plottable | 7334 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7343 | 1 | — | 0120-giac-3.js |
| beforeClose | 7345 | 4 | — | 0120-giac-3.js |
| selectBox | 7351 | 17 | — | 0120-giac-3.js |
| firstPart | 7370 | 5 | — | 0120-giac-3.js |
| referenceParts | 7388 | 1 | — | 0120-giac-3.js |
| referenceText | 7389 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7390 | 1 | — | 0120-giac-3.js |
| lineRefs | 7392 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7393 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7415 | 16 | — | 0120-giac-3.js |
| rowValue | 7461 | 7 | — | 0120-giac-3.js |
| insertText | 7471 | 7 | — | 0120-giac-3.js |
| wrapValue | 7478 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7492 | 7 | — | 0120-giac-3.js |
| roundHowText | 7500 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7506 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7531 | 4 | — | 0120-giac-3.js |
| halfUlp | 7536 | 5 | — | 0120-giac-3.js |
| keptValue | 7548 | 7 | — | 0120-giac-3.js |
| applyUnc | 7557 | 10 | — | 0120-giac-3.js |
| settlePM | 7571 | 1 | — | 0120-giac-3.js |
| settleUnc | 7576 | 21 | — | 0120-giac-3.js |
| pmRight | 7615 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7616 | 1 | — | 0120-giac-3.js |
| lossKind | 7617 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7632 | 1 | — | 0120-giac-3.js |
| lossFound | 7635 | 17 | — | 0120-giac-3.js |
| settleLoss | 7654 | 31 | — | 0120-giac-3.js |
| lossPreview | 7687 | 6 | — | 0120-giac-3.js |
| decParts | 7695 | 6 | — | 0120-giac-3.js |
| sigDigits | 7702 | 1 | — | 0120-giac-3.js |
| roundSig | 7704 | 12 | — | 0120-giac-3.js |
| decAgree | 7717 | 7 | — | 0120-giac-3.js |
| curPrecision | 7725 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7729 | 1 | — | 0120-giac-3.js |
| ansBack | 7745 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7763 | 1 | — | 0120-giac-3.js |
| bigGet | 7769 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7772 | 1 | — | 0120-giac-3.js |
| bigTried | 7773 | 1 | — | 0120-giac-3.js |
| hpGet | 7774 | 1 | — | 0120-giac-3.js |
| selUnc | 7778 | 5 | — | 0120-giac-3.js |
| lineUsable | 7784 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7786 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7790 | 5 | — | 0120-giac-3.js |
| refApprox | 7796 | 12 | — | 0120-giac-3.js |
| refineRefs | 7812 | 31 | — | 0120-giac-3.js |
| askExact | 7849 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7856 | 8 | — | 0120-giac-3.js |
| knowSure | 7866 | 17 | — | 0120-giac-3.js |
| sureRefs | 7884 | 1 | — | 0120-giac-3.js |
| lineAgain | 7890 | 1 | — | 0120-giac-3.js |
| bigExact | 7891 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7933 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7945 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7951 | 4 | — | 0120-giac-3.js |
| insertResult | 7956 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7994 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8003 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8005 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8011 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8012 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8020 | 1 | — | 0120-giac-3.js |
| renderHistory | 8028 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8067 | 4 | — | 0120-giac-3.js |
| drawOlder | 8071 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8086 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8090 | 12 | — | 0120-giac-3.js |
| historyItem | 8103 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8166 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8192 | 16 | — | 0120-giac-3.js |
| oneItems | 8214 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8215 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8216 | 11 | — | 0120-giac-3.js |
| oneLines | 8227 | 14 | — | 0120-giac-3.js |
| edgeFade | 8243 | 6 | — | 0120-giac-3.js |
| fadeSel | 8253 | 1 | — | 0120-giac-3.js |
| fadesIn | 8254 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8267 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8276 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8302 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8353 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8354 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8362 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8396 | 92 | — | 0120-giac-3.js |
| functionOfX | 8491 | 8 | — | 0120-giac-3.js |
| outerParens | 8500 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8519 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8578 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8588 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8598 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8611 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8615 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8627 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8640 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8643 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8663 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8669 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8670 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8677 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8706 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8707 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8711 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8731 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8844 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8891 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9080 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9145 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9177 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9198 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10310 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10322 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10345 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10348 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10352 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10369 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10373 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10374 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10386 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10397 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10459 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10498 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10627 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10669 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10676 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10677 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10690 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10691 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10692 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10698 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10724 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10732 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10798 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10840 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10849 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10858 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10867 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10877 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10891 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10907 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10912 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10924 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10925 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10927 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10929 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10932 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10939 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10951 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10952 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10954 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10963 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10966 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10977 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10978 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10995 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11011 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11026 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11040 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11041 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11043 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11090 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11108 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11116 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11137 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11138 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11149 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11162 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11196 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11210 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11364 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11373 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11391 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11400 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11421 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11427 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11448 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11454 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11464 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11479 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11511 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11516 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11555 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11584 | 17 | — | 0150-a-line-of-the.js |
| panel | 11603 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11648 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11715 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11723 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11744 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11749 | 14 | — | 0160-examples.js |
| runStarter | 11763 | 6 | nextOpts | 0160-examples.js |
| useExample | 11913 | 5 | — | 0160-examples.js |
| openExamples | 11918 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11952 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11987 | 7 | — | 0170-catalogs.js |
| catName | 12031 | 1 | — | 0170-catalogs.js |
| openCatalog | 12150 | 73 | — | 0170-catalogs.js |
| catalogRow | 12223 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12256 | 11 | — | 0170-catalogs.js |
| useItem | 12267 | 5 | — | 0170-catalogs.js |
| unitText | 12309 | 5 | — | 0170-catalogs.js |
| loadSugData | 12314 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12321 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12349 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12365 | 15 | — | 0170-catalogs.js |
| unitsIn | 12382 | 14 | — | 0170-catalogs.js |
| unitNote | 12396 | 1 | — | 0170-catalogs.js |
| conversionChips | 12398 | 13 | — | 0170-catalogs.js |
| nameChips | 12413 | 40 | — | 0170-catalogs.js |
| unitCategory | 12454 | 4 | — | 0170-catalogs.js |
| showSuggest | 12458 | 11 | — | 0170-catalogs.js |
| applySuggest | 12470 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12491 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12533 | 62 | — | 0170-catalogs.js |
| argContext | 12600 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12618 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12654 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12682 | 1 | — | 0180-plot.js |
| topParts | 12684 | 12 | — | 0180-plot.js |
| topEquals | 12697 | 9 | — | 0180-plot.js |
| lineItems | 12709 | 28 | — | 0180-plot.js |
| equal2dKey | 12741 | 1 | — | 0180-plot.js |
| equal2dFor | 12742 | 9 | — | 0180-plot.js |
| plotItems | 12751 | 7 | — | 0180-plot.js |
| itemDefines | 12761 | 1 | — | 0180-plot.js |
| boxKind | 12775 | 1 | — | 0180-plot.js |
| tRange | 12777 | 1 | — | 0180-plot.js |
| sampleCurve | 12779 | 27 | — | 0180-plot.js |
| marchCells | 12808 | 48 | — | 0180-plot.js |
| gridAxis | 12856 | 1 | — | 0180-plot.js |
| computeImplicit | 12858 | 50 | — | 0180-plot.js |
| implicitWindow | 12909 | 8 | — | 0180-plot.js |
| shownExpr | 12920 | 1 | — | 0180-plot.js |
| setItems | 12921 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12962 | 1 | — | 0190-sliders.js |
| sliderLetters | 12964 | 13 | — | 0190-sliders.js |
| withSliders | 12978 | 4 | — | 0190-sliders.js |
| sliderOf | 12985 | 9 | — | 0190-sliders.js |
| sliderSet | 12994 | 5 | — | 0190-sliders.js |
| sliderValues | 12999 | 5 | — | 0190-sliders.js |
| sliderShown | 13004 | 1 | — | 0190-sliders.js |
| sliderBox | 13007 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13133 | 22 | — | 0190-sliders.js |
| sliderGif | 13157 | 39 | — | 0190-sliders.js |
| frameWithBand | 13197 | 12 | — | 0190-sliders.js |
| closedCurve | 13211 | 6 | — | 0190-sliders.js |
| selfCrossings | 13223 | 35 | — | 0190-sliders.js |
| crossesItself | 13258 | 38 | — | 0190-sliders.js |
| overlapShare | 13299 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13335 | 1 | — | 0190-sliders.js |
| curveValue | 13336 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13352 | 23 | — | 0190-sliders.js |
| computeCurves | 13375 | 12 | — | 0190-sliders.js |
| curvesBox | 13388 | 8 | — | 0190-sliders.js |
| drawCurves | 13396 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13416 | 10 | — | 0190-sliders.js |
| openPlot | 13426 | 200 | — | 0190-sliders.js |
| openPlotWith | 13634 | 30 | — | 0190-sliders.js |
| askEngine | 13670 | 4 | — | 0190-sliders.js |
| numValue | 13678 | 4 | — | 0190-sliders.js |
| exactText | 13683 | 4 | — | 0190-sliders.js |
| applyPending | 13688 | 45 | — | 0190-sliders.js |
| compute | 13733 | 92 | — | 0190-sliders.js |
| autoView | 13825 | 50 | — | 0190-sliders.js |
| ctlRoom | 13876 | 4 | — | 0190-sliders.js |
| withoutRoom | 13881 | 5 | — | 0190-sliders.js |
| gifRoom | 13887 | 5 | — | 0190-sliders.js |
| niceStep | 13892 | 6 | — | 0190-sliders.js |
| engineNum | 13899 | 3 | — | 0190-sliders.js |
| fmt | 13903 | 7 | — | 0190-sliders.js |
| gridValues | 13912 | 8 | — | 0190-sliders.js |
| viewOk | 13921 | 4 | — | 0190-sliders.js |
| draw | 13925 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14036 | 27 | — | 0190-sliders.js |
| shortValue | 14065 | 10 | — | 0190-sliders.js |
| zoom | 14075 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14106 | 134 | — | 0190-sliders.js |
| showPoint | 14240 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14266 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14315 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14316 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14321 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14337 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14341 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14342 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14357 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14386 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14396 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14417 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14469 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14473 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14474 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14476 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14485 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14496 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14507 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14518 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14543 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14558 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14579 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14586 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14593 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14612 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14630 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14632 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14645 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14672 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14674 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14679 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14692 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14702 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14721 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14744 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14750 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14758 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14777 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14808 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14820 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14833 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14835 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14840 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14846 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14847 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14849 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14850 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14857 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14875 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14902 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14970 | 56 | — | 0230-area.js |
| syncAreaBox | 15027 | 8 | — | 0230-area.js |
| setAreaOpen | 15037 | 11 | — | 0230-area.js |
| revToggled | 15050 | 11 | — | 0230-area.js |
| revFailed | 15069 | 6 | — | 0230-area.js |
| revLit | 15075 | 1 | — | 0230-area.js |
| revTo3d | 15076 | 25 | — | 0230-area.js |
| revHint | 15103 | 13 | — | 0230-area.js |
| revReady | 15118 | 7 | — | 0230-area.js |
| buildShapes | 15129 | 27 | — | 0230-area.js |
| buildShapes2d | 15156 | 1 | — | 0230-area.js |
| drawShape2d | 15159 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15170 | 19 | — | 0230-area.js |
| areaG | 15189 | 1 | — | 0230-area.js |
| areaTyped | 15193 | 1 | — | 0230-area.js |
| areaPairChanged | 15194 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15261 | 16 | — | 0230-area.js |
| findCrossings | 15281 | 34 | — | 0230-area.js |
| crossingsOver | 15318 | 12 | — | 0230-area.js |
| niceNumber | 15332 | 14 | — | 0230-area.js |
| short | 15346 | 1 | — | 0230-area.js |
| numberPart | 15348 | 4 | — | 0230-area.js |
| splitRoots | 15353 | 8 | — | 0230-area.js |
| computeArea | 15364 | 10 | — | 0230-area.js |
| areaKey | 15375 | 4 | — | 0230-area.js |
| showAreaMode | 15379 | 7 | — | 0230-area.js |
| setAreaMode | 15386 | 11 | — | 0230-area.js |
| revealArea | 15398 | 9 | — | 0230-area.js |
| computeAreaOnly | 15408 | 75 | — | 0230-area.js |
| seriesY | 15485 | 11 | — | 0230-area.js |
| drawArea | 15496 | 88 | — | 0230-area.js |
| fmtK | 15585 | 5 | — | 0230-area.js |
| revState | 15591 | 4 | — | 0230-area.js |
| revUndoable | 15595 | 12 | — | 0230-area.js |
| revRestore | 15607 | 7 | — | 0230-area.js |
| revOpen | 15615 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15634 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15635 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15637 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15642 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15654 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15657 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15671 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15705 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15712 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15720 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15740 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15750 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15754 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15809 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15811 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15949 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15976 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16057 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16201 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16233 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16246 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16262 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16263 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16265 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16277 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16290 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16297 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16301 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16312 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16518 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16535 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16701 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16719 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16722 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16746 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16766 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16773 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16798 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16811 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16877 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16991 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17026 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17039 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17069 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17091 | 1 | — | 0260-volume.js |
| shapeTo3d | 17093 | 7 | — | 0260-volume.js |
| buildVolume3d | 17100 | 143 | — | 0260-volume.js |
| volumeAuto | 17245 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17257 | 6 | — | 0260-volume.js |
| drawSphere | 17265 | 25 | — | 0260-volume.js |
| clearVolume | 17291 | 8 | — | 0260-volume.js |
| setVolumeShade | 17301 | 15 | — | 0260-volume.js |
| solidNow | 17324 | 7 | — | 0260-volume.js |
| showSolidValues | 17331 | 17 | — | 0260-volume.js |
| solidRefresh | 17349 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17354 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17361 | 30 | — | 0260-volume.js |
| volumeSetup | 17392 | 10 | — | 0260-volume.js |
| realRegion | 17412 | 10 | — | 0260-volume.js |
| findRealRegion | 17422 | 58 | — | 0260-volume.js |
| signChanges | 17481 | 9 | — | 0260-volume.js |
| polar | 17490 | 1 | — | 0260-volume.js |
| regionExpr | 17493 | 6 | — | 0260-volume.js |
| regionNumeric | 17501 | 10 | — | 0260-volume.js |
| regionDigits | 17512 | 1 | — | 0260-volume.js |
| regionExact | 17518 | 1 | — | 0260-volume.js |
| regionIntegral | 17521 | 9 | — | 0260-volume.js |
| aboutValue | 17531 | 1 | — | 0260-volume.js |
| computeVolume | 17534 | 32 | — | 0260-volume.js |
| encOffer | 17569 | 9 | — | 0260-volume.js |
| computeSurface | 17580 | 64 | — | 0260-volume.js |
| encD | 17667 | 1 | — | 0260-volume.js |
| encGrid | 17669 | 5 | — | 0260-volume.js |
| encParts | 17675 | 22 | — | 0260-volume.js |
| encEdge | 17699 | 14 | — | 0260-volume.js |
| nearSimples | 17714 | 12 | — | 0260-volume.js |
| nearSimple | 17726 | 1 | — | 0260-volume.js |
| shiftSq | 17728 | 1 | — | 0260-volume.js |
| encValues | 17730 | 1 | — | 0260-volume.js |
| encRound | 17732 | 39 | — | 0260-volume.js |
| encRect | 17773 | 33 | — | 0260-volume.js |
| encSum | 17808 | 28 | — | 0260-volume.js |
| encNumeric | 17838 | 6 | — | 0260-volume.js |
| encText | 17845 | 12 | — | 0260-volume.js |
| encExpr | 17859 | 13 | — | 0260-volume.js |
| encIntegral | 17874 | 20 | — | 0260-volume.js |
| encRegion | 17897 | 34 | — | 0260-volume.js |
| computeEnclosed | 17932 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18022 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18023 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18036 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18048 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18069 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18071 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18170 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18242 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18259 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18259 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18261 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18268 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18283 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18291 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18297 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18331 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18341 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18353 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18437 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18443 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18452 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18525 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18527 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18536 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18561 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18592 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18658 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18678 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18691 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18702 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18703 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18709 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18759 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18760 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18766 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18790 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18799 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18830 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18837 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18840 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18847 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18865 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18869 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18892 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18899 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18904 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18905 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19088 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19101 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19151 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19159 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19175 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19209 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19227 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19228 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19235 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19241 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19253 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19258 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19273 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19292 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19313 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19363 | 10 | — | 0290-3d-plot-1.js |
| labText | 19374 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19377 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19378 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19389 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19404 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19409 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19428 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19443 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19472 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19474 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19476 | 1 | — | 0290-3d-plot-1.js |
| digits | 19478 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19488 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19492 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19499 | 29 | — | 0290-3d-plot-1.js |
| digText | 19529 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19538 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19540 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19542 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19546 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19558 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19638 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19647 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19663 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19670 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19839 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19866 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19895 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19916 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19928 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19941 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19954 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20014 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20017 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20046 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20124 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20155 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20197 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20243 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20250 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20256 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20265 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20270 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20276 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20277 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20278 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20282 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20283 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20284 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20292 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20344 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20368 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20425 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20455 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20486 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20510 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20517 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20572 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20579 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20790 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20809 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20852 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20855 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20856 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20858 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20862 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20868 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20983 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21032 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21052 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21187 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21200 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21257 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21378 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21543 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21586 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21786 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21807 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21809 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21820 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21839 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21870 | 1 | — | 0310-3d-plot-3.js |
| pp | 21872 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21875 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21882 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21892 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21899 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21937 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21977 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21985 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21992 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22022 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22024 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22031 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22048 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22062 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22137 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22252 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22322 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22351 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22404 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22429 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22488 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22500 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22752 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22756 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23539 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23552 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23573 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23604 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23824 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23827 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23836 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23842 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23843 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23849 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23861 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23874 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23907 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23921 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23941 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23964 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23988 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24009 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24024 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24044 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24069 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24079 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24102 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24115 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24141 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24671 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24677 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24679 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24698 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24756 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24760 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24766 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24774 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24786 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24989 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24992 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24995 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24996 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24997 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25023 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25030 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25042 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25051 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25071 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25094 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25100 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25104 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25123 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25161 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25205 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25239 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25241 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25242 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25248 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25250 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25262 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25275 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25287 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25298 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25317 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25330 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25352 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25359 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25371 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25376 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25421 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25449 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25464 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25501 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25569 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25782 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25807 | 14 | — | 0380-user-definitions.js |
| noteNames | 25822 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25838 | 26 | — | 0380-user-definitions.js |
| renameDef | 25868 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25877 | 1 | — | 0380-user-definitions.js |
| openDefs | 25878 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26025 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26033 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26052 | 9 | — | 0390-exchange-rates.js |
| openRates | 26061 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26095 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26105 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26106 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26115 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26126 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26136 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26180 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26201 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26213 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26226 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26239 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26240 | 28 | — | 0400-history-search-selection.js |
| selKey | 26273 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26274 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26298 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26323 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26331 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26359 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26367 | 12 | — | 0400-history-search-selection.js |
| selMore | 26379 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26452 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26457 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26469 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26470 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26486 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26495 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26520 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26545 | 12 | — | 0410-memory-keys.js |
| showMemory | 26557 | 6 | — | 0410-memory-keys.js |
| memOp | 26569 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26586 | 3 | — | 0410-memory-keys.js |
| memAdd | 26589 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26639 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26656 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26666 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26672 | 5 | — | 0420-what-is-new.js |
| closeNews | 26679 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26680 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26725 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26748 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26749 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26752 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26763 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26765 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26794 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26804 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26809 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26818 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26868 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26870 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26886 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26895 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26904 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26922 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26944 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26962 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26971 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26988 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26991 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26997 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27006 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27016 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27027 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27051 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27072 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27073 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27087 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27093 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27099 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27114 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27218 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27225 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27253 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27259 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27268 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27275 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27284 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27289 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27294 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27295 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27296 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27305 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27310 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27321 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27328 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27352 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27355 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27372 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27403 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27410 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27413 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27416 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27420 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27431 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27450 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27669 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27687 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27689 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27697 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27700 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27709 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27716 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27723 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27751 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27752 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27756 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27768 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27782 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27844 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27877 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27966 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27979 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28012 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28075 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28077 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28113 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28134 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28141 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28144 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28146 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28159 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28173 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28234 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28244 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28254 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28357 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28432 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28482 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28555 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28595 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28600 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28606 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28664 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28671 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28673 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28693 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28694 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28697 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28700 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28701 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28747 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28762 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28766 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28772 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28778 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28824 | 1 | — | 0450-conversion.js |
| fuelFrom | 28825 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28828 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28847 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28849 | 5 | — | 0460-statistics-1.js |
| statNum | 28855 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28870 | 5 | — | 0460-statistics-1.js |
| statVal | 28879 | 4 | — | 0460-statistics-1.js |
| statPlain | 28891 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28902 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28914 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28926 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28939 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28946 | 4 | — | 0460-statistics-1.js |
| statMedian | 28956 | 1 | — | 0460-statistics-1.js |
| statSum | 28960 | 5 | — | 0460-statistics-1.js |
| statOne | 28966 | 17 | — | 0460-statistics-1.js |
| allSame | 28986 | 1 | — | 0460-statistics-1.js |
| statLine | 28989 | 17 | — | 0460-statistics-1.js |
| statR2 | 29008 | 10 | — | 0460-statistics-1.js |
| statModels | 29019 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29138 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29148 | 14 | — | 0460-statistics-1.js |
| slipKey | 29190 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29192 | 155 | — | 0460-statistics-1.js |
| importDecode | 29362 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29379 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29400 | 7 | — | 0460-statistics-1.js |
| importParse | 29408 | 33 | — | 0460-statistics-1.js |
| importFailText | 29441 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29452 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29467 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29542 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29566 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29572 | 2 | — | 0460-statistics-1.js |
| noteWord | 29576 | 1 | — | 0460-statistics-1.js |
| noteUses | 29578 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29592 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30268 | 9 | — | 0460-statistics-1.js |
| DISTS | 30278 | 7 | — | 0460-statistics-1.js |
| distCheck | 30287 | 7 | — | 0460-statistics-1.js |
| distPdf | 30295 | 14 | — | 0460-statistics-1.js |
| distMoments | 30330 | 7 | — | 0470-statistics-2.js |
| distRange | 30337 | 8 | — | 0470-statistics-2.js |
| distExpr | 30351 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30368 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30411 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30439 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30455 | 8 | — | 0470-statistics-2.js |
| tickNum | 30463 | 1 | — | 0470-statistics-2.js |
| binStep | 30467 | 10 | — | 0470-statistics-2.js |
| statPoly | 30478 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30499 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30501 | 1 | — | 0470-statistics-2.js |
| statsNow | 30507 | 1 | — | 0470-statistics-2.js |
| statsWith | 30514 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30526 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30549 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30563 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31301 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31678 | 1 | — | 0480-tools-1.js |
| toolMatches | 31679 | 6 | — | 0480-tools-1.js |
| toolTexts | 31690 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31703 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31712 | 4 | — | 0480-tools-1.js |
| toolMoment | 31721 | 1 | — | 0480-tools-1.js |
| toolCopy | 31722 | 1 | — | 0480-tools-1.js |
| toolKeep | 31723 | 1 | — | 0480-tools-1.js |
| toolMemo | 31725 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31726 | 1 | — | 0480-tools-1.js |
| itApi | 31727 | 8 | — | 0480-tools-1.js |
| loadCAD | 31736 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31742 | 4 | — | 0480-tools-1.js |
| cadApi | 31746 | 12 | — | 0480-tools-1.js |
| openCAD | 31758 | 4 | — | 0480-tools-1.js |
| pickCad | 31764 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31789 | 8 | — | 0480-tools-1.js |
| cadArrived | 31797 | 26 | — | 0480-tools-1.js |
| loadAR | 31824 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31827 | 4 | — | 0480-tools-1.js |
| arApi | 31833 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31840 | 3 | — | 0480-tools-1.js |
| loadTech | 31846 | 4 | — | 0480-tools-1.js |
| jsonOf | 31850 | 1 | — | 0480-tools-1.js |
| techApi | 31851 | 23 | — | 0480-tools-1.js |
| openTech | 31874 | 3 | — | 0480-tools-1.js |
| addToolLine | 31879 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31893 | 1 | — | 0480-tools-1.js |
| itKindOf | 31898 | 15 | — | 0480-tools-1.js |
| itWork | 31913 | 4 | — | 0480-tools-1.js |
| itPreview | 31918 | 8 | — | 0480-tools-1.js |
| itCommit | 31927 | 8 | — | 0480-tools-1.js |
| updateItBand | 31938 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31954 | 3 | — | 0480-tools-1.js |
| useTool | 31957 | 11 | — | 0480-tools-1.js |
| toolRow | 31968 | 5 | — | 0480-tools-1.js |
| openTools | 31973 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32039 | 2 | — | 0480-tools-1.js |
| PV | 32042 | 23 | — | 0480-tools-1.js |
| PHYS | 32067 | 144 | — | 0480-tools-1.js |
| sigDigits | 32212 | 8 | — | 0480-tools-1.js |
| sigRound | 32222 | 13 | — | 0480-tools-1.js |
| unitShow | 32236 | 1 | — | 0480-tools-1.js |
| supNum | 32237 | 1 | — | 0480-tools-1.js |
| unitDim | 32240 | 8 | — | 0480-tools-1.js |
| physValue | 32250 | 11 | — | 0480-tools-1.js |
| physParse | 32262 | 6 | — | 0480-tools-1.js |
| physSolve | 32269 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32309 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32510 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32511 | 1 | — | 0480-tools-1.js |
| prRng | 32514 | 5 | — | 0480-tools-1.js |
| prGcd | 32519 | 1 | — | 0480-tools-1.js |
| prQ | 32520 | 1 | — | 0480-tools-1.js |
| prQtext | 32521 | 1 | — | 0480-tools-1.js |
| prPoly | 32524 | 9 | — | 0480-tools-1.js |
| prMake | 32534 | 75 | — | 0480-tools-1.js |
| prSteps | 32610 | 1 | — | 0480-tools-1.js |
| prAsk | 32611 | 6 | — | 0480-tools-1.js |
| prAnswer | 32618 | 8 | — | 0480-tools-1.js |
| prParts | 32627 | 7 | — | 0480-tools-1.js |
| prJudge | 32635 | 23 | — | 0480-tools-1.js |
| prHint | 32659 | 11 | — | 0480-tools-1.js |
| prRedo | 32670 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32671 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32672 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32676 | 2 | — | 0480-tools-1.js |
| prIsIT | 32678 | 1 | — | 0480-tools-1.js |
| prSub | 32679 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32680 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32681 | 76 | — | 0480-tools-1.js |
| prAskIT | 32757 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32783 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32795 | 18 | — | 0480-tools-1.js |
| prHintIT | 32814 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32842 | 32 | — | 0480-tools-1.js |
| itGoName | 32990 | 6 | — | 0490-tools-2.js |
| itGo | 32996 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33001 | 23 | — | 0490-tools-2.js |
| openITIndex | 33024 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33038 | 13 | — | 0490-tools-2.js |
| prPrint | 33051 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33061 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33171 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33255 | 1 | — | 0490-tools-2.js |
| cardOf | 33264 | 1 | — | 0490-tools-2.js |
| levelName | 33265 | 1 | — | 0490-tools-2.js |
| openLearn | 33266 | 30 | — | 0490-tools-2.js |
| cardGraph | 33297 | 34 | — | 0490-tools-2.js |
| cardExample | 33335 | 18 | — | 0490-tools-2.js |
| cardSection | 33353 | 1 | — | 0490-tools-2.js |
| symLearned | 33370 | 1 | — | 0490-tools-2.js |
| symDictInto | 33371 | 26 | — | 0490-tools-2.js |
| symExample | 33401 | 7 | — | 0490-tools-2.js |
| symSlider | 33409 | 25 | — | 0490-tools-2.js |
| openSymCard | 33435 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33462 | 33 | — | 0490-tools-2.js |
| openCard | 33496 | 34 | — | 0490-tools-2.js |
| autoArgs | 33531 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33541 | 27 | — | 0490-tools-2.js |
| keyWhere | 33572 | 8 | — | 0490-tools-2.js |
| howShown | 33580 | 1 | — | 0490-tools-2.js |
| howGo | 33581 | 1 | — | 0490-tools-2.js |
| howRow | 33582 | 9 | — | 0490-tools-2.js |
| cardForLine | 33592 | 24 | — | 0490-tools-2.js |
| cardKeys | 33617 | 1 | — | 0490-tools-2.js |
| cardHow | 33622 | 7 | — | 0490-tools-2.js |
| lsE | 33630 | 1 | — | 0490-tools-2.js |
| lsS | 33631 | 1 | — | 0490-tools-2.js |
| lessonFill | 33642 | 10 | — | 0490-tools-2.js |
| prHow | 33653 | 1 | — | 0490-tools-2.js |
| unitSheet | 33656 | 10 | — | 0490-tools-2.js |
| newestLine | 33669 | 1 | — | 0490-tools-2.js |
| openToolId | 33670 | 1 | — | 0490-tools-2.js |
| open3dTry | 33671 | 7 | — | 0490-tools-2.js |
| needLine | 33678 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33679 | 36 | — | 0490-tools-2.js |
| openAppCard | 33715 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33734 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33739 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33747 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33759 | 8 | — | 0500-lists.js |
| openLists | 33767 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33777 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33843 | 2 | — | 0510-result-actions.js |
| copyActs | 33845 | 1 | — | 0510-result-actions.js |
| valueSheet | 33846 | 6 | — | 0510-result-actions.js |
| resultSheet | 33860 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33873 | 7 | — | 0510-result-actions.js |
| keepResult | 33887 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34060 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34265 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34302 | 10 | — | 0520-settings.js |
| fitBar | 34318 | 8 | — | 0520-settings.js |
| fitEntry | 34336 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34352 | 10 | — | 0520-settings.js |
| precisionSheet | 34363 | 14 | — | 0520-settings.js |
| cycle | 34377 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34403 | 5 | — | 0530-about.js |
| shareApp | 34409 | 6 | — | 0530-about.js |
| sendFeedback | 34417 | 9 | — | 0530-about.js |
| openAbout | 34426 | 51 | — | 0530-about.js |
| loadLicenses | 34478 | 10 | — | 0530-about.js |
| openLicenses | 34488 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34518 | 1 | — | 0540-pro.js |
| proPrompt | 34524 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34561 | 5 | — | 0540-pro.js |
| openTerms | 34569 | 1 | — | 0540-pro.js |
| cautionLine | 34575 | 4 | — | 0540-pro.js |
| joinSentences | 34580 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34585 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34597 | 1 | — | 0540-pro.js |
| PRO_LINE | 34599 | 24 | — | 0540-pro.js |
| PRO_INFO | 34624 | 32 | — | 0540-pro.js |
| proFeatures | 34660 | 7 | — | 0540-pro.js |
| proIco | 34690 | 6 | — | 0540-pro.js |
| freeFeatures | 34697 | 6 | — | 0540-pro.js |
| openPro | 34703 | 7 | — | 0540-pro.js |
| proStrip | 34714 | 18 | — | 0540-pro.js |
| fillPro | 34732 | 78 | — | 0540-pro.js |
| buyPro | 34810 | 4 | — | 0540-pro.js |
| restorePro | 34814 | 5 | — | 0540-pro.js |
| proChanged | 34820 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34836 | 30 | — | 0550-export.js |
| plainNumber | 34871 | 4 | — | 0550-export.js |
| clearHistImport | 34883 | 4 | histImport | 0550-export.js |
| importHistory | 34887 | 6 | histImport | 0550-export.js |
| csvContext | 34908 | 6 | — | 0550-export.js |
| readContext | 34914 | 13 | — | 0550-export.js |
| mapSnapshot | 34927 | 1 | — | 0550-export.js |
| fitFormOk | 34932 | 1 | — | 0550-export.js |
| histArith | 34938 | 28 | — | 0550-export.js |
| histValueOk | 34966 | 1 | — | 0550-export.js |
| histDec | 34974 | 1 | — | 0550-export.js |
| histKindCell | 34982 | 1 | — | 0550-export.js |
| histValueCell | 34989 | 1 | — | 0550-export.js |
| histSolFits | 34992 | 9 | — | 0550-export.js |
| histValueFits | 35004 | 21 | — | 0550-export.js |
| histToolFromFile | 35029 | 15 | — | 0550-export.js |
| histKeyExpr | 35045 | 1 | — | 0550-export.js |
| histFromComma | 35047 | 7 | — | 0550-export.js |
| histFromFile | 35058 | 6 | — | 0550-export.js |
| histExprFromFile | 35067 | 4 | — | 0550-export.js |
| histMinute | 35073 | 1 | — | 0550-export.js |
| histFileSame | 35086 | 23 | — | 0550-export.js |
| histAnswerKey | 35112 | 6 | — | 0550-export.js |
| histSameLine | 35121 | 2 | — | 0550-export.js |
| renumberRead | 35127 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35142 | 6 | — | 0550-export.js |
| parseHistoryFile | 35149 | 91 | — | 0550-export.js |
| histCsvKey | 35265 | 1 | — | 0550-export.js |
| readHistoryFile | 35274 | 85 | histPinned | 0550-export.js |
| historyFileText | 35363 | 1 | — | 0550-export.js |
| exportHistory | 35366 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35397 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35402 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35410 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35420 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35426 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35435 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35453 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35483 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35506 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35513 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35548 | 7 | — | 0570-back-pause.js |
| resetKeys | 35559 | 5 | — | 0570-back-pause.js |
| resetSheet | 35564 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35589 | 12 | — | 0570-back-pause.js |
| undoReady | 35603 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35607 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35609 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35612 | 7 | — | 0570-back-pause.js |
| resetAll | 35619 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35649 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35658 | 23 | — | 0570-back-pause.js |
| defsOf | 35681 | 1 | — | 0570-back-pause.js |
| namesGone | 35683 | 10 | — | 0570-back-pause.js |
| putBackLater | 35696 | 7 | — | 0570-back-pause.js |
| lostSheet | 35705 | 10 | — | 0570-back-pause.js |
| resetUndo | 35715 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35776 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35785 | 4 | — | 0570-back-pause.js |
| plainObj | 35789 | 1 | — | 0570-back-pause.js |
| keptInner | 35791 | 1 | — | 0570-back-pause.js |
| nameOk | 35793 | 1 | — | 0570-back-pause.js |
| textOk | 35794 | 1 | — | 0570-back-pause.js |
| defVarOk | 35795 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35796 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35799 | 2 | — | 0570-back-pause.js |
| backupValue | 35802 | 56 | — | 0570-back-pause.js |
| backupCheck | 35861 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35910 | 4 | — | 0570-back-pause.js |
| utf8Size | 35935 | 10 | — | 0570-back-pause.js |
| megabytes | 35945 | 1 | — | 0570-back-pause.js |
| groupedInt | 35946 | 1 | — | 0570-back-pause.js |
| backupOver | 35948 | 35 | — | 0570-back-pause.js |
| backupData | 35984 | 24 | — | 0570-back-pause.js |
| backupExport | 36008 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36045 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36059 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36077 | 13 | — | 0570-back-pause.js |
| backupArrived | 36091 | 7 | — | 0570-back-pause.js |
| backupSheet | 36099 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36129 | 1 | — | 0570-back-pause.js |
| defineEach | 36131 | 12 | — | 0570-back-pause.js |
| backupApply | 36143 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36194 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36195 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36228 | 3 | — | 0580-boot.js |
| activeSkin | 36231 | 1 | — | 0580-boot.js |
| skinFace | 36233 | 6 | — | 0580-boot.js |
| openSettingAt | 36240 | 8 | — | 0580-boot.js |
| openThemes | 36249 | 5 | — | 0580-boot.js |
| closeSkinTip | 36259 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36260 | 21 | skinTip | 0580-boot.js |
| tellBars | 36284 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36294 | 7 | — | 0580-boot.js |
| addKeyHint | 36302 | 4 | — | 0580-boot.js |
| syncKeyHints | 36306 | 6 | — | 0580-boot.js |
| fitKeyHints | 36314 | 13 | — | 0580-boot.js |
| applyTheme | 36328 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36359 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36383 | 20 | — | 0580-boot.js |
| chooseLanguage | 36406 | 5 | — | 0580-boot.js |
| langAutoLabel | 36412 | 5 | — | 0580-boot.js |
| langAutoNote | 36417 | 1 | — | 0580-boot.js |
| setLanguage | 36418 | 25 | — | 0580-boot.js |
| boot | 36467 | 28 | — | 0580-boot.js |
| startupMark | 36500 | 8 | — | 0580-boot.js |
| startEngine | 36508 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
