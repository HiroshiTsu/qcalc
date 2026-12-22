# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,554、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22746 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30552 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29581 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24131 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22490 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5159 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27439 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25558 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34049 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16302 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13416 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21576 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24776 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32298 | 193 | tools | 0480-tools-1.js |
| openWhole | 8882 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18895 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20569 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31290 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19660 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16525 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21368 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29181 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11200 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25867 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32056 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17090 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16047 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15801 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14096 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21042 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11362 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27673 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10634 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26040 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8018 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26168 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29454 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12273 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36182 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5136 | 3 | 2 | commit, commitWork |
| stopping | 5136 | 3 | 2 | commit, commitWork |
| skinTip | 36247 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5136 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11733 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12273 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34869 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26883 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34382 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1609 | 2 | 1 | showPreview |
| progEl | 2270 | 2 | 1 | progBand |
| previewTimer | 3151 | 2 | 1 | exprChanged |
| busyTimer | 5136 | 2 | 1 | commitWork |
| flashTimer | 5430 | 2 | 1 | flashRecorded |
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
| inputNotes | 3318 | 86 | — | 0090-elements-2.js |
| withNotes | 3405 | 10 | — | 0090-elements-2.js |
| previewFor | 3417 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3444 | 9 | — | 0090-elements-2.js |
| previewRefs | 3456 | 9 | — | 0090-elements-2.js |
| runPreview | 3465 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3501 | 16 | — | 0090-elements-2.js |
| shownText | 3518 | 6 | — | 0090-elements-2.js |
| displayResult | 3524 | 6 | — | 0090-elements-2.js |
| copyResultText | 3532 | 5 | — | 0090-elements-2.js |
| latexOf | 3540 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3574 | 20 | — | 0090-elements-2.js |
| ungroupText | 3596 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3602 | 4 | — | 0090-elements-2.js |
| resultText | 3606 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3617 | 40 | — | 0090-elements-2.js |
| supText | 3670 | 1 | — | 0090-elements-2.js |
| topApprox | 3672 | 13 | — | 0090-elements-2.js |
| resultLines | 3686 | 7 | — | 0090-elements-2.js |
| hasUnits | 3694 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3700 | 7 | — | 0090-elements-2.js |
| numberNodes | 3710 | 41 | — | 0090-elements-2.js |
| plainInto | 3752 | 14 | — | 0090-elements-2.js |
| groupText | 3772 | 14 | — | 0090-elements-2.js |
| mathWords | 3790 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3854 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3885 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3922 | 7 | — | 0090-elements-2.js |
| showResult | 3929 | 20 | — | 0090-elements-2.js |
| showReply | 3949 | 1 | — | 0090-elements-2.js |
| fitLines | 3952 | 27 | — | 0090-elements-2.js |
| isMathWord | 3982 | 1 | — | 0090-elements-2.js |
| mathResult | 3985 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4126 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4127 | 6 | — | 0090-elements-2.js |
| endsOpen | 4134 | 1 | — | 0090-elements-2.js |
| localMessage | 4135 | 13 | — | 0090-elements-2.js |
| sayable | 4156 | 1 | — | 0090-elements-2.js |
| POLE | 4157 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4158 | 1 | — | 0090-elements-2.js |
| typedCall | 4160 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4171 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4184 | 1 | — | 0100-giac-1.js |
| casKind | 4185 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4204 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4216 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4226 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4236 | 10 | — | 0100-giac-1.js |
| casHint | 4247 | 13 | — | 0100-giac-1.js |
| casLoad | 4263 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4267 | 9 | — | 0100-giac-1.js |
| casFailText | 4278 | 1 | — | 0100-giac-1.js |
| casPlain | 4285 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4286 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4291 | 6 | — | 0100-giac-1.js |
| casSame | 4299 | 5 | — | 0100-giac-1.js |
| casNum | 4320 | 6 | — | 0100-giac-1.js |
| casClose | 4328 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4333 | 1 | — | 0100-giac-1.js |
| listOf | 4334 | 1 | — | 0100-giac-1.js |
| casCheck | 4335 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4443 | 5 | — | 0100-giac-1.js |
| casDefinite | 4453 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4505 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4537 | 23 | — | 0100-giac-1.js |
| topSplit | 4561 | 9 | — | 0100-giac-1.js |
| casAngled | 4576 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4582 | 12 | — | 0100-giac-1.js |
| casTry | 4594 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4729 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4748 | 65 | — | 0100-giac-1.js |
| topArgs | 4814 | 10 | — | 0100-giac-1.js |
| engineForm | 4828 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4829 | 75 | — | 0100-giac-1.js |
| exactAgain | 4915 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4926 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4963 | 15 | — | 0100-giac-1.js |
| quantityName | 4978 | 1 | — | 0100-giac-1.js |
| dimText | 4980 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4992 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4997 | 25 | — | 0100-giac-1.js |
| showPreview | 5030 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5042 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5043 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5044 | 36 | — | 0100-giac-1.js |
| inchHint | 5083 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5094 | 1 | — | 0100-giac-1.js |
| symbolNote | 5097 | 20 | — | 0100-giac-1.js |
| inchNote | 5117 | 11 | — | 0100-giac-1.js |
| cutMessage | 5129 | 6 | — | 0100-giac-1.js |
| commit | 5147 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5159 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5424 | 1 | — | 0100-giac-1.js |
| keptStale | 5425 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5427 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5431 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5438 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5482 | 19 | — | 0100-giac-1.js |
| releaseKept | 5503 | 31 | kept | 0100-giac-1.js |
| keptCut | 5539 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5587 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5611 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5621 | 16 | — | 0100-giac-1.js |
| definitionMade | 5637 | 27 | — | 0100-giac-1.js |
| setInput | 5664 | 8 | — | 0100-giac-1.js |
| hasAns | 5678 | 1 | — | 0110-giac-2.js |
| ansResolved | 5679 | 13 | — | 0110-giac-2.js |
| ansAgain | 5697 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5721 | 7 | — | 0110-giac-2.js |
| announce | 5752 | 7 | — | 0110-giac-2.js |
| formBoxes | 5785 | 1 | — | 0110-giac-2.js |
| cfRow | 5787 | 1 | — | 0110-giac-2.js |
| cfCol | 5788 | 1 | — | 0110-giac-2.js |
| cfOp | 5789 | 1 | — | 0110-giac-2.js |
| cfBig | 5790 | 1 | — | 0110-giac-2.js |
| cfT | 5791 | 1 | — | 0110-giac-2.js |
| cfLbl | 5792 | 1 | — | 0110-giac-2.js |
| textWidth | 5892 | 1 | — | 0110-giac-2.js |
| cfTeX | 5894 | 1 | — | 0110-giac-2.js |
| renderTeX | 5895 | 4 | — | 0110-giac-2.js |
| scanBox | 5903 | 11 | — | 0110-giac-2.js |
| boxText | 5915 | 5 | — | 0110-giac-2.js |
| isName | 5920 | 1 | — | 0110-giac-2.js |
| asUnknown | 5923 | 5 | — | 0110-giac-2.js |
| formUnknown | 5931 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5933 | 9 | — | 0110-giac-2.js |
| formVar | 5943 | 5 | — | 0110-giac-2.js |
| formValue | 5948 | 10 | — | 0110-giac-2.js |
| eqNames | 5959 | 4 | — | 0110-giac-2.js |
| countEq | 5963 | 1 | — | 0110-giac-2.js |
| formProblems | 5965 | 36 | — | 0110-giac-2.js |
| formMissing | 6002 | 9 | — | 0110-giac-2.js |
| openForm | 6012 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6135 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6197 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6221 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6271 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6275 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6310 | 7 | — | 0110-giac-2.js |
| showCellPos | 6317 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6322 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6350 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6360 | 1 | — | 0110-giac-2.js |
| buildEquations | 6361 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6395 | 2 | — | 0110-giac-2.js |
| removeEquation | 6397 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6408 | 6 | — | 0110-giac-2.js |
| eqSide | 6415 | 5 | — | 0110-giac-2.js |
| solveExpr | 6420 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6434 | 4 | — | 0110-giac-2.js |
| closeForm | 6438 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6450 | 4 | — | 0110-giac-2.js |
| focusBox | 6457 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6466 | 11 | — | 0110-giac-2.js |
| formEnter | 6480 | 17 | — | 0110-giac-2.js |
| formChanged | 6497 | 67 | — | 0110-giac-2.js |
| revealResult | 6568 | 14 | — | 0110-giac-2.js |
| formInsert | 6583 | 17 | — | 0110-giac-2.js |
| formCalculate | 6600 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6633 | 8 | — | 0110-giac-2.js |
| formRestore | 6641 | 8 | — | 0110-giac-2.js |
| formRemember | 6650 | 19 | — | 0110-giac-2.js |
| keepDraft | 6672 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6677 | 5 | — | 0110-giac-2.js |
| formStep | 6683 | 14 | — | 0110-giac-2.js |
| formClear | 6697 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6708 | 23 | — | 0110-giac-2.js |
| matrixCells | 6732 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6742 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6755 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6772 | 11 | — | 0110-giac-2.js |
| pasteValue | 6785 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6793 | 10 | — | 0110-giac-2.js |
| pastedValues | 6804 | 12 | — | 0110-giac-2.js |
| pasteText | 6818 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6824 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6891 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6900 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6929 | 27 | — | 0110-giac-2.js |
| parseBlock | 6956 | 17 | — | 0110-giac-2.js |
| formPaste | 6973 | 42 | — | 0110-giac-2.js |
| splitTop | 7017 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7028 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7071 | 8 | — | 0110-giac-2.js |
| hasX | 7085 | 1 | — | 0110-giac-2.js |
| hasVar | 7086 | 1 | — | 0110-giac-2.js |
| r6 | 7087 | 1 | — | 0110-giac-2.js |
| eqVars | 7088 | 4 | — | 0110-giac-2.js |
| formGraphable | 7092 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7112 | 11 | — | 0110-giac-2.js |
| around | 7123 | 1 | — | 0110-giac-2.js |
| pairText | 7124 | 1 | — | 0110-giac-2.js |
| formGraph | 7125 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7209 | 11 | — | 0120-giac-3.js |
| plotSystem | 7221 | 15 | — | 0120-giac-3.js |
| matrixRows | 7247 | 15 | — | 0120-giac-3.js |
| graphRoute | 7262 | 32 | — | 0120-giac-3.js |
| graphOf | 7294 | 23 | — | 0120-giac-3.js |
| graphLabel | 7318 | 2 | — | 0120-giac-3.js |
| plottable | 7325 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7334 | 1 | — | 0120-giac-3.js |
| beforeClose | 7336 | 4 | — | 0120-giac-3.js |
| selectBox | 7342 | 17 | — | 0120-giac-3.js |
| firstPart | 7361 | 5 | — | 0120-giac-3.js |
| referenceParts | 7379 | 1 | — | 0120-giac-3.js |
| referenceText | 7380 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7381 | 1 | — | 0120-giac-3.js |
| lineRefs | 7383 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7384 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7406 | 16 | — | 0120-giac-3.js |
| rowValue | 7452 | 7 | — | 0120-giac-3.js |
| insertText | 7462 | 7 | — | 0120-giac-3.js |
| wrapValue | 7469 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7483 | 7 | — | 0120-giac-3.js |
| roundHowText | 7491 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7497 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7522 | 4 | — | 0120-giac-3.js |
| halfUlp | 7527 | 5 | — | 0120-giac-3.js |
| keptValue | 7539 | 7 | — | 0120-giac-3.js |
| applyUnc | 7548 | 10 | — | 0120-giac-3.js |
| settlePM | 7562 | 1 | — | 0120-giac-3.js |
| settleUnc | 7567 | 21 | — | 0120-giac-3.js |
| pmRight | 7606 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7607 | 1 | — | 0120-giac-3.js |
| lossKind | 7608 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7623 | 1 | — | 0120-giac-3.js |
| lossFound | 7626 | 17 | — | 0120-giac-3.js |
| settleLoss | 7645 | 31 | — | 0120-giac-3.js |
| lossPreview | 7678 | 6 | — | 0120-giac-3.js |
| decParts | 7686 | 6 | — | 0120-giac-3.js |
| sigDigits | 7693 | 1 | — | 0120-giac-3.js |
| roundSig | 7695 | 12 | — | 0120-giac-3.js |
| decAgree | 7708 | 7 | — | 0120-giac-3.js |
| curPrecision | 7716 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7720 | 1 | — | 0120-giac-3.js |
| ansBack | 7736 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7754 | 1 | — | 0120-giac-3.js |
| bigGet | 7760 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7763 | 1 | — | 0120-giac-3.js |
| bigTried | 7764 | 1 | — | 0120-giac-3.js |
| hpGet | 7765 | 1 | — | 0120-giac-3.js |
| selUnc | 7769 | 5 | — | 0120-giac-3.js |
| lineUsable | 7775 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7777 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7781 | 5 | — | 0120-giac-3.js |
| refApprox | 7787 | 12 | — | 0120-giac-3.js |
| refineRefs | 7803 | 31 | — | 0120-giac-3.js |
| askExact | 7840 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7847 | 8 | — | 0120-giac-3.js |
| knowSure | 7857 | 17 | — | 0120-giac-3.js |
| sureRefs | 7875 | 1 | — | 0120-giac-3.js |
| lineAgain | 7881 | 1 | — | 0120-giac-3.js |
| bigExact | 7882 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7924 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7936 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7942 | 4 | — | 0120-giac-3.js |
| insertResult | 7947 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7985 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7994 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7996 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8002 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8003 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8011 | 1 | — | 0120-giac-3.js |
| renderHistory | 8019 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8058 | 4 | — | 0120-giac-3.js |
| drawOlder | 8062 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8077 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8081 | 12 | — | 0120-giac-3.js |
| historyItem | 8094 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8157 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8183 | 16 | — | 0120-giac-3.js |
| oneItems | 8205 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8206 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8207 | 11 | — | 0120-giac-3.js |
| oneLines | 8218 | 14 | — | 0120-giac-3.js |
| edgeFade | 8234 | 6 | — | 0120-giac-3.js |
| fadeSel | 8244 | 1 | — | 0120-giac-3.js |
| fadesIn | 8245 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8258 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8267 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8293 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8344 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8345 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8353 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8387 | 92 | — | 0120-giac-3.js |
| functionOfX | 8482 | 8 | — | 0120-giac-3.js |
| outerParens | 8491 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8510 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8569 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8579 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8589 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8602 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8606 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8618 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8631 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8634 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8654 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8660 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8661 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8668 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8697 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8698 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8702 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8722 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8835 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8882 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9071 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9136 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9168 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9189 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10301 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10313 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10336 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10339 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10343 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10360 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10365 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10377 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10388 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10450 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10489 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10618 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10660 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10667 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10668 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10681 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10682 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10683 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10689 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10715 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10723 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10789 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10831 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10840 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10849 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10858 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10868 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10882 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10898 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10903 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10915 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10916 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10917 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10919 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10922 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10929 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10941 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10942 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10944 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10953 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10956 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10967 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10968 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10985 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11001 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11016 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11030 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11031 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11033 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11080 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11098 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11106 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11127 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11128 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11139 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11152 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11186 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11200 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11354 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11363 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11381 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11390 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11411 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11417 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11438 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11444 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11454 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11469 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11501 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11506 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11545 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11574 | 17 | — | 0150-a-line-of-the.js |
| panel | 11593 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11638 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11705 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11713 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11734 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11739 | 14 | — | 0160-examples.js |
| runStarter | 11753 | 6 | nextOpts | 0160-examples.js |
| useExample | 11903 | 5 | — | 0160-examples.js |
| openExamples | 11908 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11942 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11977 | 7 | — | 0170-catalogs.js |
| catName | 12021 | 1 | — | 0170-catalogs.js |
| openCatalog | 12140 | 73 | — | 0170-catalogs.js |
| catalogRow | 12213 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12246 | 11 | — | 0170-catalogs.js |
| useItem | 12257 | 5 | — | 0170-catalogs.js |
| unitText | 12299 | 5 | — | 0170-catalogs.js |
| loadSugData | 12304 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12311 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12339 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12355 | 15 | — | 0170-catalogs.js |
| unitsIn | 12372 | 14 | — | 0170-catalogs.js |
| unitNote | 12386 | 1 | — | 0170-catalogs.js |
| conversionChips | 12388 | 13 | — | 0170-catalogs.js |
| nameChips | 12403 | 40 | — | 0170-catalogs.js |
| unitCategory | 12444 | 4 | — | 0170-catalogs.js |
| showSuggest | 12448 | 11 | — | 0170-catalogs.js |
| applySuggest | 12460 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12481 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12523 | 62 | — | 0170-catalogs.js |
| argContext | 12590 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12608 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12644 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12672 | 1 | — | 0180-plot.js |
| topParts | 12674 | 12 | — | 0180-plot.js |
| topEquals | 12687 | 9 | — | 0180-plot.js |
| lineItems | 12699 | 28 | — | 0180-plot.js |
| equal2dKey | 12731 | 1 | — | 0180-plot.js |
| equal2dFor | 12732 | 9 | — | 0180-plot.js |
| plotItems | 12741 | 7 | — | 0180-plot.js |
| itemDefines | 12751 | 1 | — | 0180-plot.js |
| boxKind | 12765 | 1 | — | 0180-plot.js |
| tRange | 12767 | 1 | — | 0180-plot.js |
| sampleCurve | 12769 | 27 | — | 0180-plot.js |
| marchCells | 12798 | 48 | — | 0180-plot.js |
| gridAxis | 12846 | 1 | — | 0180-plot.js |
| computeImplicit | 12848 | 50 | — | 0180-plot.js |
| implicitWindow | 12899 | 8 | — | 0180-plot.js |
| shownExpr | 12910 | 1 | — | 0180-plot.js |
| setItems | 12911 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12952 | 1 | — | 0190-sliders.js |
| sliderLetters | 12954 | 13 | — | 0190-sliders.js |
| withSliders | 12968 | 4 | — | 0190-sliders.js |
| sliderOf | 12975 | 9 | — | 0190-sliders.js |
| sliderSet | 12984 | 5 | — | 0190-sliders.js |
| sliderValues | 12989 | 5 | — | 0190-sliders.js |
| sliderShown | 12994 | 1 | — | 0190-sliders.js |
| sliderBox | 12997 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13123 | 22 | — | 0190-sliders.js |
| sliderGif | 13147 | 39 | — | 0190-sliders.js |
| frameWithBand | 13187 | 12 | — | 0190-sliders.js |
| closedCurve | 13201 | 6 | — | 0190-sliders.js |
| selfCrossings | 13213 | 35 | — | 0190-sliders.js |
| crossesItself | 13248 | 38 | — | 0190-sliders.js |
| overlapShare | 13289 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13325 | 1 | — | 0190-sliders.js |
| curveValue | 13326 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13342 | 23 | — | 0190-sliders.js |
| computeCurves | 13365 | 12 | — | 0190-sliders.js |
| curvesBox | 13378 | 8 | — | 0190-sliders.js |
| drawCurves | 13386 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13406 | 10 | — | 0190-sliders.js |
| openPlot | 13416 | 200 | — | 0190-sliders.js |
| openPlotWith | 13624 | 30 | — | 0190-sliders.js |
| askEngine | 13660 | 4 | — | 0190-sliders.js |
| numValue | 13668 | 4 | — | 0190-sliders.js |
| exactText | 13673 | 4 | — | 0190-sliders.js |
| applyPending | 13678 | 45 | — | 0190-sliders.js |
| compute | 13723 | 92 | — | 0190-sliders.js |
| autoView | 13815 | 50 | — | 0190-sliders.js |
| ctlRoom | 13866 | 4 | — | 0190-sliders.js |
| withoutRoom | 13871 | 5 | — | 0190-sliders.js |
| gifRoom | 13877 | 5 | — | 0190-sliders.js |
| niceStep | 13882 | 6 | — | 0190-sliders.js |
| engineNum | 13889 | 3 | — | 0190-sliders.js |
| fmt | 13893 | 7 | — | 0190-sliders.js |
| gridValues | 13902 | 8 | — | 0190-sliders.js |
| viewOk | 13911 | 4 | — | 0190-sliders.js |
| draw | 13915 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14026 | 27 | — | 0190-sliders.js |
| shortValue | 14055 | 10 | — | 0190-sliders.js |
| zoom | 14065 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14096 | 134 | — | 0190-sliders.js |
| showPoint | 14230 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14256 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14305 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14306 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14311 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14327 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14331 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14332 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14347 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14376 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14386 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14407 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14466 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14475 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14486 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14497 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14508 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14533 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14548 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14569 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14576 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14583 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14602 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14622 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14635 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14662 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14664 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14669 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14690 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14692 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14711 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14734 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14740 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14748 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14767 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14798 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14810 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14823 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14825 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14830 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14836 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14837 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14839 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14840 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14847 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14865 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14892 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14960 | 56 | — | 0230-area.js |
| syncAreaBox | 15017 | 8 | — | 0230-area.js |
| setAreaOpen | 15027 | 11 | — | 0230-area.js |
| revToggled | 15040 | 11 | — | 0230-area.js |
| revFailed | 15059 | 6 | — | 0230-area.js |
| revLit | 15065 | 1 | — | 0230-area.js |
| revTo3d | 15066 | 25 | — | 0230-area.js |
| revHint | 15093 | 13 | — | 0230-area.js |
| revReady | 15108 | 7 | — | 0230-area.js |
| buildShapes | 15119 | 27 | — | 0230-area.js |
| buildShapes2d | 15146 | 1 | — | 0230-area.js |
| drawShape2d | 15149 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15160 | 19 | — | 0230-area.js |
| areaG | 15179 | 1 | — | 0230-area.js |
| areaTyped | 15183 | 1 | — | 0230-area.js |
| areaPairChanged | 15184 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15251 | 16 | — | 0230-area.js |
| findCrossings | 15271 | 34 | — | 0230-area.js |
| crossingsOver | 15308 | 12 | — | 0230-area.js |
| niceNumber | 15322 | 14 | — | 0230-area.js |
| short | 15336 | 1 | — | 0230-area.js |
| numberPart | 15338 | 4 | — | 0230-area.js |
| splitRoots | 15343 | 8 | — | 0230-area.js |
| computeArea | 15354 | 10 | — | 0230-area.js |
| areaKey | 15365 | 4 | — | 0230-area.js |
| showAreaMode | 15369 | 7 | — | 0230-area.js |
| setAreaMode | 15376 | 11 | — | 0230-area.js |
| revealArea | 15388 | 9 | — | 0230-area.js |
| computeAreaOnly | 15398 | 75 | — | 0230-area.js |
| seriesY | 15475 | 11 | — | 0230-area.js |
| drawArea | 15486 | 88 | — | 0230-area.js |
| fmtK | 15575 | 5 | — | 0230-area.js |
| revState | 15581 | 4 | — | 0230-area.js |
| revUndoable | 15585 | 12 | — | 0230-area.js |
| revRestore | 15597 | 7 | — | 0230-area.js |
| revOpen | 15605 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15624 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15625 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15627 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15632 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15647 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15661 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15695 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15702 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15710 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15730 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15740 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15744 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15799 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15801 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15939 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15966 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16047 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16191 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16223 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16236 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16252 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16253 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16255 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16267 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16280 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16287 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16291 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16302 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16508 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16525 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16691 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16709 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16712 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16736 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16756 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16763 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16788 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16801 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16867 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16981 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17016 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17029 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17059 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17081 | 1 | — | 0260-volume.js |
| shapeTo3d | 17083 | 7 | — | 0260-volume.js |
| buildVolume3d | 17090 | 143 | — | 0260-volume.js |
| volumeAuto | 17235 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17247 | 6 | — | 0260-volume.js |
| drawSphere | 17255 | 25 | — | 0260-volume.js |
| clearVolume | 17281 | 8 | — | 0260-volume.js |
| setVolumeShade | 17291 | 15 | — | 0260-volume.js |
| solidNow | 17314 | 7 | — | 0260-volume.js |
| showSolidValues | 17321 | 17 | — | 0260-volume.js |
| solidRefresh | 17339 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17344 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17351 | 30 | — | 0260-volume.js |
| volumeSetup | 17382 | 10 | — | 0260-volume.js |
| realRegion | 17402 | 10 | — | 0260-volume.js |
| findRealRegion | 17412 | 58 | — | 0260-volume.js |
| signChanges | 17471 | 9 | — | 0260-volume.js |
| polar | 17480 | 1 | — | 0260-volume.js |
| regionExpr | 17483 | 6 | — | 0260-volume.js |
| regionNumeric | 17491 | 10 | — | 0260-volume.js |
| regionDigits | 17502 | 1 | — | 0260-volume.js |
| regionExact | 17508 | 1 | — | 0260-volume.js |
| regionIntegral | 17511 | 9 | — | 0260-volume.js |
| aboutValue | 17521 | 1 | — | 0260-volume.js |
| computeVolume | 17524 | 32 | — | 0260-volume.js |
| encOffer | 17559 | 9 | — | 0260-volume.js |
| computeSurface | 17570 | 64 | — | 0260-volume.js |
| encD | 17657 | 1 | — | 0260-volume.js |
| encGrid | 17659 | 5 | — | 0260-volume.js |
| encParts | 17665 | 22 | — | 0260-volume.js |
| encEdge | 17689 | 14 | — | 0260-volume.js |
| nearSimples | 17704 | 12 | — | 0260-volume.js |
| nearSimple | 17716 | 1 | — | 0260-volume.js |
| shiftSq | 17718 | 1 | — | 0260-volume.js |
| encValues | 17720 | 1 | — | 0260-volume.js |
| encRound | 17722 | 39 | — | 0260-volume.js |
| encRect | 17763 | 33 | — | 0260-volume.js |
| encSum | 17798 | 28 | — | 0260-volume.js |
| encNumeric | 17828 | 6 | — | 0260-volume.js |
| encText | 17835 | 12 | — | 0260-volume.js |
| encExpr | 17849 | 13 | — | 0260-volume.js |
| encIntegral | 17864 | 20 | — | 0260-volume.js |
| encRegion | 17887 | 34 | — | 0260-volume.js |
| computeEnclosed | 17922 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18012 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18013 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18026 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18038 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18059 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18061 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18160 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18232 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18249 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18249 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18251 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18258 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18273 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18281 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18287 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18321 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18331 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18343 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18427 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18433 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18442 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18515 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18517 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18526 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18551 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18582 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18648 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18668 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18681 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18692 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18693 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18699 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18749 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18750 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18756 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18780 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18789 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18820 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18827 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18830 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18837 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18855 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18859 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18882 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18889 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18894 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18895 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19078 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19091 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19141 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19149 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19165 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19199 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19217 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19218 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19225 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19231 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19243 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19248 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19263 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19282 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19303 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19353 | 10 | — | 0290-3d-plot-1.js |
| labText | 19364 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19367 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19368 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19379 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19394 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19399 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19418 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19433 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19462 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19464 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19466 | 1 | — | 0290-3d-plot-1.js |
| digits | 19468 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19478 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19482 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19489 | 29 | — | 0290-3d-plot-1.js |
| digText | 19519 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19528 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19530 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19532 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19536 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19548 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19628 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19637 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19653 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19660 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19829 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19856 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19885 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19906 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19918 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19931 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19944 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20004 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20007 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20036 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20114 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20145 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20187 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20233 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20240 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20246 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20255 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20260 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20266 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20267 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20268 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20272 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20273 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20274 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20282 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20334 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20358 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20415 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20445 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20476 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20500 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20507 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20562 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20569 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20780 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20799 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20842 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20845 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20846 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20848 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20852 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20858 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20973 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21022 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21042 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21177 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21190 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21247 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21368 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21533 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21576 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21776 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21797 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21799 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21810 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21829 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21860 | 1 | — | 0310-3d-plot-3.js |
| pp | 21862 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21865 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21872 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21882 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21889 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21927 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21967 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21975 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21982 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22012 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22014 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22021 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22038 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22052 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22127 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22242 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22312 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22341 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22394 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22419 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22478 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22490 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22742 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22746 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23529 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23542 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23563 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23594 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23814 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23815 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23817 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23826 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23827 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23829 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23832 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23833 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23839 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23850 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23851 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23864 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23897 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23911 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23931 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23954 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23978 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23999 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24014 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24034 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24059 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24069 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24092 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24105 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24131 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24661 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24667 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24669 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24688 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24746 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24750 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24756 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24764 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24776 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24978 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24981 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24984 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24985 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24986 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25012 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25019 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25031 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25040 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25060 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25083 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25089 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25093 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25112 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25150 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25194 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25228 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25230 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25231 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25237 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25239 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25251 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25264 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25276 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25287 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25306 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25319 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25341 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25348 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25360 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25365 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25410 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25438 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25453 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25490 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25558 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25771 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25796 | 14 | — | 0380-user-definitions.js |
| noteNames | 25811 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25827 | 26 | — | 0380-user-definitions.js |
| renameDef | 25857 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25866 | 1 | — | 0380-user-definitions.js |
| openDefs | 25867 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26014 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26022 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26041 | 9 | — | 0390-exchange-rates.js |
| openRates | 26050 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26084 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26094 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26095 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26104 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26115 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26125 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26169 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26190 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26202 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26215 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26228 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26229 | 28 | — | 0400-history-search-selection.js |
| selKey | 26262 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26263 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26287 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26312 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26320 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26348 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26356 | 12 | — | 0400-history-search-selection.js |
| selMore | 26368 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26441 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26446 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26458 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26459 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26475 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26484 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26509 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26534 | 12 | — | 0410-memory-keys.js |
| showMemory | 26546 | 6 | — | 0410-memory-keys.js |
| memOp | 26558 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26575 | 3 | — | 0410-memory-keys.js |
| memAdd | 26578 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26628 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26645 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26655 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26661 | 5 | — | 0420-what-is-new.js |
| closeNews | 26668 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26669 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26714 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26737 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26738 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26741 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26752 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26754 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26783 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26793 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26798 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26807 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26857 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26859 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26875 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26884 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26893 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26911 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26933 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26951 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26960 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26977 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26980 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26986 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26995 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27005 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27016 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27040 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27061 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27062 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27076 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27082 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27088 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27103 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27207 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27214 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27242 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27248 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27257 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27264 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27273 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27278 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27283 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27284 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27285 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27294 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27299 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27310 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27317 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27341 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27344 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27361 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27392 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27399 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27402 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27405 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27409 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27420 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27439 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27658 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27676 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27678 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27686 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27689 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27698 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27705 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27712 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27740 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27741 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27745 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27757 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27771 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27833 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27866 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27955 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27968 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28001 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28064 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28066 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28102 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28135 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28148 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28162 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28223 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28233 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28243 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28346 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28421 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28471 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28544 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28584 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28589 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28595 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28653 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28660 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28662 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28682 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28684 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28689 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28690 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28736 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28751 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28755 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28761 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28767 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28813 | 1 | — | 0450-conversion.js |
| fuelFrom | 28814 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28817 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28836 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28838 | 5 | — | 0460-statistics-1.js |
| statNum | 28844 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28859 | 5 | — | 0460-statistics-1.js |
| statVal | 28868 | 4 | — | 0460-statistics-1.js |
| statPlain | 28880 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28891 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28903 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28915 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28928 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28935 | 4 | — | 0460-statistics-1.js |
| statMedian | 28945 | 1 | — | 0460-statistics-1.js |
| statSum | 28949 | 5 | — | 0460-statistics-1.js |
| statOne | 28955 | 17 | — | 0460-statistics-1.js |
| allSame | 28975 | 1 | — | 0460-statistics-1.js |
| statLine | 28978 | 17 | — | 0460-statistics-1.js |
| statR2 | 28997 | 10 | — | 0460-statistics-1.js |
| statModels | 29008 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29127 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29137 | 14 | — | 0460-statistics-1.js |
| slipKey | 29179 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29181 | 155 | — | 0460-statistics-1.js |
| importDecode | 29351 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29368 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29389 | 7 | — | 0460-statistics-1.js |
| importParse | 29397 | 33 | — | 0460-statistics-1.js |
| importFailText | 29430 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29441 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29456 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29531 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29555 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29561 | 2 | — | 0460-statistics-1.js |
| noteWord | 29565 | 1 | — | 0460-statistics-1.js |
| noteUses | 29567 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29581 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30257 | 9 | — | 0460-statistics-1.js |
| DISTS | 30267 | 7 | — | 0460-statistics-1.js |
| distCheck | 30276 | 7 | — | 0460-statistics-1.js |
| distPdf | 30284 | 14 | — | 0460-statistics-1.js |
| distMoments | 30319 | 7 | — | 0470-statistics-2.js |
| distRange | 30326 | 8 | — | 0470-statistics-2.js |
| distExpr | 30340 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30357 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30400 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30428 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30444 | 8 | — | 0470-statistics-2.js |
| tickNum | 30452 | 1 | — | 0470-statistics-2.js |
| binStep | 30456 | 10 | — | 0470-statistics-2.js |
| statPoly | 30467 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30488 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30490 | 1 | — | 0470-statistics-2.js |
| statsNow | 30496 | 1 | — | 0470-statistics-2.js |
| statsWith | 30503 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30515 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30538 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30552 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31290 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31667 | 1 | — | 0480-tools-1.js |
| toolMatches | 31668 | 6 | — | 0480-tools-1.js |
| toolTexts | 31679 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31692 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31701 | 4 | — | 0480-tools-1.js |
| toolMoment | 31710 | 1 | — | 0480-tools-1.js |
| toolCopy | 31711 | 1 | — | 0480-tools-1.js |
| toolKeep | 31712 | 1 | — | 0480-tools-1.js |
| toolMemo | 31714 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31715 | 1 | — | 0480-tools-1.js |
| itApi | 31716 | 8 | — | 0480-tools-1.js |
| loadCAD | 31725 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31731 | 4 | — | 0480-tools-1.js |
| cadApi | 31735 | 12 | — | 0480-tools-1.js |
| openCAD | 31747 | 4 | — | 0480-tools-1.js |
| pickCad | 31753 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31778 | 8 | — | 0480-tools-1.js |
| cadArrived | 31786 | 26 | — | 0480-tools-1.js |
| loadAR | 31813 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31816 | 4 | — | 0480-tools-1.js |
| arApi | 31822 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31829 | 3 | — | 0480-tools-1.js |
| loadTech | 31835 | 4 | — | 0480-tools-1.js |
| jsonOf | 31839 | 1 | — | 0480-tools-1.js |
| techApi | 31840 | 23 | — | 0480-tools-1.js |
| openTech | 31863 | 3 | — | 0480-tools-1.js |
| addToolLine | 31868 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31882 | 1 | — | 0480-tools-1.js |
| itKindOf | 31887 | 15 | — | 0480-tools-1.js |
| itWork | 31902 | 4 | — | 0480-tools-1.js |
| itPreview | 31907 | 8 | — | 0480-tools-1.js |
| itCommit | 31916 | 8 | — | 0480-tools-1.js |
| updateItBand | 31927 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31943 | 3 | — | 0480-tools-1.js |
| useTool | 31946 | 11 | — | 0480-tools-1.js |
| toolRow | 31957 | 5 | — | 0480-tools-1.js |
| openTools | 31962 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32028 | 2 | — | 0480-tools-1.js |
| PV | 32031 | 23 | — | 0480-tools-1.js |
| PHYS | 32056 | 144 | — | 0480-tools-1.js |
| sigDigits | 32201 | 8 | — | 0480-tools-1.js |
| sigRound | 32211 | 13 | — | 0480-tools-1.js |
| unitShow | 32225 | 1 | — | 0480-tools-1.js |
| supNum | 32226 | 1 | — | 0480-tools-1.js |
| unitDim | 32229 | 8 | — | 0480-tools-1.js |
| physValue | 32239 | 11 | — | 0480-tools-1.js |
| physParse | 32251 | 6 | — | 0480-tools-1.js |
| physSolve | 32258 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32298 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32499 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32500 | 1 | — | 0480-tools-1.js |
| prRng | 32503 | 5 | — | 0480-tools-1.js |
| prGcd | 32508 | 1 | — | 0480-tools-1.js |
| prQ | 32509 | 1 | — | 0480-tools-1.js |
| prQtext | 32510 | 1 | — | 0480-tools-1.js |
| prPoly | 32513 | 9 | — | 0480-tools-1.js |
| prMake | 32523 | 75 | — | 0480-tools-1.js |
| prSteps | 32599 | 1 | — | 0480-tools-1.js |
| prAsk | 32600 | 6 | — | 0480-tools-1.js |
| prAnswer | 32607 | 8 | — | 0480-tools-1.js |
| prParts | 32616 | 7 | — | 0480-tools-1.js |
| prJudge | 32624 | 23 | — | 0480-tools-1.js |
| prHint | 32648 | 11 | — | 0480-tools-1.js |
| prRedo | 32659 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32660 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32661 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32665 | 2 | — | 0480-tools-1.js |
| prIsIT | 32667 | 1 | — | 0480-tools-1.js |
| prSub | 32668 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32669 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32670 | 76 | — | 0480-tools-1.js |
| prAskIT | 32746 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32772 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32784 | 18 | — | 0480-tools-1.js |
| prHintIT | 32803 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32831 | 32 | — | 0480-tools-1.js |
| itGoName | 32979 | 6 | — | 0490-tools-2.js |
| itGo | 32985 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32990 | 23 | — | 0490-tools-2.js |
| openITIndex | 33013 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33027 | 13 | — | 0490-tools-2.js |
| prPrint | 33040 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33050 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33160 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33244 | 1 | — | 0490-tools-2.js |
| cardOf | 33253 | 1 | — | 0490-tools-2.js |
| levelName | 33254 | 1 | — | 0490-tools-2.js |
| openLearn | 33255 | 30 | — | 0490-tools-2.js |
| cardGraph | 33286 | 34 | — | 0490-tools-2.js |
| cardExample | 33324 | 18 | — | 0490-tools-2.js |
| cardSection | 33342 | 1 | — | 0490-tools-2.js |
| symLearned | 33359 | 1 | — | 0490-tools-2.js |
| symDictInto | 33360 | 26 | — | 0490-tools-2.js |
| symExample | 33390 | 7 | — | 0490-tools-2.js |
| symSlider | 33398 | 25 | — | 0490-tools-2.js |
| openSymCard | 33424 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33451 | 33 | — | 0490-tools-2.js |
| openCard | 33485 | 34 | — | 0490-tools-2.js |
| autoArgs | 33520 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33530 | 27 | — | 0490-tools-2.js |
| keyWhere | 33561 | 8 | — | 0490-tools-2.js |
| howShown | 33569 | 1 | — | 0490-tools-2.js |
| howGo | 33570 | 1 | — | 0490-tools-2.js |
| howRow | 33571 | 9 | — | 0490-tools-2.js |
| cardForLine | 33581 | 24 | — | 0490-tools-2.js |
| cardKeys | 33606 | 1 | — | 0490-tools-2.js |
| cardHow | 33611 | 7 | — | 0490-tools-2.js |
| lsE | 33619 | 1 | — | 0490-tools-2.js |
| lsS | 33620 | 1 | — | 0490-tools-2.js |
| lessonFill | 33631 | 10 | — | 0490-tools-2.js |
| prHow | 33642 | 1 | — | 0490-tools-2.js |
| unitSheet | 33645 | 10 | — | 0490-tools-2.js |
| newestLine | 33658 | 1 | — | 0490-tools-2.js |
| openToolId | 33659 | 1 | — | 0490-tools-2.js |
| open3dTry | 33660 | 7 | — | 0490-tools-2.js |
| needLine | 33667 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33668 | 36 | — | 0490-tools-2.js |
| openAppCard | 33704 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33723 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33728 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33736 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33748 | 8 | — | 0500-lists.js |
| openLists | 33756 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33766 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33832 | 2 | — | 0510-result-actions.js |
| copyActs | 33834 | 1 | — | 0510-result-actions.js |
| valueSheet | 33835 | 6 | — | 0510-result-actions.js |
| resultSheet | 33849 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33862 | 7 | — | 0510-result-actions.js |
| keepResult | 33876 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34049 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34254 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34291 | 10 | — | 0520-settings.js |
| fitBar | 34307 | 8 | — | 0520-settings.js |
| fitEntry | 34325 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34341 | 10 | — | 0520-settings.js |
| precisionSheet | 34352 | 14 | — | 0520-settings.js |
| cycle | 34366 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34392 | 5 | — | 0530-about.js |
| shareApp | 34398 | 6 | — | 0530-about.js |
| sendFeedback | 34406 | 9 | — | 0530-about.js |
| openAbout | 34415 | 51 | — | 0530-about.js |
| loadLicenses | 34467 | 10 | — | 0530-about.js |
| openLicenses | 34477 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34507 | 1 | — | 0540-pro.js |
| proPrompt | 34513 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34550 | 5 | — | 0540-pro.js |
| openTerms | 34558 | 1 | — | 0540-pro.js |
| cautionLine | 34564 | 4 | — | 0540-pro.js |
| joinSentences | 34569 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34574 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34586 | 1 | — | 0540-pro.js |
| PRO_LINE | 34588 | 24 | — | 0540-pro.js |
| PRO_INFO | 34613 | 32 | — | 0540-pro.js |
| proFeatures | 34649 | 7 | — | 0540-pro.js |
| proIco | 34679 | 6 | — | 0540-pro.js |
| freeFeatures | 34686 | 6 | — | 0540-pro.js |
| openPro | 34692 | 7 | — | 0540-pro.js |
| proStrip | 34703 | 18 | — | 0540-pro.js |
| fillPro | 34721 | 78 | — | 0540-pro.js |
| buyPro | 34799 | 4 | — | 0540-pro.js |
| restorePro | 34803 | 5 | — | 0540-pro.js |
| proChanged | 34809 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34825 | 30 | — | 0550-export.js |
| plainNumber | 34860 | 4 | — | 0550-export.js |
| clearHistImport | 34872 | 4 | histImport | 0550-export.js |
| importHistory | 34876 | 6 | histImport | 0550-export.js |
| csvContext | 34897 | 6 | — | 0550-export.js |
| readContext | 34903 | 13 | — | 0550-export.js |
| mapSnapshot | 34916 | 1 | — | 0550-export.js |
| fitFormOk | 34921 | 1 | — | 0550-export.js |
| histArith | 34927 | 28 | — | 0550-export.js |
| histValueOk | 34955 | 1 | — | 0550-export.js |
| histDec | 34963 | 1 | — | 0550-export.js |
| histKindCell | 34971 | 1 | — | 0550-export.js |
| histValueCell | 34978 | 1 | — | 0550-export.js |
| histSolFits | 34981 | 9 | — | 0550-export.js |
| histValueFits | 34993 | 21 | — | 0550-export.js |
| histToolFromFile | 35018 | 15 | — | 0550-export.js |
| histKeyExpr | 35034 | 1 | — | 0550-export.js |
| histFromComma | 35036 | 7 | — | 0550-export.js |
| histFromFile | 35047 | 6 | — | 0550-export.js |
| histExprFromFile | 35056 | 4 | — | 0550-export.js |
| histMinute | 35062 | 1 | — | 0550-export.js |
| histFileSame | 35075 | 23 | — | 0550-export.js |
| histAnswerKey | 35101 | 6 | — | 0550-export.js |
| histSameLine | 35110 | 2 | — | 0550-export.js |
| renumberRead | 35116 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35131 | 6 | — | 0550-export.js |
| parseHistoryFile | 35138 | 91 | — | 0550-export.js |
| histCsvKey | 35254 | 1 | — | 0550-export.js |
| readHistoryFile | 35263 | 85 | histPinned | 0550-export.js |
| historyFileText | 35352 | 1 | — | 0550-export.js |
| exportHistory | 35355 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35386 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35391 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35399 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35409 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35415 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35424 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35442 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35472 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35495 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35502 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35537 | 7 | — | 0570-back-pause.js |
| resetKeys | 35548 | 5 | — | 0570-back-pause.js |
| resetSheet | 35553 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35578 | 12 | — | 0570-back-pause.js |
| undoReady | 35592 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35596 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35598 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35601 | 7 | — | 0570-back-pause.js |
| resetAll | 35608 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35638 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35647 | 23 | — | 0570-back-pause.js |
| defsOf | 35670 | 1 | — | 0570-back-pause.js |
| namesGone | 35672 | 10 | — | 0570-back-pause.js |
| putBackLater | 35685 | 7 | — | 0570-back-pause.js |
| lostSheet | 35694 | 10 | — | 0570-back-pause.js |
| resetUndo | 35704 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35765 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35774 | 4 | — | 0570-back-pause.js |
| plainObj | 35778 | 1 | — | 0570-back-pause.js |
| keptInner | 35780 | 1 | — | 0570-back-pause.js |
| nameOk | 35782 | 1 | — | 0570-back-pause.js |
| textOk | 35783 | 1 | — | 0570-back-pause.js |
| defVarOk | 35784 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35785 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35788 | 2 | — | 0570-back-pause.js |
| backupValue | 35791 | 56 | — | 0570-back-pause.js |
| backupCheck | 35850 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35899 | 4 | — | 0570-back-pause.js |
| utf8Size | 35924 | 10 | — | 0570-back-pause.js |
| megabytes | 35934 | 1 | — | 0570-back-pause.js |
| groupedInt | 35935 | 1 | — | 0570-back-pause.js |
| backupOver | 35937 | 35 | — | 0570-back-pause.js |
| backupData | 35973 | 24 | — | 0570-back-pause.js |
| backupExport | 35997 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36034 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36048 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36066 | 13 | — | 0570-back-pause.js |
| backupArrived | 36080 | 7 | — | 0570-back-pause.js |
| backupSheet | 36088 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36118 | 1 | — | 0570-back-pause.js |
| defineEach | 36120 | 12 | — | 0570-back-pause.js |
| backupApply | 36132 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36183 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36184 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36217 | 3 | — | 0580-boot.js |
| activeSkin | 36220 | 1 | — | 0580-boot.js |
| skinFace | 36222 | 6 | — | 0580-boot.js |
| openSettingAt | 36229 | 8 | — | 0580-boot.js |
| openThemes | 36238 | 5 | — | 0580-boot.js |
| closeSkinTip | 36248 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36249 | 21 | skinTip | 0580-boot.js |
| tellBars | 36273 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36283 | 7 | — | 0580-boot.js |
| addKeyHint | 36291 | 4 | — | 0580-boot.js |
| syncKeyHints | 36295 | 6 | — | 0580-boot.js |
| fitKeyHints | 36303 | 13 | — | 0580-boot.js |
| applyTheme | 36317 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36348 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36372 | 20 | — | 0580-boot.js |
| chooseLanguage | 36395 | 5 | — | 0580-boot.js |
| langAutoLabel | 36401 | 5 | — | 0580-boot.js |
| langAutoNote | 36406 | 1 | — | 0580-boot.js |
| setLanguage | 36407 | 25 | — | 0580-boot.js |
| boot | 36456 | 28 | — | 0580-boot.js |
| startupMark | 36489 | 8 | — | 0580-boot.js |
| startEngine | 36497 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
