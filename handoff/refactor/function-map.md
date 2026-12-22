# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,546、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22738 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30544 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29573 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24123 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22482 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5159 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27431 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25550 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34041 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16294 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13408 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21568 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24768 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32290 | 193 | tools | 0480-tools-1.js |
| openWhole | 8874 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18887 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20561 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31282 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19652 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16517 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21360 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29173 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11192 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25859 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32048 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17082 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16039 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15793 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14088 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21034 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11354 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27665 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10626 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26032 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8010 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26160 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29446 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12265 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36174 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5136 | 3 | 2 | commit, commitWork |
| stopping | 5136 | 3 | 2 | commit, commitWork |
| skinTip | 36239 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5136 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11725 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12265 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34861 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26875 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34374 | 3 | 1 | startEngine |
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
| announce | 5744 | 7 | — | 0110-giac-2.js |
| formBoxes | 5777 | 1 | — | 0110-giac-2.js |
| cfRow | 5779 | 1 | — | 0110-giac-2.js |
| cfCol | 5780 | 1 | — | 0110-giac-2.js |
| cfOp | 5781 | 1 | — | 0110-giac-2.js |
| cfBig | 5782 | 1 | — | 0110-giac-2.js |
| cfT | 5783 | 1 | — | 0110-giac-2.js |
| cfLbl | 5784 | 1 | — | 0110-giac-2.js |
| textWidth | 5884 | 1 | — | 0110-giac-2.js |
| cfTeX | 5886 | 1 | — | 0110-giac-2.js |
| renderTeX | 5887 | 4 | — | 0110-giac-2.js |
| scanBox | 5895 | 11 | — | 0110-giac-2.js |
| boxText | 5907 | 5 | — | 0110-giac-2.js |
| isName | 5912 | 1 | — | 0110-giac-2.js |
| asUnknown | 5915 | 5 | — | 0110-giac-2.js |
| formUnknown | 5923 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5925 | 9 | — | 0110-giac-2.js |
| formVar | 5935 | 5 | — | 0110-giac-2.js |
| formValue | 5940 | 10 | — | 0110-giac-2.js |
| eqNames | 5951 | 4 | — | 0110-giac-2.js |
| countEq | 5955 | 1 | — | 0110-giac-2.js |
| formProblems | 5957 | 36 | — | 0110-giac-2.js |
| formMissing | 5994 | 9 | — | 0110-giac-2.js |
| openForm | 6004 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6127 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6189 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6213 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6263 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6267 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6302 | 7 | — | 0110-giac-2.js |
| showCellPos | 6309 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6314 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6342 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6352 | 1 | — | 0110-giac-2.js |
| buildEquations | 6353 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6387 | 2 | — | 0110-giac-2.js |
| removeEquation | 6389 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6400 | 6 | — | 0110-giac-2.js |
| eqSide | 6407 | 5 | — | 0110-giac-2.js |
| solveExpr | 6412 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6426 | 4 | — | 0110-giac-2.js |
| closeForm | 6430 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6442 | 4 | — | 0110-giac-2.js |
| focusBox | 6449 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6458 | 11 | — | 0110-giac-2.js |
| formEnter | 6472 | 17 | — | 0110-giac-2.js |
| formChanged | 6489 | 67 | — | 0110-giac-2.js |
| revealResult | 6560 | 14 | — | 0110-giac-2.js |
| formInsert | 6575 | 17 | — | 0110-giac-2.js |
| formCalculate | 6592 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6625 | 8 | — | 0110-giac-2.js |
| formRestore | 6633 | 8 | — | 0110-giac-2.js |
| formRemember | 6642 | 19 | — | 0110-giac-2.js |
| keepDraft | 6664 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6669 | 5 | — | 0110-giac-2.js |
| formStep | 6675 | 14 | — | 0110-giac-2.js |
| formClear | 6689 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6700 | 23 | — | 0110-giac-2.js |
| matrixCells | 6724 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6734 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6747 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6764 | 11 | — | 0110-giac-2.js |
| pasteValue | 6777 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6785 | 10 | — | 0110-giac-2.js |
| pastedValues | 6796 | 12 | — | 0110-giac-2.js |
| pasteText | 6810 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6816 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6883 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6892 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6921 | 27 | — | 0110-giac-2.js |
| parseBlock | 6948 | 17 | — | 0110-giac-2.js |
| formPaste | 6965 | 42 | — | 0110-giac-2.js |
| splitTop | 7009 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7020 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7063 | 8 | — | 0110-giac-2.js |
| hasX | 7077 | 1 | — | 0110-giac-2.js |
| hasVar | 7078 | 1 | — | 0110-giac-2.js |
| r6 | 7079 | 1 | — | 0110-giac-2.js |
| eqVars | 7080 | 4 | — | 0110-giac-2.js |
| formGraphable | 7084 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7104 | 11 | — | 0110-giac-2.js |
| around | 7115 | 1 | — | 0110-giac-2.js |
| pairText | 7116 | 1 | — | 0110-giac-2.js |
| formGraph | 7117 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7201 | 11 | — | 0120-giac-3.js |
| plotSystem | 7213 | 15 | — | 0120-giac-3.js |
| matrixRows | 7239 | 15 | — | 0120-giac-3.js |
| graphRoute | 7254 | 32 | — | 0120-giac-3.js |
| graphOf | 7286 | 23 | — | 0120-giac-3.js |
| graphLabel | 7310 | 2 | — | 0120-giac-3.js |
| plottable | 7317 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7326 | 1 | — | 0120-giac-3.js |
| beforeClose | 7328 | 4 | — | 0120-giac-3.js |
| selectBox | 7334 | 17 | — | 0120-giac-3.js |
| firstPart | 7353 | 5 | — | 0120-giac-3.js |
| referenceParts | 7371 | 1 | — | 0120-giac-3.js |
| referenceText | 7372 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7373 | 1 | — | 0120-giac-3.js |
| lineRefs | 7375 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7376 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7398 | 16 | — | 0120-giac-3.js |
| rowValue | 7444 | 7 | — | 0120-giac-3.js |
| insertText | 7454 | 7 | — | 0120-giac-3.js |
| wrapValue | 7461 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7475 | 7 | — | 0120-giac-3.js |
| roundHowText | 7483 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7489 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7514 | 4 | — | 0120-giac-3.js |
| halfUlp | 7519 | 5 | — | 0120-giac-3.js |
| keptValue | 7531 | 7 | — | 0120-giac-3.js |
| applyUnc | 7540 | 10 | — | 0120-giac-3.js |
| settlePM | 7554 | 1 | — | 0120-giac-3.js |
| settleUnc | 7559 | 21 | — | 0120-giac-3.js |
| pmRight | 7598 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7599 | 1 | — | 0120-giac-3.js |
| lossKind | 7600 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7615 | 1 | — | 0120-giac-3.js |
| lossFound | 7618 | 17 | — | 0120-giac-3.js |
| settleLoss | 7637 | 31 | — | 0120-giac-3.js |
| lossPreview | 7670 | 6 | — | 0120-giac-3.js |
| decParts | 7678 | 6 | — | 0120-giac-3.js |
| sigDigits | 7685 | 1 | — | 0120-giac-3.js |
| roundSig | 7687 | 12 | — | 0120-giac-3.js |
| decAgree | 7700 | 7 | — | 0120-giac-3.js |
| curPrecision | 7708 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7712 | 1 | — | 0120-giac-3.js |
| ansBack | 7728 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7746 | 1 | — | 0120-giac-3.js |
| bigGet | 7752 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7755 | 1 | — | 0120-giac-3.js |
| bigTried | 7756 | 1 | — | 0120-giac-3.js |
| hpGet | 7757 | 1 | — | 0120-giac-3.js |
| selUnc | 7761 | 5 | — | 0120-giac-3.js |
| lineUsable | 7767 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7769 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7773 | 5 | — | 0120-giac-3.js |
| refApprox | 7779 | 12 | — | 0120-giac-3.js |
| refineRefs | 7795 | 31 | — | 0120-giac-3.js |
| askExact | 7832 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7839 | 8 | — | 0120-giac-3.js |
| knowSure | 7849 | 17 | — | 0120-giac-3.js |
| sureRefs | 7867 | 1 | — | 0120-giac-3.js |
| lineAgain | 7873 | 1 | — | 0120-giac-3.js |
| bigExact | 7874 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7916 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7928 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7934 | 4 | — | 0120-giac-3.js |
| insertResult | 7939 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7977 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7986 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7988 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7994 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7995 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8003 | 1 | — | 0120-giac-3.js |
| renderHistory | 8011 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8050 | 4 | — | 0120-giac-3.js |
| drawOlder | 8054 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8069 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8073 | 12 | — | 0120-giac-3.js |
| historyItem | 8086 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8149 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8175 | 16 | — | 0120-giac-3.js |
| oneItems | 8197 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8198 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8199 | 11 | — | 0120-giac-3.js |
| oneLines | 8210 | 14 | — | 0120-giac-3.js |
| edgeFade | 8226 | 6 | — | 0120-giac-3.js |
| fadeSel | 8236 | 1 | — | 0120-giac-3.js |
| fadesIn | 8237 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8250 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8259 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8285 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8336 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8337 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8345 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8379 | 92 | — | 0120-giac-3.js |
| functionOfX | 8474 | 8 | — | 0120-giac-3.js |
| outerParens | 8483 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8502 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8561 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8571 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8581 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8594 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8598 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8610 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8623 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8626 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8646 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8652 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8653 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8660 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8689 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8690 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8694 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8714 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8827 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8874 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9063 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9128 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9160 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9181 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10293 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10305 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10328 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10331 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10335 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10352 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10356 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10357 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10369 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10380 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10442 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10481 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10610 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10652 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10659 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10660 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10673 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10674 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10675 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10681 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10707 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10715 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10781 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10823 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10832 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10841 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10850 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10860 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10874 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10890 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10895 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10907 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10908 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10909 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10911 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10914 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10921 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10933 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10934 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10936 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10945 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10948 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10959 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10960 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10977 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10993 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11008 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11022 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11023 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11025 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11072 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11090 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11098 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11119 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11120 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11131 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11144 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11178 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11192 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11346 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11355 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11373 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11382 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11403 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11409 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11430 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11436 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11446 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11461 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11493 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11498 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11537 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11566 | 17 | — | 0150-a-line-of-the.js |
| panel | 11585 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11630 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11697 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11705 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11726 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11731 | 14 | — | 0160-examples.js |
| runStarter | 11745 | 6 | nextOpts | 0160-examples.js |
| useExample | 11895 | 5 | — | 0160-examples.js |
| openExamples | 11900 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11934 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11969 | 7 | — | 0170-catalogs.js |
| catName | 12013 | 1 | — | 0170-catalogs.js |
| openCatalog | 12132 | 73 | — | 0170-catalogs.js |
| catalogRow | 12205 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12238 | 11 | — | 0170-catalogs.js |
| useItem | 12249 | 5 | — | 0170-catalogs.js |
| unitText | 12291 | 5 | — | 0170-catalogs.js |
| loadSugData | 12296 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12303 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12331 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12347 | 15 | — | 0170-catalogs.js |
| unitsIn | 12364 | 14 | — | 0170-catalogs.js |
| unitNote | 12378 | 1 | — | 0170-catalogs.js |
| conversionChips | 12380 | 13 | — | 0170-catalogs.js |
| nameChips | 12395 | 40 | — | 0170-catalogs.js |
| unitCategory | 12436 | 4 | — | 0170-catalogs.js |
| showSuggest | 12440 | 11 | — | 0170-catalogs.js |
| applySuggest | 12452 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12473 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12515 | 62 | — | 0170-catalogs.js |
| argContext | 12582 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12600 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12636 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12664 | 1 | — | 0180-plot.js |
| topParts | 12666 | 12 | — | 0180-plot.js |
| topEquals | 12679 | 9 | — | 0180-plot.js |
| lineItems | 12691 | 28 | — | 0180-plot.js |
| equal2dKey | 12723 | 1 | — | 0180-plot.js |
| equal2dFor | 12724 | 9 | — | 0180-plot.js |
| plotItems | 12733 | 7 | — | 0180-plot.js |
| itemDefines | 12743 | 1 | — | 0180-plot.js |
| boxKind | 12757 | 1 | — | 0180-plot.js |
| tRange | 12759 | 1 | — | 0180-plot.js |
| sampleCurve | 12761 | 27 | — | 0180-plot.js |
| marchCells | 12790 | 48 | — | 0180-plot.js |
| gridAxis | 12838 | 1 | — | 0180-plot.js |
| computeImplicit | 12840 | 50 | — | 0180-plot.js |
| implicitWindow | 12891 | 8 | — | 0180-plot.js |
| shownExpr | 12902 | 1 | — | 0180-plot.js |
| setItems | 12903 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12944 | 1 | — | 0190-sliders.js |
| sliderLetters | 12946 | 13 | — | 0190-sliders.js |
| withSliders | 12960 | 4 | — | 0190-sliders.js |
| sliderOf | 12967 | 9 | — | 0190-sliders.js |
| sliderSet | 12976 | 5 | — | 0190-sliders.js |
| sliderValues | 12981 | 5 | — | 0190-sliders.js |
| sliderShown | 12986 | 1 | — | 0190-sliders.js |
| sliderBox | 12989 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13115 | 22 | — | 0190-sliders.js |
| sliderGif | 13139 | 39 | — | 0190-sliders.js |
| frameWithBand | 13179 | 12 | — | 0190-sliders.js |
| closedCurve | 13193 | 6 | — | 0190-sliders.js |
| selfCrossings | 13205 | 35 | — | 0190-sliders.js |
| crossesItself | 13240 | 38 | — | 0190-sliders.js |
| overlapShare | 13281 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13317 | 1 | — | 0190-sliders.js |
| curveValue | 13318 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13334 | 23 | — | 0190-sliders.js |
| computeCurves | 13357 | 12 | — | 0190-sliders.js |
| curvesBox | 13370 | 8 | — | 0190-sliders.js |
| drawCurves | 13378 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13398 | 10 | — | 0190-sliders.js |
| openPlot | 13408 | 200 | — | 0190-sliders.js |
| openPlotWith | 13616 | 30 | — | 0190-sliders.js |
| askEngine | 13652 | 4 | — | 0190-sliders.js |
| numValue | 13660 | 4 | — | 0190-sliders.js |
| exactText | 13665 | 4 | — | 0190-sliders.js |
| applyPending | 13670 | 45 | — | 0190-sliders.js |
| compute | 13715 | 92 | — | 0190-sliders.js |
| autoView | 13807 | 50 | — | 0190-sliders.js |
| ctlRoom | 13858 | 4 | — | 0190-sliders.js |
| withoutRoom | 13863 | 5 | — | 0190-sliders.js |
| gifRoom | 13869 | 5 | — | 0190-sliders.js |
| niceStep | 13874 | 6 | — | 0190-sliders.js |
| engineNum | 13881 | 3 | — | 0190-sliders.js |
| fmt | 13885 | 7 | — | 0190-sliders.js |
| gridValues | 13894 | 8 | — | 0190-sliders.js |
| viewOk | 13903 | 4 | — | 0190-sliders.js |
| draw | 13907 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14018 | 27 | — | 0190-sliders.js |
| shortValue | 14047 | 10 | — | 0190-sliders.js |
| zoom | 14057 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14088 | 134 | — | 0190-sliders.js |
| showPoint | 14222 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14248 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14297 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14298 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14303 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14319 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14323 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14324 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14339 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14368 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14378 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14399 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14451 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14456 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14458 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14467 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14478 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14489 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14500 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14525 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14540 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14561 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14575 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14594 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14614 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14627 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14656 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14661 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14684 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14703 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14726 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14732 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14740 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14759 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14790 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14802 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14815 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14817 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14822 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14828 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14829 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14831 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14832 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14839 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14857 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14884 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14952 | 56 | — | 0230-area.js |
| syncAreaBox | 15009 | 8 | — | 0230-area.js |
| setAreaOpen | 15019 | 11 | — | 0230-area.js |
| revToggled | 15032 | 11 | — | 0230-area.js |
| revFailed | 15051 | 6 | — | 0230-area.js |
| revLit | 15057 | 1 | — | 0230-area.js |
| revTo3d | 15058 | 25 | — | 0230-area.js |
| revHint | 15085 | 13 | — | 0230-area.js |
| revReady | 15100 | 7 | — | 0230-area.js |
| buildShapes | 15111 | 27 | — | 0230-area.js |
| buildShapes2d | 15138 | 1 | — | 0230-area.js |
| drawShape2d | 15141 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15152 | 19 | — | 0230-area.js |
| areaG | 15171 | 1 | — | 0230-area.js |
| areaTyped | 15175 | 1 | — | 0230-area.js |
| areaPairChanged | 15176 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15243 | 16 | — | 0230-area.js |
| findCrossings | 15263 | 34 | — | 0230-area.js |
| crossingsOver | 15300 | 12 | — | 0230-area.js |
| niceNumber | 15314 | 14 | — | 0230-area.js |
| short | 15328 | 1 | — | 0230-area.js |
| numberPart | 15330 | 4 | — | 0230-area.js |
| splitRoots | 15335 | 8 | — | 0230-area.js |
| computeArea | 15346 | 10 | — | 0230-area.js |
| areaKey | 15357 | 4 | — | 0230-area.js |
| showAreaMode | 15361 | 7 | — | 0230-area.js |
| setAreaMode | 15368 | 11 | — | 0230-area.js |
| revealArea | 15380 | 9 | — | 0230-area.js |
| computeAreaOnly | 15390 | 75 | — | 0230-area.js |
| seriesY | 15467 | 11 | — | 0230-area.js |
| drawArea | 15478 | 88 | — | 0230-area.js |
| fmtK | 15567 | 5 | — | 0230-area.js |
| revState | 15573 | 4 | — | 0230-area.js |
| revUndoable | 15577 | 12 | — | 0230-area.js |
| revRestore | 15589 | 7 | — | 0230-area.js |
| revOpen | 15597 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15616 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15617 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15619 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15624 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15636 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15639 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15653 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15687 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15694 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15702 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15722 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15732 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15736 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15791 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15793 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15931 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15958 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16039 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16183 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16215 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16228 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16244 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16245 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16247 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16259 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16272 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16279 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16283 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16294 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16500 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16517 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16683 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16701 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16704 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16728 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16748 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16755 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16780 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16793 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16859 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16973 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17008 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17021 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17051 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17073 | 1 | — | 0260-volume.js |
| shapeTo3d | 17075 | 7 | — | 0260-volume.js |
| buildVolume3d | 17082 | 143 | — | 0260-volume.js |
| volumeAuto | 17227 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17239 | 6 | — | 0260-volume.js |
| drawSphere | 17247 | 25 | — | 0260-volume.js |
| clearVolume | 17273 | 8 | — | 0260-volume.js |
| setVolumeShade | 17283 | 15 | — | 0260-volume.js |
| solidNow | 17306 | 7 | — | 0260-volume.js |
| showSolidValues | 17313 | 17 | — | 0260-volume.js |
| solidRefresh | 17331 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17336 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17343 | 30 | — | 0260-volume.js |
| volumeSetup | 17374 | 10 | — | 0260-volume.js |
| realRegion | 17394 | 10 | — | 0260-volume.js |
| findRealRegion | 17404 | 58 | — | 0260-volume.js |
| signChanges | 17463 | 9 | — | 0260-volume.js |
| polar | 17472 | 1 | — | 0260-volume.js |
| regionExpr | 17475 | 6 | — | 0260-volume.js |
| regionNumeric | 17483 | 10 | — | 0260-volume.js |
| regionDigits | 17494 | 1 | — | 0260-volume.js |
| regionExact | 17500 | 1 | — | 0260-volume.js |
| regionIntegral | 17503 | 9 | — | 0260-volume.js |
| aboutValue | 17513 | 1 | — | 0260-volume.js |
| computeVolume | 17516 | 32 | — | 0260-volume.js |
| encOffer | 17551 | 9 | — | 0260-volume.js |
| computeSurface | 17562 | 64 | — | 0260-volume.js |
| encD | 17649 | 1 | — | 0260-volume.js |
| encGrid | 17651 | 5 | — | 0260-volume.js |
| encParts | 17657 | 22 | — | 0260-volume.js |
| encEdge | 17681 | 14 | — | 0260-volume.js |
| nearSimples | 17696 | 12 | — | 0260-volume.js |
| nearSimple | 17708 | 1 | — | 0260-volume.js |
| shiftSq | 17710 | 1 | — | 0260-volume.js |
| encValues | 17712 | 1 | — | 0260-volume.js |
| encRound | 17714 | 39 | — | 0260-volume.js |
| encRect | 17755 | 33 | — | 0260-volume.js |
| encSum | 17790 | 28 | — | 0260-volume.js |
| encNumeric | 17820 | 6 | — | 0260-volume.js |
| encText | 17827 | 12 | — | 0260-volume.js |
| encExpr | 17841 | 13 | — | 0260-volume.js |
| encIntegral | 17856 | 20 | — | 0260-volume.js |
| encRegion | 17879 | 34 | — | 0260-volume.js |
| computeEnclosed | 17914 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18004 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18005 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18018 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18030 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18051 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18053 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18152 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18224 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18241 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18241 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18243 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18250 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18265 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18273 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18279 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18313 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18323 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18335 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18419 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18425 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18434 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18507 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18509 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18518 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18543 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18574 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18640 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18660 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18673 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18684 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18685 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18691 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18741 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18742 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18748 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18772 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18781 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18812 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18819 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18822 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18829 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18847 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18851 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18874 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18881 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18886 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18887 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19070 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19083 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19133 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19141 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19157 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19191 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19209 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19210 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19217 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19223 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19235 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19240 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19255 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19274 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19295 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19345 | 10 | — | 0290-3d-plot-1.js |
| labText | 19356 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19359 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19360 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19371 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19386 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19391 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19410 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19425 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19454 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19456 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19458 | 1 | — | 0290-3d-plot-1.js |
| digits | 19460 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19470 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19474 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19481 | 29 | — | 0290-3d-plot-1.js |
| digText | 19511 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19520 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19522 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19524 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19528 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19540 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19620 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19629 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19645 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19652 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19821 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19848 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19877 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19898 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19910 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19923 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19936 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19996 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19999 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20028 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20106 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20137 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20179 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20225 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20232 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20238 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20247 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20252 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20258 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20259 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20260 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20264 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20265 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20266 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20274 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20326 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20350 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20407 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20437 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20468 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20492 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20499 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20554 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20561 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20772 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20791 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20834 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20837 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20838 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20840 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20844 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20850 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20965 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21014 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21034 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21169 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21182 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21239 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21360 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21525 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21568 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21768 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21789 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21791 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21802 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21821 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21852 | 1 | — | 0310-3d-plot-3.js |
| pp | 21854 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21857 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21864 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21874 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21881 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21919 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21959 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21967 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21974 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22004 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22006 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22013 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22030 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22044 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22119 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22234 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22304 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22333 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22386 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22411 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22470 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22482 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22734 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22738 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23521 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23534 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23555 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23586 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23806 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23809 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23818 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23819 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23821 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23824 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23825 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23831 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23842 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23843 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23889 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23903 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23923 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23946 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23970 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23991 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24006 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24026 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24051 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24061 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24084 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24097 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24123 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24653 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24659 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24661 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24680 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24738 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24742 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24748 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24756 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24768 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24970 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24973 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24976 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24977 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24978 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25004 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25011 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25023 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25032 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25052 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25075 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25081 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25085 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25104 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25142 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25186 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25220 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25222 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25223 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25229 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25231 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25243 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25256 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25268 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25279 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25298 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25311 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25333 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25340 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25352 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25357 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25402 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25430 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25445 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25482 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25550 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25763 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25788 | 14 | — | 0380-user-definitions.js |
| noteNames | 25803 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25819 | 26 | — | 0380-user-definitions.js |
| renameDef | 25849 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25858 | 1 | — | 0380-user-definitions.js |
| openDefs | 25859 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26006 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26014 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26033 | 9 | — | 0390-exchange-rates.js |
| openRates | 26042 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26076 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26086 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26087 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26096 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26107 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26117 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26161 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26182 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26194 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26207 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26220 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26221 | 28 | — | 0400-history-search-selection.js |
| selKey | 26254 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26255 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26279 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26304 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26312 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26340 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26348 | 12 | — | 0400-history-search-selection.js |
| selMore | 26360 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26433 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26438 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26450 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26451 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26467 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26476 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26501 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26526 | 12 | — | 0410-memory-keys.js |
| showMemory | 26538 | 6 | — | 0410-memory-keys.js |
| memOp | 26550 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26567 | 3 | — | 0410-memory-keys.js |
| memAdd | 26570 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26620 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26637 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26647 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26653 | 5 | — | 0420-what-is-new.js |
| closeNews | 26660 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26661 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26706 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26729 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26730 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26733 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26744 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26746 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26775 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26785 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26790 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26799 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26849 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26851 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26867 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26876 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26885 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26903 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26925 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26943 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26952 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26969 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26972 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26978 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26987 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26997 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27008 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27032 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27053 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27054 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27068 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27074 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27080 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27095 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27199 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27206 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27234 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27240 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27249 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27256 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27265 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27270 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27275 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27276 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27277 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27286 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27291 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27302 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27309 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27333 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27336 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27353 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27384 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27391 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27394 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27397 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27401 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27412 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27431 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27650 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27668 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27670 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27678 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27681 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27690 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27697 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27704 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27732 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27733 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27737 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27749 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27763 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27825 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27858 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27947 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27960 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27993 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28056 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28058 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28094 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28103 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28107 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28127 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28140 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28149 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28154 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28215 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28225 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28235 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28338 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28413 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28463 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28536 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28576 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28581 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28587 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28645 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28652 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28654 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28674 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28675 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28676 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28678 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28682 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28728 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28743 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28747 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28753 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28759 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28805 | 1 | — | 0450-conversion.js |
| fuelFrom | 28806 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28809 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28828 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28830 | 5 | — | 0460-statistics-1.js |
| statNum | 28836 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28851 | 5 | — | 0460-statistics-1.js |
| statVal | 28860 | 4 | — | 0460-statistics-1.js |
| statPlain | 28872 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28883 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28895 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28907 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28920 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28927 | 4 | — | 0460-statistics-1.js |
| statMedian | 28937 | 1 | — | 0460-statistics-1.js |
| statSum | 28941 | 5 | — | 0460-statistics-1.js |
| statOne | 28947 | 17 | — | 0460-statistics-1.js |
| allSame | 28967 | 1 | — | 0460-statistics-1.js |
| statLine | 28970 | 17 | — | 0460-statistics-1.js |
| statR2 | 28989 | 10 | — | 0460-statistics-1.js |
| statModels | 29000 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29119 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29129 | 14 | — | 0460-statistics-1.js |
| slipKey | 29171 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29173 | 155 | — | 0460-statistics-1.js |
| importDecode | 29343 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29360 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29381 | 7 | — | 0460-statistics-1.js |
| importParse | 29389 | 33 | — | 0460-statistics-1.js |
| importFailText | 29422 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29433 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29448 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29523 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29547 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29553 | 2 | — | 0460-statistics-1.js |
| noteWord | 29557 | 1 | — | 0460-statistics-1.js |
| noteUses | 29559 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29573 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30249 | 9 | — | 0460-statistics-1.js |
| DISTS | 30259 | 7 | — | 0460-statistics-1.js |
| distCheck | 30268 | 7 | — | 0460-statistics-1.js |
| distPdf | 30276 | 14 | — | 0460-statistics-1.js |
| distMoments | 30311 | 7 | — | 0470-statistics-2.js |
| distRange | 30318 | 8 | — | 0470-statistics-2.js |
| distExpr | 30332 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30349 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30392 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30420 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30436 | 8 | — | 0470-statistics-2.js |
| tickNum | 30444 | 1 | — | 0470-statistics-2.js |
| binStep | 30448 | 10 | — | 0470-statistics-2.js |
| statPoly | 30459 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30480 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30482 | 1 | — | 0470-statistics-2.js |
| statsNow | 30488 | 1 | — | 0470-statistics-2.js |
| statsWith | 30495 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30507 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30530 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30544 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31282 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31659 | 1 | — | 0480-tools-1.js |
| toolMatches | 31660 | 6 | — | 0480-tools-1.js |
| toolTexts | 31671 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31684 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31693 | 4 | — | 0480-tools-1.js |
| toolMoment | 31702 | 1 | — | 0480-tools-1.js |
| toolCopy | 31703 | 1 | — | 0480-tools-1.js |
| toolKeep | 31704 | 1 | — | 0480-tools-1.js |
| toolMemo | 31706 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31707 | 1 | — | 0480-tools-1.js |
| itApi | 31708 | 8 | — | 0480-tools-1.js |
| loadCAD | 31717 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31723 | 4 | — | 0480-tools-1.js |
| cadApi | 31727 | 12 | — | 0480-tools-1.js |
| openCAD | 31739 | 4 | — | 0480-tools-1.js |
| pickCad | 31745 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31770 | 8 | — | 0480-tools-1.js |
| cadArrived | 31778 | 26 | — | 0480-tools-1.js |
| loadAR | 31805 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31808 | 4 | — | 0480-tools-1.js |
| arApi | 31814 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31821 | 3 | — | 0480-tools-1.js |
| loadTech | 31827 | 4 | — | 0480-tools-1.js |
| jsonOf | 31831 | 1 | — | 0480-tools-1.js |
| techApi | 31832 | 23 | — | 0480-tools-1.js |
| openTech | 31855 | 3 | — | 0480-tools-1.js |
| addToolLine | 31860 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31874 | 1 | — | 0480-tools-1.js |
| itKindOf | 31879 | 15 | — | 0480-tools-1.js |
| itWork | 31894 | 4 | — | 0480-tools-1.js |
| itPreview | 31899 | 8 | — | 0480-tools-1.js |
| itCommit | 31908 | 8 | — | 0480-tools-1.js |
| updateItBand | 31919 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31935 | 3 | — | 0480-tools-1.js |
| useTool | 31938 | 11 | — | 0480-tools-1.js |
| toolRow | 31949 | 5 | — | 0480-tools-1.js |
| openTools | 31954 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32020 | 2 | — | 0480-tools-1.js |
| PV | 32023 | 23 | — | 0480-tools-1.js |
| PHYS | 32048 | 144 | — | 0480-tools-1.js |
| sigDigits | 32193 | 8 | — | 0480-tools-1.js |
| sigRound | 32203 | 13 | — | 0480-tools-1.js |
| unitShow | 32217 | 1 | — | 0480-tools-1.js |
| supNum | 32218 | 1 | — | 0480-tools-1.js |
| unitDim | 32221 | 8 | — | 0480-tools-1.js |
| physValue | 32231 | 11 | — | 0480-tools-1.js |
| physParse | 32243 | 6 | — | 0480-tools-1.js |
| physSolve | 32250 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32290 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32491 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32492 | 1 | — | 0480-tools-1.js |
| prRng | 32495 | 5 | — | 0480-tools-1.js |
| prGcd | 32500 | 1 | — | 0480-tools-1.js |
| prQ | 32501 | 1 | — | 0480-tools-1.js |
| prQtext | 32502 | 1 | — | 0480-tools-1.js |
| prPoly | 32505 | 9 | — | 0480-tools-1.js |
| prMake | 32515 | 75 | — | 0480-tools-1.js |
| prSteps | 32591 | 1 | — | 0480-tools-1.js |
| prAsk | 32592 | 6 | — | 0480-tools-1.js |
| prAnswer | 32599 | 8 | — | 0480-tools-1.js |
| prParts | 32608 | 7 | — | 0480-tools-1.js |
| prJudge | 32616 | 23 | — | 0480-tools-1.js |
| prHint | 32640 | 11 | — | 0480-tools-1.js |
| prRedo | 32651 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32652 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32653 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32657 | 2 | — | 0480-tools-1.js |
| prIsIT | 32659 | 1 | — | 0480-tools-1.js |
| prSub | 32660 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32661 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32662 | 76 | — | 0480-tools-1.js |
| prAskIT | 32738 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32764 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32776 | 18 | — | 0480-tools-1.js |
| prHintIT | 32795 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32823 | 32 | — | 0480-tools-1.js |
| itGoName | 32971 | 6 | — | 0490-tools-2.js |
| itGo | 32977 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32982 | 23 | — | 0490-tools-2.js |
| openITIndex | 33005 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33019 | 13 | — | 0490-tools-2.js |
| prPrint | 33032 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33042 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33152 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33236 | 1 | — | 0490-tools-2.js |
| cardOf | 33245 | 1 | — | 0490-tools-2.js |
| levelName | 33246 | 1 | — | 0490-tools-2.js |
| openLearn | 33247 | 30 | — | 0490-tools-2.js |
| cardGraph | 33278 | 34 | — | 0490-tools-2.js |
| cardExample | 33316 | 18 | — | 0490-tools-2.js |
| cardSection | 33334 | 1 | — | 0490-tools-2.js |
| symLearned | 33351 | 1 | — | 0490-tools-2.js |
| symDictInto | 33352 | 26 | — | 0490-tools-2.js |
| symExample | 33382 | 7 | — | 0490-tools-2.js |
| symSlider | 33390 | 25 | — | 0490-tools-2.js |
| openSymCard | 33416 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33443 | 33 | — | 0490-tools-2.js |
| openCard | 33477 | 34 | — | 0490-tools-2.js |
| autoArgs | 33512 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33522 | 27 | — | 0490-tools-2.js |
| keyWhere | 33553 | 8 | — | 0490-tools-2.js |
| howShown | 33561 | 1 | — | 0490-tools-2.js |
| howGo | 33562 | 1 | — | 0490-tools-2.js |
| howRow | 33563 | 9 | — | 0490-tools-2.js |
| cardForLine | 33573 | 24 | — | 0490-tools-2.js |
| cardKeys | 33598 | 1 | — | 0490-tools-2.js |
| cardHow | 33603 | 7 | — | 0490-tools-2.js |
| lsE | 33611 | 1 | — | 0490-tools-2.js |
| lsS | 33612 | 1 | — | 0490-tools-2.js |
| lessonFill | 33623 | 10 | — | 0490-tools-2.js |
| prHow | 33634 | 1 | — | 0490-tools-2.js |
| unitSheet | 33637 | 10 | — | 0490-tools-2.js |
| newestLine | 33650 | 1 | — | 0490-tools-2.js |
| openToolId | 33651 | 1 | — | 0490-tools-2.js |
| open3dTry | 33652 | 7 | — | 0490-tools-2.js |
| needLine | 33659 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33660 | 36 | — | 0490-tools-2.js |
| openAppCard | 33696 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33715 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33720 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33728 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33740 | 8 | — | 0500-lists.js |
| openLists | 33748 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33758 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33824 | 2 | — | 0510-result-actions.js |
| copyActs | 33826 | 1 | — | 0510-result-actions.js |
| valueSheet | 33827 | 6 | — | 0510-result-actions.js |
| resultSheet | 33841 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33854 | 7 | — | 0510-result-actions.js |
| keepResult | 33868 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34041 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34246 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34283 | 10 | — | 0520-settings.js |
| fitBar | 34299 | 8 | — | 0520-settings.js |
| fitEntry | 34317 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34333 | 10 | — | 0520-settings.js |
| precisionSheet | 34344 | 14 | — | 0520-settings.js |
| cycle | 34358 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34384 | 5 | — | 0530-about.js |
| shareApp | 34390 | 6 | — | 0530-about.js |
| sendFeedback | 34398 | 9 | — | 0530-about.js |
| openAbout | 34407 | 51 | — | 0530-about.js |
| loadLicenses | 34459 | 10 | — | 0530-about.js |
| openLicenses | 34469 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34499 | 1 | — | 0540-pro.js |
| proPrompt | 34505 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34542 | 5 | — | 0540-pro.js |
| openTerms | 34550 | 1 | — | 0540-pro.js |
| cautionLine | 34556 | 4 | — | 0540-pro.js |
| joinSentences | 34561 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34566 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34578 | 1 | — | 0540-pro.js |
| PRO_LINE | 34580 | 24 | — | 0540-pro.js |
| PRO_INFO | 34605 | 32 | — | 0540-pro.js |
| proFeatures | 34641 | 7 | — | 0540-pro.js |
| proIco | 34671 | 6 | — | 0540-pro.js |
| freeFeatures | 34678 | 6 | — | 0540-pro.js |
| openPro | 34684 | 7 | — | 0540-pro.js |
| proStrip | 34695 | 18 | — | 0540-pro.js |
| fillPro | 34713 | 78 | — | 0540-pro.js |
| buyPro | 34791 | 4 | — | 0540-pro.js |
| restorePro | 34795 | 5 | — | 0540-pro.js |
| proChanged | 34801 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34817 | 30 | — | 0550-export.js |
| plainNumber | 34852 | 4 | — | 0550-export.js |
| clearHistImport | 34864 | 4 | histImport | 0550-export.js |
| importHistory | 34868 | 6 | histImport | 0550-export.js |
| csvContext | 34889 | 6 | — | 0550-export.js |
| readContext | 34895 | 13 | — | 0550-export.js |
| mapSnapshot | 34908 | 1 | — | 0550-export.js |
| fitFormOk | 34913 | 1 | — | 0550-export.js |
| histArith | 34919 | 28 | — | 0550-export.js |
| histValueOk | 34947 | 1 | — | 0550-export.js |
| histDec | 34955 | 1 | — | 0550-export.js |
| histKindCell | 34963 | 1 | — | 0550-export.js |
| histValueCell | 34970 | 1 | — | 0550-export.js |
| histSolFits | 34973 | 9 | — | 0550-export.js |
| histValueFits | 34985 | 21 | — | 0550-export.js |
| histToolFromFile | 35010 | 15 | — | 0550-export.js |
| histKeyExpr | 35026 | 1 | — | 0550-export.js |
| histFromComma | 35028 | 7 | — | 0550-export.js |
| histFromFile | 35039 | 6 | — | 0550-export.js |
| histExprFromFile | 35048 | 4 | — | 0550-export.js |
| histMinute | 35054 | 1 | — | 0550-export.js |
| histFileSame | 35067 | 23 | — | 0550-export.js |
| histAnswerKey | 35093 | 6 | — | 0550-export.js |
| histSameLine | 35102 | 2 | — | 0550-export.js |
| renumberRead | 35108 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35123 | 6 | — | 0550-export.js |
| parseHistoryFile | 35130 | 91 | — | 0550-export.js |
| histCsvKey | 35246 | 1 | — | 0550-export.js |
| readHistoryFile | 35255 | 85 | histPinned | 0550-export.js |
| historyFileText | 35344 | 1 | — | 0550-export.js |
| exportHistory | 35347 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35378 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35383 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35391 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35401 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35407 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35416 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35434 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35464 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35487 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35494 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35529 | 7 | — | 0570-back-pause.js |
| resetKeys | 35540 | 5 | — | 0570-back-pause.js |
| resetSheet | 35545 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35570 | 12 | — | 0570-back-pause.js |
| undoReady | 35584 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35588 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35590 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35593 | 7 | — | 0570-back-pause.js |
| resetAll | 35600 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35630 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35639 | 23 | — | 0570-back-pause.js |
| defsOf | 35662 | 1 | — | 0570-back-pause.js |
| namesGone | 35664 | 10 | — | 0570-back-pause.js |
| putBackLater | 35677 | 7 | — | 0570-back-pause.js |
| lostSheet | 35686 | 10 | — | 0570-back-pause.js |
| resetUndo | 35696 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35757 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35766 | 4 | — | 0570-back-pause.js |
| plainObj | 35770 | 1 | — | 0570-back-pause.js |
| keptInner | 35772 | 1 | — | 0570-back-pause.js |
| nameOk | 35774 | 1 | — | 0570-back-pause.js |
| textOk | 35775 | 1 | — | 0570-back-pause.js |
| defVarOk | 35776 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35777 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35780 | 2 | — | 0570-back-pause.js |
| backupValue | 35783 | 56 | — | 0570-back-pause.js |
| backupCheck | 35842 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35891 | 4 | — | 0570-back-pause.js |
| utf8Size | 35916 | 10 | — | 0570-back-pause.js |
| megabytes | 35926 | 1 | — | 0570-back-pause.js |
| groupedInt | 35927 | 1 | — | 0570-back-pause.js |
| backupOver | 35929 | 35 | — | 0570-back-pause.js |
| backupData | 35965 | 24 | — | 0570-back-pause.js |
| backupExport | 35989 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36026 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36040 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36058 | 13 | — | 0570-back-pause.js |
| backupArrived | 36072 | 7 | — | 0570-back-pause.js |
| backupSheet | 36080 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36110 | 1 | — | 0570-back-pause.js |
| defineEach | 36112 | 12 | — | 0570-back-pause.js |
| backupApply | 36124 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36175 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36176 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36209 | 3 | — | 0580-boot.js |
| activeSkin | 36212 | 1 | — | 0580-boot.js |
| skinFace | 36214 | 6 | — | 0580-boot.js |
| openSettingAt | 36221 | 8 | — | 0580-boot.js |
| openThemes | 36230 | 5 | — | 0580-boot.js |
| closeSkinTip | 36240 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36241 | 21 | skinTip | 0580-boot.js |
| tellBars | 36265 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36275 | 7 | — | 0580-boot.js |
| addKeyHint | 36283 | 4 | — | 0580-boot.js |
| syncKeyHints | 36287 | 6 | — | 0580-boot.js |
| fitKeyHints | 36295 | 13 | — | 0580-boot.js |
| applyTheme | 36309 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36340 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36364 | 20 | — | 0580-boot.js |
| chooseLanguage | 36387 | 5 | — | 0580-boot.js |
| langAutoLabel | 36393 | 5 | — | 0580-boot.js |
| langAutoNote | 36398 | 1 | — | 0580-boot.js |
| setLanguage | 36399 | 25 | — | 0580-boot.js |
| boot | 36448 | 28 | — | 0580-boot.js |
| startupMark | 36481 | 8 | — | 0580-boot.js |
| startEngine | 36489 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
