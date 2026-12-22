# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,558、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22750 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30556 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29585 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24135 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22494 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5159 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27443 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25562 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34053 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16306 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13416 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21580 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24780 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32302 | 193 | tools | 0480-tools-1.js |
| openWhole | 8882 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18899 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20573 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31294 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19664 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16529 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21372 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29185 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11200 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25871 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32060 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17094 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16051 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15805 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14097 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21046 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11362 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27677 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10634 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26044 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8018 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26172 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29458 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12273 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36186 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5136 | 3 | 2 | commit, commitWork |
| stopping | 5136 | 3 | 2 | commit, commitWork |
| skinTip | 36251 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5136 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11733 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12273 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34873 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26887 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34386 | 3 | 1 | startEngine |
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
| compute | 13723 | 93 | — | 0190-sliders.js |
| autoView | 13816 | 50 | — | 0190-sliders.js |
| ctlRoom | 13867 | 4 | — | 0190-sliders.js |
| withoutRoom | 13872 | 5 | — | 0190-sliders.js |
| gifRoom | 13878 | 5 | — | 0190-sliders.js |
| niceStep | 13883 | 6 | — | 0190-sliders.js |
| engineNum | 13890 | 3 | — | 0190-sliders.js |
| fmt | 13894 | 7 | — | 0190-sliders.js |
| gridValues | 13903 | 8 | — | 0190-sliders.js |
| viewOk | 13912 | 4 | — | 0190-sliders.js |
| draw | 13916 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14027 | 27 | — | 0190-sliders.js |
| shortValue | 14056 | 10 | — | 0190-sliders.js |
| zoom | 14066 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14097 | 134 | — | 0190-sliders.js |
| showPoint | 14231 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14257 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14306 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14307 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14312 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14328 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14332 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14333 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14348 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14377 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14387 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14408 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14467 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14476 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14487 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14498 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14509 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14534 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14549 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14570 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14577 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14584 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14603 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14621 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14623 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14636 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14663 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14665 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14670 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14691 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14693 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14712 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14735 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14741 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14749 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14768 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14799 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14811 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14824 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14826 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14831 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14837 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14838 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14840 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14841 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14848 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14866 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14893 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14961 | 56 | — | 0230-area.js |
| syncAreaBox | 15018 | 8 | — | 0230-area.js |
| setAreaOpen | 15028 | 11 | — | 0230-area.js |
| revToggled | 15041 | 11 | — | 0230-area.js |
| revFailed | 15060 | 6 | — | 0230-area.js |
| revLit | 15066 | 1 | — | 0230-area.js |
| revTo3d | 15067 | 25 | — | 0230-area.js |
| revHint | 15094 | 13 | — | 0230-area.js |
| revReady | 15109 | 7 | — | 0230-area.js |
| buildShapes | 15120 | 27 | — | 0230-area.js |
| buildShapes2d | 15147 | 1 | — | 0230-area.js |
| drawShape2d | 15150 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15161 | 19 | — | 0230-area.js |
| areaG | 15180 | 1 | — | 0230-area.js |
| areaTyped | 15184 | 1 | — | 0230-area.js |
| areaPairChanged | 15185 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15255 | 16 | — | 0230-area.js |
| findCrossings | 15275 | 34 | — | 0230-area.js |
| crossingsOver | 15312 | 12 | — | 0230-area.js |
| niceNumber | 15326 | 14 | — | 0230-area.js |
| short | 15340 | 1 | — | 0230-area.js |
| numberPart | 15342 | 4 | — | 0230-area.js |
| splitRoots | 15347 | 8 | — | 0230-area.js |
| computeArea | 15358 | 10 | — | 0230-area.js |
| areaKey | 15369 | 4 | — | 0230-area.js |
| showAreaMode | 15373 | 7 | — | 0230-area.js |
| setAreaMode | 15380 | 11 | — | 0230-area.js |
| revealArea | 15392 | 9 | — | 0230-area.js |
| computeAreaOnly | 15402 | 75 | — | 0230-area.js |
| seriesY | 15479 | 11 | — | 0230-area.js |
| drawArea | 15490 | 88 | — | 0230-area.js |
| fmtK | 15579 | 5 | — | 0230-area.js |
| revState | 15585 | 4 | — | 0230-area.js |
| revUndoable | 15589 | 12 | — | 0230-area.js |
| revRestore | 15601 | 7 | — | 0230-area.js |
| revOpen | 15609 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15628 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15629 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15631 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15636 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15648 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15651 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15665 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15699 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15706 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15714 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15734 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15744 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15748 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15803 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15805 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15943 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15970 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16051 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16195 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16227 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16240 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16256 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16257 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16259 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16271 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16284 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16291 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16295 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16306 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16512 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16529 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16695 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16713 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16716 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16740 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16760 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16767 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16792 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16805 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16871 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16985 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17020 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17033 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17063 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17085 | 1 | — | 0260-volume.js |
| shapeTo3d | 17087 | 7 | — | 0260-volume.js |
| buildVolume3d | 17094 | 143 | — | 0260-volume.js |
| volumeAuto | 17239 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17251 | 6 | — | 0260-volume.js |
| drawSphere | 17259 | 25 | — | 0260-volume.js |
| clearVolume | 17285 | 8 | — | 0260-volume.js |
| setVolumeShade | 17295 | 15 | — | 0260-volume.js |
| solidNow | 17318 | 7 | — | 0260-volume.js |
| showSolidValues | 17325 | 17 | — | 0260-volume.js |
| solidRefresh | 17343 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17348 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17355 | 30 | — | 0260-volume.js |
| volumeSetup | 17386 | 10 | — | 0260-volume.js |
| realRegion | 17406 | 10 | — | 0260-volume.js |
| findRealRegion | 17416 | 58 | — | 0260-volume.js |
| signChanges | 17475 | 9 | — | 0260-volume.js |
| polar | 17484 | 1 | — | 0260-volume.js |
| regionExpr | 17487 | 6 | — | 0260-volume.js |
| regionNumeric | 17495 | 10 | — | 0260-volume.js |
| regionDigits | 17506 | 1 | — | 0260-volume.js |
| regionExact | 17512 | 1 | — | 0260-volume.js |
| regionIntegral | 17515 | 9 | — | 0260-volume.js |
| aboutValue | 17525 | 1 | — | 0260-volume.js |
| computeVolume | 17528 | 32 | — | 0260-volume.js |
| encOffer | 17563 | 9 | — | 0260-volume.js |
| computeSurface | 17574 | 64 | — | 0260-volume.js |
| encD | 17661 | 1 | — | 0260-volume.js |
| encGrid | 17663 | 5 | — | 0260-volume.js |
| encParts | 17669 | 22 | — | 0260-volume.js |
| encEdge | 17693 | 14 | — | 0260-volume.js |
| nearSimples | 17708 | 12 | — | 0260-volume.js |
| nearSimple | 17720 | 1 | — | 0260-volume.js |
| shiftSq | 17722 | 1 | — | 0260-volume.js |
| encValues | 17724 | 1 | — | 0260-volume.js |
| encRound | 17726 | 39 | — | 0260-volume.js |
| encRect | 17767 | 33 | — | 0260-volume.js |
| encSum | 17802 | 28 | — | 0260-volume.js |
| encNumeric | 17832 | 6 | — | 0260-volume.js |
| encText | 17839 | 12 | — | 0260-volume.js |
| encExpr | 17853 | 13 | — | 0260-volume.js |
| encIntegral | 17868 | 20 | — | 0260-volume.js |
| encRegion | 17891 | 34 | — | 0260-volume.js |
| computeEnclosed | 17926 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18016 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18017 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18030 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18042 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18063 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18065 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18164 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18236 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18253 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18253 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18255 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18262 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18277 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18285 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18291 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18325 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18335 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18347 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18431 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18437 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18446 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18519 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18521 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18530 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18555 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18586 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18652 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18672 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18685 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18696 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18697 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18703 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18753 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18754 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18760 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18784 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18793 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18824 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18831 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18834 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18841 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18859 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18863 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18886 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18893 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18898 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18899 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19082 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19095 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19145 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19153 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19169 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19203 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19221 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19222 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19229 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19235 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19247 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19252 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19267 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19286 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19307 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19357 | 10 | — | 0290-3d-plot-1.js |
| labText | 19368 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19371 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19372 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19383 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19398 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19403 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19422 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19437 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19466 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19468 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19470 | 1 | — | 0290-3d-plot-1.js |
| digits | 19472 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19482 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19486 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19493 | 29 | — | 0290-3d-plot-1.js |
| digText | 19523 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19532 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19534 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19536 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19540 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19552 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19632 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19641 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19657 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19664 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19833 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19860 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19889 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19910 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19922 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19935 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19948 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20008 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20011 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20040 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20118 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20149 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20191 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20237 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20244 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20250 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20259 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20264 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20270 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20271 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20272 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20276 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20277 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20278 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20286 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20338 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20362 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20419 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20449 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20480 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20504 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20511 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20566 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20573 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20784 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20803 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20846 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20849 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20850 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20852 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20856 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20862 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20977 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21026 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21046 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21181 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21194 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21251 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21372 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21537 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21580 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21780 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21801 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21803 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21814 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21833 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21864 | 1 | — | 0310-3d-plot-3.js |
| pp | 21866 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21869 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21876 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21886 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21893 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21931 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21971 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21979 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21986 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22016 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22018 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22025 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22042 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22056 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22131 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22246 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22316 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22345 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22398 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22423 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22482 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22494 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22746 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22750 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23533 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23546 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23567 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23598 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23818 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23819 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23821 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23830 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23831 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23836 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23837 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23843 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23855 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23868 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23901 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23915 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23935 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23958 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23982 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24003 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24018 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24038 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24063 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24073 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24096 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24109 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24135 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24665 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24671 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24673 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24692 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24750 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24754 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24760 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24768 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24780 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24982 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24985 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24988 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24989 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24990 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25016 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25023 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25035 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25044 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25064 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25087 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25093 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25097 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25116 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25154 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25198 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25232 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25234 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25235 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25241 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25243 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25255 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25268 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25280 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25291 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25310 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25323 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25345 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25352 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25364 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25369 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25414 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25442 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25457 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25494 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25562 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25775 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25800 | 14 | — | 0380-user-definitions.js |
| noteNames | 25815 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25831 | 26 | — | 0380-user-definitions.js |
| renameDef | 25861 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25870 | 1 | — | 0380-user-definitions.js |
| openDefs | 25871 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26018 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26026 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26045 | 9 | — | 0390-exchange-rates.js |
| openRates | 26054 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26088 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26098 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26099 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26108 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26119 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26129 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26173 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26194 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26206 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26219 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26232 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26233 | 28 | — | 0400-history-search-selection.js |
| selKey | 26266 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26267 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26291 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26316 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26324 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26352 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26360 | 12 | — | 0400-history-search-selection.js |
| selMore | 26372 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26445 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26450 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26462 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26463 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26479 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26488 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26513 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26538 | 12 | — | 0410-memory-keys.js |
| showMemory | 26550 | 6 | — | 0410-memory-keys.js |
| memOp | 26562 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26579 | 3 | — | 0410-memory-keys.js |
| memAdd | 26582 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26632 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26649 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26659 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26665 | 5 | — | 0420-what-is-new.js |
| closeNews | 26672 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26673 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26718 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26741 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26742 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26745 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26756 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26758 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26787 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26797 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26802 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26811 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26861 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26863 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26879 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26888 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26897 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26915 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26937 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26955 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26964 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26981 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26984 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26990 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26999 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27009 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27020 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27044 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27065 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27066 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27080 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27086 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27092 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27107 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27211 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27218 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27246 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27252 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27261 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27268 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27277 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27282 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27287 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27288 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27289 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27298 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27303 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27314 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27321 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27345 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27348 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27365 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27396 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27403 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27406 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27409 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27413 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27424 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27443 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27662 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27680 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27682 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27690 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27693 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27702 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27709 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27716 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27744 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27745 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27749 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27761 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27775 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27837 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27870 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27959 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27972 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28005 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28068 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28070 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28106 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28124 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28134 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28137 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28139 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28152 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28161 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28166 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28227 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28237 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28247 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28350 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28425 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28475 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28548 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28588 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28593 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28599 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28657 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28664 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28666 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28687 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28693 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28694 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28740 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28755 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28759 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28765 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28771 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28817 | 1 | — | 0450-conversion.js |
| fuelFrom | 28818 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28821 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28840 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28842 | 5 | — | 0460-statistics-1.js |
| statNum | 28848 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28863 | 5 | — | 0460-statistics-1.js |
| statVal | 28872 | 4 | — | 0460-statistics-1.js |
| statPlain | 28884 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28895 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28907 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28919 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28932 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28939 | 4 | — | 0460-statistics-1.js |
| statMedian | 28949 | 1 | — | 0460-statistics-1.js |
| statSum | 28953 | 5 | — | 0460-statistics-1.js |
| statOne | 28959 | 17 | — | 0460-statistics-1.js |
| allSame | 28979 | 1 | — | 0460-statistics-1.js |
| statLine | 28982 | 17 | — | 0460-statistics-1.js |
| statR2 | 29001 | 10 | — | 0460-statistics-1.js |
| statModels | 29012 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29131 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29141 | 14 | — | 0460-statistics-1.js |
| slipKey | 29183 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29185 | 155 | — | 0460-statistics-1.js |
| importDecode | 29355 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29372 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29393 | 7 | — | 0460-statistics-1.js |
| importParse | 29401 | 33 | — | 0460-statistics-1.js |
| importFailText | 29434 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29445 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29460 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29535 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29559 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29565 | 2 | — | 0460-statistics-1.js |
| noteWord | 29569 | 1 | — | 0460-statistics-1.js |
| noteUses | 29571 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29585 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30261 | 9 | — | 0460-statistics-1.js |
| DISTS | 30271 | 7 | — | 0460-statistics-1.js |
| distCheck | 30280 | 7 | — | 0460-statistics-1.js |
| distPdf | 30288 | 14 | — | 0460-statistics-1.js |
| distMoments | 30323 | 7 | — | 0470-statistics-2.js |
| distRange | 30330 | 8 | — | 0470-statistics-2.js |
| distExpr | 30344 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30361 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30404 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30432 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30448 | 8 | — | 0470-statistics-2.js |
| tickNum | 30456 | 1 | — | 0470-statistics-2.js |
| binStep | 30460 | 10 | — | 0470-statistics-2.js |
| statPoly | 30471 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30492 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30494 | 1 | — | 0470-statistics-2.js |
| statsNow | 30500 | 1 | — | 0470-statistics-2.js |
| statsWith | 30507 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30519 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30542 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30556 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31294 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31671 | 1 | — | 0480-tools-1.js |
| toolMatches | 31672 | 6 | — | 0480-tools-1.js |
| toolTexts | 31683 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31696 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31705 | 4 | — | 0480-tools-1.js |
| toolMoment | 31714 | 1 | — | 0480-tools-1.js |
| toolCopy | 31715 | 1 | — | 0480-tools-1.js |
| toolKeep | 31716 | 1 | — | 0480-tools-1.js |
| toolMemo | 31718 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31719 | 1 | — | 0480-tools-1.js |
| itApi | 31720 | 8 | — | 0480-tools-1.js |
| loadCAD | 31729 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31735 | 4 | — | 0480-tools-1.js |
| cadApi | 31739 | 12 | — | 0480-tools-1.js |
| openCAD | 31751 | 4 | — | 0480-tools-1.js |
| pickCad | 31757 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31782 | 8 | — | 0480-tools-1.js |
| cadArrived | 31790 | 26 | — | 0480-tools-1.js |
| loadAR | 31817 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31820 | 4 | — | 0480-tools-1.js |
| arApi | 31826 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31833 | 3 | — | 0480-tools-1.js |
| loadTech | 31839 | 4 | — | 0480-tools-1.js |
| jsonOf | 31843 | 1 | — | 0480-tools-1.js |
| techApi | 31844 | 23 | — | 0480-tools-1.js |
| openTech | 31867 | 3 | — | 0480-tools-1.js |
| addToolLine | 31872 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31886 | 1 | — | 0480-tools-1.js |
| itKindOf | 31891 | 15 | — | 0480-tools-1.js |
| itWork | 31906 | 4 | — | 0480-tools-1.js |
| itPreview | 31911 | 8 | — | 0480-tools-1.js |
| itCommit | 31920 | 8 | — | 0480-tools-1.js |
| updateItBand | 31931 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31947 | 3 | — | 0480-tools-1.js |
| useTool | 31950 | 11 | — | 0480-tools-1.js |
| toolRow | 31961 | 5 | — | 0480-tools-1.js |
| openTools | 31966 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32032 | 2 | — | 0480-tools-1.js |
| PV | 32035 | 23 | — | 0480-tools-1.js |
| PHYS | 32060 | 144 | — | 0480-tools-1.js |
| sigDigits | 32205 | 8 | — | 0480-tools-1.js |
| sigRound | 32215 | 13 | — | 0480-tools-1.js |
| unitShow | 32229 | 1 | — | 0480-tools-1.js |
| supNum | 32230 | 1 | — | 0480-tools-1.js |
| unitDim | 32233 | 8 | — | 0480-tools-1.js |
| physValue | 32243 | 11 | — | 0480-tools-1.js |
| physParse | 32255 | 6 | — | 0480-tools-1.js |
| physSolve | 32262 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32302 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32503 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32504 | 1 | — | 0480-tools-1.js |
| prRng | 32507 | 5 | — | 0480-tools-1.js |
| prGcd | 32512 | 1 | — | 0480-tools-1.js |
| prQ | 32513 | 1 | — | 0480-tools-1.js |
| prQtext | 32514 | 1 | — | 0480-tools-1.js |
| prPoly | 32517 | 9 | — | 0480-tools-1.js |
| prMake | 32527 | 75 | — | 0480-tools-1.js |
| prSteps | 32603 | 1 | — | 0480-tools-1.js |
| prAsk | 32604 | 6 | — | 0480-tools-1.js |
| prAnswer | 32611 | 8 | — | 0480-tools-1.js |
| prParts | 32620 | 7 | — | 0480-tools-1.js |
| prJudge | 32628 | 23 | — | 0480-tools-1.js |
| prHint | 32652 | 11 | — | 0480-tools-1.js |
| prRedo | 32663 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32664 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32665 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32669 | 2 | — | 0480-tools-1.js |
| prIsIT | 32671 | 1 | — | 0480-tools-1.js |
| prSub | 32672 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32673 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32674 | 76 | — | 0480-tools-1.js |
| prAskIT | 32750 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32776 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32788 | 18 | — | 0480-tools-1.js |
| prHintIT | 32807 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32835 | 32 | — | 0480-tools-1.js |
| itGoName | 32983 | 6 | — | 0490-tools-2.js |
| itGo | 32989 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32994 | 23 | — | 0490-tools-2.js |
| openITIndex | 33017 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33031 | 13 | — | 0490-tools-2.js |
| prPrint | 33044 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33054 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33164 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33248 | 1 | — | 0490-tools-2.js |
| cardOf | 33257 | 1 | — | 0490-tools-2.js |
| levelName | 33258 | 1 | — | 0490-tools-2.js |
| openLearn | 33259 | 30 | — | 0490-tools-2.js |
| cardGraph | 33290 | 34 | — | 0490-tools-2.js |
| cardExample | 33328 | 18 | — | 0490-tools-2.js |
| cardSection | 33346 | 1 | — | 0490-tools-2.js |
| symLearned | 33363 | 1 | — | 0490-tools-2.js |
| symDictInto | 33364 | 26 | — | 0490-tools-2.js |
| symExample | 33394 | 7 | — | 0490-tools-2.js |
| symSlider | 33402 | 25 | — | 0490-tools-2.js |
| openSymCard | 33428 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33455 | 33 | — | 0490-tools-2.js |
| openCard | 33489 | 34 | — | 0490-tools-2.js |
| autoArgs | 33524 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33534 | 27 | — | 0490-tools-2.js |
| keyWhere | 33565 | 8 | — | 0490-tools-2.js |
| howShown | 33573 | 1 | — | 0490-tools-2.js |
| howGo | 33574 | 1 | — | 0490-tools-2.js |
| howRow | 33575 | 9 | — | 0490-tools-2.js |
| cardForLine | 33585 | 24 | — | 0490-tools-2.js |
| cardKeys | 33610 | 1 | — | 0490-tools-2.js |
| cardHow | 33615 | 7 | — | 0490-tools-2.js |
| lsE | 33623 | 1 | — | 0490-tools-2.js |
| lsS | 33624 | 1 | — | 0490-tools-2.js |
| lessonFill | 33635 | 10 | — | 0490-tools-2.js |
| prHow | 33646 | 1 | — | 0490-tools-2.js |
| unitSheet | 33649 | 10 | — | 0490-tools-2.js |
| newestLine | 33662 | 1 | — | 0490-tools-2.js |
| openToolId | 33663 | 1 | — | 0490-tools-2.js |
| open3dTry | 33664 | 7 | — | 0490-tools-2.js |
| needLine | 33671 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33672 | 36 | — | 0490-tools-2.js |
| openAppCard | 33708 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33727 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33732 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33740 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33752 | 8 | — | 0500-lists.js |
| openLists | 33760 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33770 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33836 | 2 | — | 0510-result-actions.js |
| copyActs | 33838 | 1 | — | 0510-result-actions.js |
| valueSheet | 33839 | 6 | — | 0510-result-actions.js |
| resultSheet | 33853 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33866 | 7 | — | 0510-result-actions.js |
| keepResult | 33880 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34053 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34258 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34295 | 10 | — | 0520-settings.js |
| fitBar | 34311 | 8 | — | 0520-settings.js |
| fitEntry | 34329 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34345 | 10 | — | 0520-settings.js |
| precisionSheet | 34356 | 14 | — | 0520-settings.js |
| cycle | 34370 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34396 | 5 | — | 0530-about.js |
| shareApp | 34402 | 6 | — | 0530-about.js |
| sendFeedback | 34410 | 9 | — | 0530-about.js |
| openAbout | 34419 | 51 | — | 0530-about.js |
| loadLicenses | 34471 | 10 | — | 0530-about.js |
| openLicenses | 34481 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34511 | 1 | — | 0540-pro.js |
| proPrompt | 34517 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34554 | 5 | — | 0540-pro.js |
| openTerms | 34562 | 1 | — | 0540-pro.js |
| cautionLine | 34568 | 4 | — | 0540-pro.js |
| joinSentences | 34573 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34578 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34590 | 1 | — | 0540-pro.js |
| PRO_LINE | 34592 | 24 | — | 0540-pro.js |
| PRO_INFO | 34617 | 32 | — | 0540-pro.js |
| proFeatures | 34653 | 7 | — | 0540-pro.js |
| proIco | 34683 | 6 | — | 0540-pro.js |
| freeFeatures | 34690 | 6 | — | 0540-pro.js |
| openPro | 34696 | 7 | — | 0540-pro.js |
| proStrip | 34707 | 18 | — | 0540-pro.js |
| fillPro | 34725 | 78 | — | 0540-pro.js |
| buyPro | 34803 | 4 | — | 0540-pro.js |
| restorePro | 34807 | 5 | — | 0540-pro.js |
| proChanged | 34813 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34829 | 30 | — | 0550-export.js |
| plainNumber | 34864 | 4 | — | 0550-export.js |
| clearHistImport | 34876 | 4 | histImport | 0550-export.js |
| importHistory | 34880 | 6 | histImport | 0550-export.js |
| csvContext | 34901 | 6 | — | 0550-export.js |
| readContext | 34907 | 13 | — | 0550-export.js |
| mapSnapshot | 34920 | 1 | — | 0550-export.js |
| fitFormOk | 34925 | 1 | — | 0550-export.js |
| histArith | 34931 | 28 | — | 0550-export.js |
| histValueOk | 34959 | 1 | — | 0550-export.js |
| histDec | 34967 | 1 | — | 0550-export.js |
| histKindCell | 34975 | 1 | — | 0550-export.js |
| histValueCell | 34982 | 1 | — | 0550-export.js |
| histSolFits | 34985 | 9 | — | 0550-export.js |
| histValueFits | 34997 | 21 | — | 0550-export.js |
| histToolFromFile | 35022 | 15 | — | 0550-export.js |
| histKeyExpr | 35038 | 1 | — | 0550-export.js |
| histFromComma | 35040 | 7 | — | 0550-export.js |
| histFromFile | 35051 | 6 | — | 0550-export.js |
| histExprFromFile | 35060 | 4 | — | 0550-export.js |
| histMinute | 35066 | 1 | — | 0550-export.js |
| histFileSame | 35079 | 23 | — | 0550-export.js |
| histAnswerKey | 35105 | 6 | — | 0550-export.js |
| histSameLine | 35114 | 2 | — | 0550-export.js |
| renumberRead | 35120 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35135 | 6 | — | 0550-export.js |
| parseHistoryFile | 35142 | 91 | — | 0550-export.js |
| histCsvKey | 35258 | 1 | — | 0550-export.js |
| readHistoryFile | 35267 | 85 | histPinned | 0550-export.js |
| historyFileText | 35356 | 1 | — | 0550-export.js |
| exportHistory | 35359 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35390 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35395 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35403 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35413 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35419 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35428 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35446 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35476 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35499 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35506 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35541 | 7 | — | 0570-back-pause.js |
| resetKeys | 35552 | 5 | — | 0570-back-pause.js |
| resetSheet | 35557 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35582 | 12 | — | 0570-back-pause.js |
| undoReady | 35596 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35600 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35602 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35605 | 7 | — | 0570-back-pause.js |
| resetAll | 35612 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35642 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35651 | 23 | — | 0570-back-pause.js |
| defsOf | 35674 | 1 | — | 0570-back-pause.js |
| namesGone | 35676 | 10 | — | 0570-back-pause.js |
| putBackLater | 35689 | 7 | — | 0570-back-pause.js |
| lostSheet | 35698 | 10 | — | 0570-back-pause.js |
| resetUndo | 35708 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35769 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35778 | 4 | — | 0570-back-pause.js |
| plainObj | 35782 | 1 | — | 0570-back-pause.js |
| keptInner | 35784 | 1 | — | 0570-back-pause.js |
| nameOk | 35786 | 1 | — | 0570-back-pause.js |
| textOk | 35787 | 1 | — | 0570-back-pause.js |
| defVarOk | 35788 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35789 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35792 | 2 | — | 0570-back-pause.js |
| backupValue | 35795 | 56 | — | 0570-back-pause.js |
| backupCheck | 35854 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35903 | 4 | — | 0570-back-pause.js |
| utf8Size | 35928 | 10 | — | 0570-back-pause.js |
| megabytes | 35938 | 1 | — | 0570-back-pause.js |
| groupedInt | 35939 | 1 | — | 0570-back-pause.js |
| backupOver | 35941 | 35 | — | 0570-back-pause.js |
| backupData | 35977 | 24 | — | 0570-back-pause.js |
| backupExport | 36001 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36038 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36052 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36070 | 13 | — | 0570-back-pause.js |
| backupArrived | 36084 | 7 | — | 0570-back-pause.js |
| backupSheet | 36092 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36122 | 1 | — | 0570-back-pause.js |
| defineEach | 36124 | 12 | — | 0570-back-pause.js |
| backupApply | 36136 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36187 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36188 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36221 | 3 | — | 0580-boot.js |
| activeSkin | 36224 | 1 | — | 0580-boot.js |
| skinFace | 36226 | 6 | — | 0580-boot.js |
| openSettingAt | 36233 | 8 | — | 0580-boot.js |
| openThemes | 36242 | 5 | — | 0580-boot.js |
| closeSkinTip | 36252 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36253 | 21 | skinTip | 0580-boot.js |
| tellBars | 36277 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36287 | 7 | — | 0580-boot.js |
| addKeyHint | 36295 | 4 | — | 0580-boot.js |
| syncKeyHints | 36299 | 6 | — | 0580-boot.js |
| fitKeyHints | 36307 | 13 | — | 0580-boot.js |
| applyTheme | 36321 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36352 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36376 | 20 | — | 0580-boot.js |
| chooseLanguage | 36399 | 5 | — | 0580-boot.js |
| langAutoLabel | 36405 | 5 | — | 0580-boot.js |
| langAutoNote | 36410 | 1 | — | 0580-boot.js |
| setLanguage | 36411 | 25 | — | 0580-boot.js |
| boot | 36460 | 28 | — | 0580-boot.js |
| startupMark | 36493 | 8 | — | 0580-boot.js |
| startEngine | 36501 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
