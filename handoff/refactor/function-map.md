# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,562、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22753 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30560 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29589 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24138 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22497 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5159 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27447 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25566 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34057 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16309 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13419 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24783 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21583 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32306 | 193 | tools | 0480-tools-1.js |
| openWhole | 8885 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18902 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20576 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31298 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19667 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16532 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21375 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29189 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11203 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25875 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32064 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17097 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16054 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15808 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14100 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21049 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11365 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27681 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10637 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26048 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8021 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26176 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29462 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12276 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36190 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5136 | 3 | 2 | commit, commitWork |
| stopping | 5136 | 3 | 2 | commit, commitWork |
| skinTip | 36255 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5136 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11736 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12276 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34877 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26891 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34390 | 3 | 1 | startEngine |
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
| keptCut | 5540 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5588 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5612 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5622 | 16 | — | 0100-giac-1.js |
| definitionMade | 5638 | 27 | — | 0100-giac-1.js |
| setInput | 5665 | 8 | — | 0100-giac-1.js |
| hasAns | 5679 | 1 | — | 0110-giac-2.js |
| ansResolved | 5680 | 13 | — | 0110-giac-2.js |
| ansAgain | 5698 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5722 | 7 | — | 0110-giac-2.js |
| announce | 5753 | 7 | — | 0110-giac-2.js |
| formBoxes | 5786 | 1 | — | 0110-giac-2.js |
| cfRow | 5788 | 1 | — | 0110-giac-2.js |
| cfCol | 5789 | 1 | — | 0110-giac-2.js |
| cfOp | 5790 | 1 | — | 0110-giac-2.js |
| cfBig | 5791 | 1 | — | 0110-giac-2.js |
| cfT | 5792 | 1 | — | 0110-giac-2.js |
| cfLbl | 5793 | 1 | — | 0110-giac-2.js |
| textWidth | 5893 | 1 | — | 0110-giac-2.js |
| cfTeX | 5895 | 1 | — | 0110-giac-2.js |
| renderTeX | 5896 | 4 | — | 0110-giac-2.js |
| scanBox | 5904 | 11 | — | 0110-giac-2.js |
| boxText | 5916 | 5 | — | 0110-giac-2.js |
| isName | 5921 | 1 | — | 0110-giac-2.js |
| asUnknown | 5924 | 5 | — | 0110-giac-2.js |
| formUnknown | 5932 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5934 | 9 | — | 0110-giac-2.js |
| formVar | 5944 | 5 | — | 0110-giac-2.js |
| formValue | 5949 | 10 | — | 0110-giac-2.js |
| eqNames | 5960 | 4 | — | 0110-giac-2.js |
| countEq | 5964 | 1 | — | 0110-giac-2.js |
| formProblems | 5966 | 36 | — | 0110-giac-2.js |
| formMissing | 6003 | 9 | — | 0110-giac-2.js |
| openForm | 6013 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6136 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6198 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6222 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6272 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6276 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6311 | 7 | — | 0110-giac-2.js |
| showCellPos | 6318 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6323 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6351 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6361 | 1 | — | 0110-giac-2.js |
| buildEquations | 6362 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6396 | 2 | — | 0110-giac-2.js |
| removeEquation | 6398 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6409 | 6 | — | 0110-giac-2.js |
| eqSide | 6416 | 5 | — | 0110-giac-2.js |
| solveExpr | 6421 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6435 | 4 | — | 0110-giac-2.js |
| closeForm | 6439 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6451 | 4 | — | 0110-giac-2.js |
| focusBox | 6458 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6467 | 11 | — | 0110-giac-2.js |
| formEnter | 6481 | 17 | — | 0110-giac-2.js |
| formChanged | 6498 | 67 | — | 0110-giac-2.js |
| revealResult | 6569 | 14 | — | 0110-giac-2.js |
| formInsert | 6584 | 17 | — | 0110-giac-2.js |
| formCalculate | 6601 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6634 | 8 | — | 0110-giac-2.js |
| formRestore | 6642 | 8 | — | 0110-giac-2.js |
| formRemember | 6651 | 19 | — | 0110-giac-2.js |
| keepDraft | 6673 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6678 | 5 | — | 0110-giac-2.js |
| formStep | 6684 | 14 | — | 0110-giac-2.js |
| formClear | 6698 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6709 | 23 | — | 0110-giac-2.js |
| matrixCells | 6733 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6743 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6756 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6773 | 11 | — | 0110-giac-2.js |
| pasteValue | 6786 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6794 | 10 | — | 0110-giac-2.js |
| pastedValues | 6805 | 12 | — | 0110-giac-2.js |
| pasteText | 6819 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6825 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6892 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6901 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6930 | 27 | — | 0110-giac-2.js |
| parseBlock | 6957 | 17 | — | 0110-giac-2.js |
| formPaste | 6974 | 42 | — | 0110-giac-2.js |
| splitTop | 7018 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7029 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7072 | 8 | — | 0110-giac-2.js |
| hasX | 7086 | 1 | — | 0110-giac-2.js |
| hasVar | 7087 | 1 | — | 0110-giac-2.js |
| r6 | 7088 | 1 | — | 0110-giac-2.js |
| eqVars | 7089 | 4 | — | 0110-giac-2.js |
| formGraphable | 7093 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7113 | 11 | — | 0110-giac-2.js |
| around | 7124 | 1 | — | 0110-giac-2.js |
| pairText | 7125 | 1 | — | 0110-giac-2.js |
| formGraph | 7126 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7210 | 11 | — | 0120-giac-3.js |
| plotSystem | 7222 | 15 | — | 0120-giac-3.js |
| matrixRows | 7248 | 15 | — | 0120-giac-3.js |
| graphRoute | 7263 | 32 | — | 0120-giac-3.js |
| graphOf | 7295 | 23 | — | 0120-giac-3.js |
| graphLabel | 7319 | 2 | — | 0120-giac-3.js |
| plottable | 7326 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7335 | 1 | — | 0120-giac-3.js |
| beforeClose | 7337 | 4 | — | 0120-giac-3.js |
| selectBox | 7343 | 17 | — | 0120-giac-3.js |
| firstPart | 7362 | 5 | — | 0120-giac-3.js |
| referenceParts | 7380 | 1 | — | 0120-giac-3.js |
| referenceText | 7381 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7382 | 1 | — | 0120-giac-3.js |
| lineRefs | 7384 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7385 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7407 | 16 | — | 0120-giac-3.js |
| rowValue | 7453 | 7 | — | 0120-giac-3.js |
| insertText | 7463 | 7 | — | 0120-giac-3.js |
| wrapValue | 7470 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7484 | 7 | — | 0120-giac-3.js |
| roundHowText | 7492 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7498 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7523 | 4 | — | 0120-giac-3.js |
| halfUlp | 7528 | 5 | — | 0120-giac-3.js |
| keptValue | 7540 | 7 | — | 0120-giac-3.js |
| applyUnc | 7549 | 10 | — | 0120-giac-3.js |
| settlePM | 7563 | 1 | — | 0120-giac-3.js |
| settleUnc | 7568 | 21 | — | 0120-giac-3.js |
| pmRight | 7607 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7608 | 1 | — | 0120-giac-3.js |
| lossKind | 7609 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7624 | 1 | — | 0120-giac-3.js |
| lossFound | 7627 | 17 | — | 0120-giac-3.js |
| settleLoss | 7646 | 31 | — | 0120-giac-3.js |
| lossPreview | 7679 | 6 | — | 0120-giac-3.js |
| decParts | 7687 | 6 | — | 0120-giac-3.js |
| sigDigits | 7694 | 1 | — | 0120-giac-3.js |
| roundSig | 7696 | 12 | — | 0120-giac-3.js |
| decAgree | 7709 | 7 | — | 0120-giac-3.js |
| curPrecision | 7717 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7721 | 1 | — | 0120-giac-3.js |
| ansBack | 7737 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7755 | 1 | — | 0120-giac-3.js |
| bigGet | 7761 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7764 | 1 | — | 0120-giac-3.js |
| bigTried | 7765 | 1 | — | 0120-giac-3.js |
| hpGet | 7766 | 1 | — | 0120-giac-3.js |
| selUnc | 7770 | 5 | — | 0120-giac-3.js |
| lineUsable | 7776 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7778 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7782 | 5 | — | 0120-giac-3.js |
| refApprox | 7788 | 12 | — | 0120-giac-3.js |
| refineRefs | 7804 | 31 | — | 0120-giac-3.js |
| askExact | 7841 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7848 | 10 | — | 0120-giac-3.js |
| knowSure | 7860 | 17 | — | 0120-giac-3.js |
| sureRefs | 7878 | 1 | — | 0120-giac-3.js |
| lineAgain | 7884 | 1 | — | 0120-giac-3.js |
| bigExact | 7885 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7927 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7939 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7945 | 4 | — | 0120-giac-3.js |
| insertResult | 7950 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7988 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7997 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7999 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8005 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8006 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8014 | 1 | — | 0120-giac-3.js |
| renderHistory | 8022 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8061 | 4 | — | 0120-giac-3.js |
| drawOlder | 8065 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8080 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8084 | 12 | — | 0120-giac-3.js |
| historyItem | 8097 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8160 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8186 | 16 | — | 0120-giac-3.js |
| oneItems | 8208 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8209 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8210 | 11 | — | 0120-giac-3.js |
| oneLines | 8221 | 14 | — | 0120-giac-3.js |
| edgeFade | 8237 | 6 | — | 0120-giac-3.js |
| fadeSel | 8247 | 1 | — | 0120-giac-3.js |
| fadesIn | 8248 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8261 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8270 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8296 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8347 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8348 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8356 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8390 | 92 | — | 0120-giac-3.js |
| functionOfX | 8485 | 8 | — | 0120-giac-3.js |
| outerParens | 8494 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8513 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8572 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8582 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8592 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8605 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8609 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8621 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8634 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8637 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8657 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8663 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8664 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8671 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8700 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8701 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8705 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8725 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8838 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8885 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9074 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9139 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9171 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9192 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10304 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10316 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10339 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10342 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10346 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10367 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10368 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10380 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10391 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10453 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10492 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10621 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10663 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10670 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10671 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10684 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10685 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10686 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10692 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10718 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10726 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10792 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10834 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10843 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10852 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10861 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10871 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10885 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10901 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10906 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10918 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10919 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10920 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10922 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10925 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10932 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10944 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10945 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10947 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10956 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10959 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10970 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10971 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10988 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11004 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11019 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11033 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11034 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11036 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11083 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11101 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11109 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11130 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11131 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11142 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11155 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11189 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11203 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11357 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11366 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11384 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11393 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11414 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11420 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11441 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11447 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11457 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11472 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11504 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11509 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11548 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11577 | 17 | — | 0150-a-line-of-the.js |
| panel | 11596 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11641 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11708 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11716 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11737 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11742 | 14 | — | 0160-examples.js |
| runStarter | 11756 | 6 | nextOpts | 0160-examples.js |
| useExample | 11906 | 5 | — | 0160-examples.js |
| openExamples | 11911 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11945 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11980 | 7 | — | 0170-catalogs.js |
| catName | 12024 | 1 | — | 0170-catalogs.js |
| openCatalog | 12143 | 73 | — | 0170-catalogs.js |
| catalogRow | 12216 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12249 | 11 | — | 0170-catalogs.js |
| useItem | 12260 | 5 | — | 0170-catalogs.js |
| unitText | 12302 | 5 | — | 0170-catalogs.js |
| loadSugData | 12307 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12314 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12342 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12358 | 15 | — | 0170-catalogs.js |
| unitsIn | 12375 | 14 | — | 0170-catalogs.js |
| unitNote | 12389 | 1 | — | 0170-catalogs.js |
| conversionChips | 12391 | 13 | — | 0170-catalogs.js |
| nameChips | 12406 | 40 | — | 0170-catalogs.js |
| unitCategory | 12447 | 4 | — | 0170-catalogs.js |
| showSuggest | 12451 | 11 | — | 0170-catalogs.js |
| applySuggest | 12463 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12484 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12526 | 62 | — | 0170-catalogs.js |
| argContext | 12593 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12611 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12647 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12675 | 1 | — | 0180-plot.js |
| topParts | 12677 | 12 | — | 0180-plot.js |
| topEquals | 12690 | 9 | — | 0180-plot.js |
| lineItems | 12702 | 28 | — | 0180-plot.js |
| equal2dKey | 12734 | 1 | — | 0180-plot.js |
| equal2dFor | 12735 | 9 | — | 0180-plot.js |
| plotItems | 12744 | 7 | — | 0180-plot.js |
| itemDefines | 12754 | 1 | — | 0180-plot.js |
| boxKind | 12768 | 1 | — | 0180-plot.js |
| tRange | 12770 | 1 | — | 0180-plot.js |
| sampleCurve | 12772 | 27 | — | 0180-plot.js |
| marchCells | 12801 | 48 | — | 0180-plot.js |
| gridAxis | 12849 | 1 | — | 0180-plot.js |
| computeImplicit | 12851 | 50 | — | 0180-plot.js |
| implicitWindow | 12902 | 8 | — | 0180-plot.js |
| shownExpr | 12913 | 1 | — | 0180-plot.js |
| setItems | 12914 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12955 | 1 | — | 0190-sliders.js |
| sliderLetters | 12957 | 13 | — | 0190-sliders.js |
| withSliders | 12971 | 4 | — | 0190-sliders.js |
| sliderOf | 12978 | 9 | — | 0190-sliders.js |
| sliderSet | 12987 | 5 | — | 0190-sliders.js |
| sliderValues | 12992 | 5 | — | 0190-sliders.js |
| sliderShown | 12997 | 1 | — | 0190-sliders.js |
| sliderBox | 13000 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13126 | 22 | — | 0190-sliders.js |
| sliderGif | 13150 | 39 | — | 0190-sliders.js |
| frameWithBand | 13190 | 12 | — | 0190-sliders.js |
| closedCurve | 13204 | 6 | — | 0190-sliders.js |
| selfCrossings | 13216 | 35 | — | 0190-sliders.js |
| crossesItself | 13251 | 38 | — | 0190-sliders.js |
| overlapShare | 13292 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13328 | 1 | — | 0190-sliders.js |
| curveValue | 13329 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13345 | 23 | — | 0190-sliders.js |
| computeCurves | 13368 | 12 | — | 0190-sliders.js |
| curvesBox | 13381 | 8 | — | 0190-sliders.js |
| drawCurves | 13389 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13409 | 10 | — | 0190-sliders.js |
| openPlot | 13419 | 200 | — | 0190-sliders.js |
| openPlotWith | 13627 | 30 | — | 0190-sliders.js |
| askEngine | 13663 | 4 | — | 0190-sliders.js |
| numValue | 13671 | 4 | — | 0190-sliders.js |
| exactText | 13676 | 4 | — | 0190-sliders.js |
| applyPending | 13681 | 45 | — | 0190-sliders.js |
| compute | 13726 | 93 | — | 0190-sliders.js |
| autoView | 13819 | 50 | — | 0190-sliders.js |
| ctlRoom | 13870 | 4 | — | 0190-sliders.js |
| withoutRoom | 13875 | 5 | — | 0190-sliders.js |
| gifRoom | 13881 | 5 | — | 0190-sliders.js |
| niceStep | 13886 | 6 | — | 0190-sliders.js |
| engineNum | 13893 | 3 | — | 0190-sliders.js |
| fmt | 13897 | 7 | — | 0190-sliders.js |
| gridValues | 13906 | 8 | — | 0190-sliders.js |
| viewOk | 13915 | 4 | — | 0190-sliders.js |
| draw | 13919 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14030 | 27 | — | 0190-sliders.js |
| shortValue | 14059 | 10 | — | 0190-sliders.js |
| zoom | 14069 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14100 | 134 | — | 0190-sliders.js |
| showPoint | 14234 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14260 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14309 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14310 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14315 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14331 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14335 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14336 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14351 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14380 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14390 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14411 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14468 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14470 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14479 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14490 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14501 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14512 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14537 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14552 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14573 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14587 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14606 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14624 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14626 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14639 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14666 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14668 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14673 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14694 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14696 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14715 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14738 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14744 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14752 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14771 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14802 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14814 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14827 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14829 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14834 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14840 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14841 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14843 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14844 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14851 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14869 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14896 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14964 | 56 | — | 0230-area.js |
| syncAreaBox | 15021 | 8 | — | 0230-area.js |
| setAreaOpen | 15031 | 11 | — | 0230-area.js |
| revToggled | 15044 | 11 | — | 0230-area.js |
| revFailed | 15063 | 6 | — | 0230-area.js |
| revLit | 15069 | 1 | — | 0230-area.js |
| revTo3d | 15070 | 25 | — | 0230-area.js |
| revHint | 15097 | 13 | — | 0230-area.js |
| revReady | 15112 | 7 | — | 0230-area.js |
| buildShapes | 15123 | 27 | — | 0230-area.js |
| buildShapes2d | 15150 | 1 | — | 0230-area.js |
| drawShape2d | 15153 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15164 | 19 | — | 0230-area.js |
| areaG | 15183 | 1 | — | 0230-area.js |
| areaTyped | 15187 | 1 | — | 0230-area.js |
| areaPairChanged | 15188 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15258 | 16 | — | 0230-area.js |
| findCrossings | 15278 | 34 | — | 0230-area.js |
| crossingsOver | 15315 | 12 | — | 0230-area.js |
| niceNumber | 15329 | 14 | — | 0230-area.js |
| short | 15343 | 1 | — | 0230-area.js |
| numberPart | 15345 | 4 | — | 0230-area.js |
| splitRoots | 15350 | 8 | — | 0230-area.js |
| computeArea | 15361 | 10 | — | 0230-area.js |
| areaKey | 15372 | 4 | — | 0230-area.js |
| showAreaMode | 15376 | 7 | — | 0230-area.js |
| setAreaMode | 15383 | 11 | — | 0230-area.js |
| revealArea | 15395 | 9 | — | 0230-area.js |
| computeAreaOnly | 15405 | 75 | — | 0230-area.js |
| seriesY | 15482 | 11 | — | 0230-area.js |
| drawArea | 15493 | 88 | — | 0230-area.js |
| fmtK | 15582 | 5 | — | 0230-area.js |
| revState | 15588 | 4 | — | 0230-area.js |
| revUndoable | 15592 | 12 | — | 0230-area.js |
| revRestore | 15604 | 7 | — | 0230-area.js |
| revOpen | 15612 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15631 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15632 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15634 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15639 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15651 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15654 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15668 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15702 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15709 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15717 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15737 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15747 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15751 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15806 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15808 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15946 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15973 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16054 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16198 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16230 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16243 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16259 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16260 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16262 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16274 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16287 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16294 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16298 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16309 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16515 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16532 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16698 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16716 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16719 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16743 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16763 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16770 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16795 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16808 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16874 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16988 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17023 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17036 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17066 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17088 | 1 | — | 0260-volume.js |
| shapeTo3d | 17090 | 7 | — | 0260-volume.js |
| buildVolume3d | 17097 | 143 | — | 0260-volume.js |
| volumeAuto | 17242 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17254 | 6 | — | 0260-volume.js |
| drawSphere | 17262 | 25 | — | 0260-volume.js |
| clearVolume | 17288 | 8 | — | 0260-volume.js |
| setVolumeShade | 17298 | 15 | — | 0260-volume.js |
| solidNow | 17321 | 7 | — | 0260-volume.js |
| showSolidValues | 17328 | 17 | — | 0260-volume.js |
| solidRefresh | 17346 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17351 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17358 | 30 | — | 0260-volume.js |
| volumeSetup | 17389 | 10 | — | 0260-volume.js |
| realRegion | 17409 | 10 | — | 0260-volume.js |
| findRealRegion | 17419 | 58 | — | 0260-volume.js |
| signChanges | 17478 | 9 | — | 0260-volume.js |
| polar | 17487 | 1 | — | 0260-volume.js |
| regionExpr | 17490 | 6 | — | 0260-volume.js |
| regionNumeric | 17498 | 10 | — | 0260-volume.js |
| regionDigits | 17509 | 1 | — | 0260-volume.js |
| regionExact | 17515 | 1 | — | 0260-volume.js |
| regionIntegral | 17518 | 9 | — | 0260-volume.js |
| aboutValue | 17528 | 1 | — | 0260-volume.js |
| computeVolume | 17531 | 32 | — | 0260-volume.js |
| encOffer | 17566 | 9 | — | 0260-volume.js |
| computeSurface | 17577 | 64 | — | 0260-volume.js |
| encD | 17664 | 1 | — | 0260-volume.js |
| encGrid | 17666 | 5 | — | 0260-volume.js |
| encParts | 17672 | 22 | — | 0260-volume.js |
| encEdge | 17696 | 14 | — | 0260-volume.js |
| nearSimples | 17711 | 12 | — | 0260-volume.js |
| nearSimple | 17723 | 1 | — | 0260-volume.js |
| shiftSq | 17725 | 1 | — | 0260-volume.js |
| encValues | 17727 | 1 | — | 0260-volume.js |
| encRound | 17729 | 39 | — | 0260-volume.js |
| encRect | 17770 | 33 | — | 0260-volume.js |
| encSum | 17805 | 28 | — | 0260-volume.js |
| encNumeric | 17835 | 6 | — | 0260-volume.js |
| encText | 17842 | 12 | — | 0260-volume.js |
| encExpr | 17856 | 13 | — | 0260-volume.js |
| encIntegral | 17871 | 20 | — | 0260-volume.js |
| encRegion | 17894 | 34 | — | 0260-volume.js |
| computeEnclosed | 17929 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18019 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18020 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18033 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18045 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18066 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18068 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18167 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18239 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18256 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18256 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18258 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18265 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18280 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18288 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18294 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18328 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18338 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18350 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18434 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18440 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18449 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18522 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18524 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18533 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18558 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18589 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18655 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18675 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18688 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18699 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18700 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18706 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18756 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18757 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18763 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18787 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18796 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18827 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18834 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18837 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18844 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18862 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18866 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18889 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18896 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18901 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18902 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19085 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19098 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19148 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19156 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19172 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19206 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19224 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19225 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19232 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19238 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19250 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19255 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19270 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19289 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19310 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19360 | 10 | — | 0290-3d-plot-1.js |
| labText | 19371 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19374 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19375 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19386 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19401 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19406 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19425 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19440 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19469 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19471 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19473 | 1 | — | 0290-3d-plot-1.js |
| digits | 19475 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19485 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19489 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19496 | 29 | — | 0290-3d-plot-1.js |
| digText | 19526 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19535 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19537 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19539 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19543 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19555 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19635 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19644 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19660 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19667 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19836 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19863 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19892 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19913 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19925 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19938 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19951 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20011 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20014 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20043 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20121 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20152 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20194 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20240 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20247 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20253 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20262 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20267 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20273 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20274 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20275 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20279 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20280 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20281 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20289 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20341 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20365 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20422 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20452 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20483 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20507 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20514 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20569 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20576 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20787 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20806 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20849 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20852 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20853 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20855 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20859 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20865 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20980 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21029 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21049 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21184 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21197 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21254 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21375 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21540 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21583 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21783 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21804 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21806 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21817 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21836 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21867 | 1 | — | 0310-3d-plot-3.js |
| pp | 21869 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21872 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21879 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21889 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21896 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21934 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21974 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21982 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21989 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22019 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22021 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22028 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22045 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22059 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22134 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22249 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22319 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22348 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22401 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22426 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22485 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22497 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22749 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22753 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23536 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23549 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23570 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23601 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23821 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23822 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23824 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23836 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23840 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23846 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23858 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23871 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23904 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23918 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23938 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23961 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23985 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24006 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24021 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24041 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24066 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24076 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24099 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24112 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24138 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24668 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24674 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24676 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24695 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24753 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24757 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24763 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24771 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24783 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24986 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24989 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24992 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24993 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24994 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25020 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25027 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25039 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25048 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25068 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25091 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25097 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25101 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25120 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25158 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25202 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25236 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25238 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25239 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25245 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25247 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25259 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25272 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25284 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25295 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25314 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25327 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25349 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25356 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25368 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25373 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25418 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25446 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25461 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25498 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25566 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25779 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25804 | 14 | — | 0380-user-definitions.js |
| noteNames | 25819 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25835 | 26 | — | 0380-user-definitions.js |
| renameDef | 25865 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25874 | 1 | — | 0380-user-definitions.js |
| openDefs | 25875 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26022 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26030 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26049 | 9 | — | 0390-exchange-rates.js |
| openRates | 26058 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26092 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26102 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26103 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26112 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26123 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26133 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26177 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26198 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26210 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26223 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26236 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26237 | 28 | — | 0400-history-search-selection.js |
| selKey | 26270 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26271 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26295 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26320 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26328 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26356 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26364 | 12 | — | 0400-history-search-selection.js |
| selMore | 26376 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26449 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26454 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26466 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26467 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26483 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26492 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26517 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26542 | 12 | — | 0410-memory-keys.js |
| showMemory | 26554 | 6 | — | 0410-memory-keys.js |
| memOp | 26566 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26583 | 3 | — | 0410-memory-keys.js |
| memAdd | 26586 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26636 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26653 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26663 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26669 | 5 | — | 0420-what-is-new.js |
| closeNews | 26676 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26677 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26722 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26745 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26746 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26749 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26760 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26762 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26791 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26801 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26806 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26815 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26865 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26867 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26883 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26892 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26901 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26919 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26941 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26959 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26968 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26985 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26988 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26994 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27003 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27013 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27024 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27048 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27069 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27070 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27084 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27090 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27096 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27111 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27215 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27222 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27250 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27256 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27265 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27272 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27281 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27286 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27291 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27292 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27293 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27302 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27307 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27318 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27325 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27349 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27352 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27369 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27400 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27407 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27410 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27413 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27417 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27428 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27447 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27666 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27684 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27686 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27694 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27697 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27706 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27713 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27720 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27748 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27749 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27753 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27765 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27779 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27841 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27874 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27963 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27976 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28009 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28072 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28074 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28110 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28137 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28141 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28143 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28156 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28170 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28231 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28241 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28251 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28354 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28429 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28479 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28552 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28592 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28597 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28603 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28661 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28668 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28670 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28691 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28692 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28694 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28697 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28698 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28744 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28759 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28763 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28769 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28775 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28821 | 1 | — | 0450-conversion.js |
| fuelFrom | 28822 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28825 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28844 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28846 | 5 | — | 0460-statistics-1.js |
| statNum | 28852 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28867 | 5 | — | 0460-statistics-1.js |
| statVal | 28876 | 4 | — | 0460-statistics-1.js |
| statPlain | 28888 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28899 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28911 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28923 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28936 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28943 | 4 | — | 0460-statistics-1.js |
| statMedian | 28953 | 1 | — | 0460-statistics-1.js |
| statSum | 28957 | 5 | — | 0460-statistics-1.js |
| statOne | 28963 | 17 | — | 0460-statistics-1.js |
| allSame | 28983 | 1 | — | 0460-statistics-1.js |
| statLine | 28986 | 17 | — | 0460-statistics-1.js |
| statR2 | 29005 | 10 | — | 0460-statistics-1.js |
| statModels | 29016 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29135 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29145 | 14 | — | 0460-statistics-1.js |
| slipKey | 29187 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29189 | 155 | — | 0460-statistics-1.js |
| importDecode | 29359 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29376 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29397 | 7 | — | 0460-statistics-1.js |
| importParse | 29405 | 33 | — | 0460-statistics-1.js |
| importFailText | 29438 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29449 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29464 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29539 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29563 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29569 | 2 | — | 0460-statistics-1.js |
| noteWord | 29573 | 1 | — | 0460-statistics-1.js |
| noteUses | 29575 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29589 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30265 | 9 | — | 0460-statistics-1.js |
| DISTS | 30275 | 7 | — | 0460-statistics-1.js |
| distCheck | 30284 | 7 | — | 0460-statistics-1.js |
| distPdf | 30292 | 14 | — | 0460-statistics-1.js |
| distMoments | 30327 | 7 | — | 0470-statistics-2.js |
| distRange | 30334 | 8 | — | 0470-statistics-2.js |
| distExpr | 30348 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30365 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30408 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30436 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30452 | 8 | — | 0470-statistics-2.js |
| tickNum | 30460 | 1 | — | 0470-statistics-2.js |
| binStep | 30464 | 10 | — | 0470-statistics-2.js |
| statPoly | 30475 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30496 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30498 | 1 | — | 0470-statistics-2.js |
| statsNow | 30504 | 1 | — | 0470-statistics-2.js |
| statsWith | 30511 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30523 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30546 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30560 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31298 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31675 | 1 | — | 0480-tools-1.js |
| toolMatches | 31676 | 6 | — | 0480-tools-1.js |
| toolTexts | 31687 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31700 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31709 | 4 | — | 0480-tools-1.js |
| toolMoment | 31718 | 1 | — | 0480-tools-1.js |
| toolCopy | 31719 | 1 | — | 0480-tools-1.js |
| toolKeep | 31720 | 1 | — | 0480-tools-1.js |
| toolMemo | 31722 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31723 | 1 | — | 0480-tools-1.js |
| itApi | 31724 | 8 | — | 0480-tools-1.js |
| loadCAD | 31733 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31739 | 4 | — | 0480-tools-1.js |
| cadApi | 31743 | 12 | — | 0480-tools-1.js |
| openCAD | 31755 | 4 | — | 0480-tools-1.js |
| pickCad | 31761 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31786 | 8 | — | 0480-tools-1.js |
| cadArrived | 31794 | 26 | — | 0480-tools-1.js |
| loadAR | 31821 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31824 | 4 | — | 0480-tools-1.js |
| arApi | 31830 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31837 | 3 | — | 0480-tools-1.js |
| loadTech | 31843 | 4 | — | 0480-tools-1.js |
| jsonOf | 31847 | 1 | — | 0480-tools-1.js |
| techApi | 31848 | 23 | — | 0480-tools-1.js |
| openTech | 31871 | 3 | — | 0480-tools-1.js |
| addToolLine | 31876 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31890 | 1 | — | 0480-tools-1.js |
| itKindOf | 31895 | 15 | — | 0480-tools-1.js |
| itWork | 31910 | 4 | — | 0480-tools-1.js |
| itPreview | 31915 | 8 | — | 0480-tools-1.js |
| itCommit | 31924 | 8 | — | 0480-tools-1.js |
| updateItBand | 31935 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31951 | 3 | — | 0480-tools-1.js |
| useTool | 31954 | 11 | — | 0480-tools-1.js |
| toolRow | 31965 | 5 | — | 0480-tools-1.js |
| openTools | 31970 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32036 | 2 | — | 0480-tools-1.js |
| PV | 32039 | 23 | — | 0480-tools-1.js |
| PHYS | 32064 | 144 | — | 0480-tools-1.js |
| sigDigits | 32209 | 8 | — | 0480-tools-1.js |
| sigRound | 32219 | 13 | — | 0480-tools-1.js |
| unitShow | 32233 | 1 | — | 0480-tools-1.js |
| supNum | 32234 | 1 | — | 0480-tools-1.js |
| unitDim | 32237 | 8 | — | 0480-tools-1.js |
| physValue | 32247 | 11 | — | 0480-tools-1.js |
| physParse | 32259 | 6 | — | 0480-tools-1.js |
| physSolve | 32266 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32306 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32507 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32508 | 1 | — | 0480-tools-1.js |
| prRng | 32511 | 5 | — | 0480-tools-1.js |
| prGcd | 32516 | 1 | — | 0480-tools-1.js |
| prQ | 32517 | 1 | — | 0480-tools-1.js |
| prQtext | 32518 | 1 | — | 0480-tools-1.js |
| prPoly | 32521 | 9 | — | 0480-tools-1.js |
| prMake | 32531 | 75 | — | 0480-tools-1.js |
| prSteps | 32607 | 1 | — | 0480-tools-1.js |
| prAsk | 32608 | 6 | — | 0480-tools-1.js |
| prAnswer | 32615 | 8 | — | 0480-tools-1.js |
| prParts | 32624 | 7 | — | 0480-tools-1.js |
| prJudge | 32632 | 23 | — | 0480-tools-1.js |
| prHint | 32656 | 11 | — | 0480-tools-1.js |
| prRedo | 32667 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32668 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32669 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32673 | 2 | — | 0480-tools-1.js |
| prIsIT | 32675 | 1 | — | 0480-tools-1.js |
| prSub | 32676 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32677 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32678 | 76 | — | 0480-tools-1.js |
| prAskIT | 32754 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32780 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32792 | 18 | — | 0480-tools-1.js |
| prHintIT | 32811 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32839 | 32 | — | 0480-tools-1.js |
| itGoName | 32987 | 6 | — | 0490-tools-2.js |
| itGo | 32993 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32998 | 23 | — | 0490-tools-2.js |
| openITIndex | 33021 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33035 | 13 | — | 0490-tools-2.js |
| prPrint | 33048 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33058 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33168 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33252 | 1 | — | 0490-tools-2.js |
| cardOf | 33261 | 1 | — | 0490-tools-2.js |
| levelName | 33262 | 1 | — | 0490-tools-2.js |
| openLearn | 33263 | 30 | — | 0490-tools-2.js |
| cardGraph | 33294 | 34 | — | 0490-tools-2.js |
| cardExample | 33332 | 18 | — | 0490-tools-2.js |
| cardSection | 33350 | 1 | — | 0490-tools-2.js |
| symLearned | 33367 | 1 | — | 0490-tools-2.js |
| symDictInto | 33368 | 26 | — | 0490-tools-2.js |
| symExample | 33398 | 7 | — | 0490-tools-2.js |
| symSlider | 33406 | 25 | — | 0490-tools-2.js |
| openSymCard | 33432 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33459 | 33 | — | 0490-tools-2.js |
| openCard | 33493 | 34 | — | 0490-tools-2.js |
| autoArgs | 33528 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33538 | 27 | — | 0490-tools-2.js |
| keyWhere | 33569 | 8 | — | 0490-tools-2.js |
| howShown | 33577 | 1 | — | 0490-tools-2.js |
| howGo | 33578 | 1 | — | 0490-tools-2.js |
| howRow | 33579 | 9 | — | 0490-tools-2.js |
| cardForLine | 33589 | 24 | — | 0490-tools-2.js |
| cardKeys | 33614 | 1 | — | 0490-tools-2.js |
| cardHow | 33619 | 7 | — | 0490-tools-2.js |
| lsE | 33627 | 1 | — | 0490-tools-2.js |
| lsS | 33628 | 1 | — | 0490-tools-2.js |
| lessonFill | 33639 | 10 | — | 0490-tools-2.js |
| prHow | 33650 | 1 | — | 0490-tools-2.js |
| unitSheet | 33653 | 10 | — | 0490-tools-2.js |
| newestLine | 33666 | 1 | — | 0490-tools-2.js |
| openToolId | 33667 | 1 | — | 0490-tools-2.js |
| open3dTry | 33668 | 7 | — | 0490-tools-2.js |
| needLine | 33675 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33676 | 36 | — | 0490-tools-2.js |
| openAppCard | 33712 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33731 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33736 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33744 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33756 | 8 | — | 0500-lists.js |
| openLists | 33764 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33774 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33840 | 2 | — | 0510-result-actions.js |
| copyActs | 33842 | 1 | — | 0510-result-actions.js |
| valueSheet | 33843 | 6 | — | 0510-result-actions.js |
| resultSheet | 33857 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33870 | 7 | — | 0510-result-actions.js |
| keepResult | 33884 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34057 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34262 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34299 | 10 | — | 0520-settings.js |
| fitBar | 34315 | 8 | — | 0520-settings.js |
| fitEntry | 34333 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34349 | 10 | — | 0520-settings.js |
| precisionSheet | 34360 | 14 | — | 0520-settings.js |
| cycle | 34374 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34400 | 5 | — | 0530-about.js |
| shareApp | 34406 | 6 | — | 0530-about.js |
| sendFeedback | 34414 | 9 | — | 0530-about.js |
| openAbout | 34423 | 51 | — | 0530-about.js |
| loadLicenses | 34475 | 10 | — | 0530-about.js |
| openLicenses | 34485 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34515 | 1 | — | 0540-pro.js |
| proPrompt | 34521 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34558 | 5 | — | 0540-pro.js |
| openTerms | 34566 | 1 | — | 0540-pro.js |
| cautionLine | 34572 | 4 | — | 0540-pro.js |
| joinSentences | 34577 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34582 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34594 | 1 | — | 0540-pro.js |
| PRO_LINE | 34596 | 24 | — | 0540-pro.js |
| PRO_INFO | 34621 | 32 | — | 0540-pro.js |
| proFeatures | 34657 | 7 | — | 0540-pro.js |
| proIco | 34687 | 6 | — | 0540-pro.js |
| freeFeatures | 34694 | 6 | — | 0540-pro.js |
| openPro | 34700 | 7 | — | 0540-pro.js |
| proStrip | 34711 | 18 | — | 0540-pro.js |
| fillPro | 34729 | 78 | — | 0540-pro.js |
| buyPro | 34807 | 4 | — | 0540-pro.js |
| restorePro | 34811 | 5 | — | 0540-pro.js |
| proChanged | 34817 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34833 | 30 | — | 0550-export.js |
| plainNumber | 34868 | 4 | — | 0550-export.js |
| clearHistImport | 34880 | 4 | histImport | 0550-export.js |
| importHistory | 34884 | 6 | histImport | 0550-export.js |
| csvContext | 34905 | 6 | — | 0550-export.js |
| readContext | 34911 | 13 | — | 0550-export.js |
| mapSnapshot | 34924 | 1 | — | 0550-export.js |
| fitFormOk | 34929 | 1 | — | 0550-export.js |
| histArith | 34935 | 28 | — | 0550-export.js |
| histValueOk | 34963 | 1 | — | 0550-export.js |
| histDec | 34971 | 1 | — | 0550-export.js |
| histKindCell | 34979 | 1 | — | 0550-export.js |
| histValueCell | 34986 | 1 | — | 0550-export.js |
| histSolFits | 34989 | 9 | — | 0550-export.js |
| histValueFits | 35001 | 21 | — | 0550-export.js |
| histToolFromFile | 35026 | 15 | — | 0550-export.js |
| histKeyExpr | 35042 | 1 | — | 0550-export.js |
| histFromComma | 35044 | 7 | — | 0550-export.js |
| histFromFile | 35055 | 6 | — | 0550-export.js |
| histExprFromFile | 35064 | 4 | — | 0550-export.js |
| histMinute | 35070 | 1 | — | 0550-export.js |
| histFileSame | 35083 | 23 | — | 0550-export.js |
| histAnswerKey | 35109 | 6 | — | 0550-export.js |
| histSameLine | 35118 | 2 | — | 0550-export.js |
| renumberRead | 35124 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35139 | 6 | — | 0550-export.js |
| parseHistoryFile | 35146 | 91 | — | 0550-export.js |
| histCsvKey | 35262 | 1 | — | 0550-export.js |
| readHistoryFile | 35271 | 85 | histPinned | 0550-export.js |
| historyFileText | 35360 | 1 | — | 0550-export.js |
| exportHistory | 35363 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35394 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35399 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35407 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35417 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35423 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35432 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35450 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35480 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35503 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35510 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35545 | 7 | — | 0570-back-pause.js |
| resetKeys | 35556 | 5 | — | 0570-back-pause.js |
| resetSheet | 35561 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35586 | 12 | — | 0570-back-pause.js |
| undoReady | 35600 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35604 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35606 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35609 | 7 | — | 0570-back-pause.js |
| resetAll | 35616 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35646 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35655 | 23 | — | 0570-back-pause.js |
| defsOf | 35678 | 1 | — | 0570-back-pause.js |
| namesGone | 35680 | 10 | — | 0570-back-pause.js |
| putBackLater | 35693 | 7 | — | 0570-back-pause.js |
| lostSheet | 35702 | 10 | — | 0570-back-pause.js |
| resetUndo | 35712 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35773 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35782 | 4 | — | 0570-back-pause.js |
| plainObj | 35786 | 1 | — | 0570-back-pause.js |
| keptInner | 35788 | 1 | — | 0570-back-pause.js |
| nameOk | 35790 | 1 | — | 0570-back-pause.js |
| textOk | 35791 | 1 | — | 0570-back-pause.js |
| defVarOk | 35792 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35793 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35796 | 2 | — | 0570-back-pause.js |
| backupValue | 35799 | 56 | — | 0570-back-pause.js |
| backupCheck | 35858 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35907 | 4 | — | 0570-back-pause.js |
| utf8Size | 35932 | 10 | — | 0570-back-pause.js |
| megabytes | 35942 | 1 | — | 0570-back-pause.js |
| groupedInt | 35943 | 1 | — | 0570-back-pause.js |
| backupOver | 35945 | 35 | — | 0570-back-pause.js |
| backupData | 35981 | 24 | — | 0570-back-pause.js |
| backupExport | 36005 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36042 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36056 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36074 | 13 | — | 0570-back-pause.js |
| backupArrived | 36088 | 7 | — | 0570-back-pause.js |
| backupSheet | 36096 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36126 | 1 | — | 0570-back-pause.js |
| defineEach | 36128 | 12 | — | 0570-back-pause.js |
| backupApply | 36140 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36191 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36192 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36225 | 3 | — | 0580-boot.js |
| activeSkin | 36228 | 1 | — | 0580-boot.js |
| skinFace | 36230 | 6 | — | 0580-boot.js |
| openSettingAt | 36237 | 8 | — | 0580-boot.js |
| openThemes | 36246 | 5 | — | 0580-boot.js |
| closeSkinTip | 36256 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36257 | 21 | skinTip | 0580-boot.js |
| tellBars | 36281 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36291 | 7 | — | 0580-boot.js |
| addKeyHint | 36299 | 4 | — | 0580-boot.js |
| syncKeyHints | 36303 | 6 | — | 0580-boot.js |
| fitKeyHints | 36311 | 13 | — | 0580-boot.js |
| applyTheme | 36325 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36356 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36380 | 20 | — | 0580-boot.js |
| chooseLanguage | 36403 | 5 | — | 0580-boot.js |
| langAutoLabel | 36409 | 5 | — | 0580-boot.js |
| langAutoNote | 36414 | 1 | — | 0580-boot.js |
| setLanguage | 36415 | 25 | — | 0580-boot.js |
| boot | 36464 | 28 | — | 0580-boot.js |
| startupMark | 36497 | 8 | — | 0580-boot.js |
| startEngine | 36505 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
