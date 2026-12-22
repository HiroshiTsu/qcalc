# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,560、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22751 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30558 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29587 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24136 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22495 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5159 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27445 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25564 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34055 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16307 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13417 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24781 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21581 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32304 | 193 | tools | 0480-tools-1.js |
| openWhole | 8883 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18900 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20574 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31296 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19665 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16530 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21373 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29187 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11201 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25873 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32062 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17095 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16052 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15806 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14098 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21047 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11363 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27679 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10635 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26046 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8019 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26174 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29460 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12274 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36188 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5136 | 3 | 2 | commit, commitWork |
| stopping | 5136 | 3 | 2 | commit, commitWork |
| skinTip | 36253 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5136 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11734 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12274 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34875 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26889 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34388 | 3 | 1 | startEngine |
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
| sameAsShown | 7848 | 8 | — | 0120-giac-3.js |
| knowSure | 7858 | 17 | — | 0120-giac-3.js |
| sureRefs | 7876 | 1 | — | 0120-giac-3.js |
| lineAgain | 7882 | 1 | — | 0120-giac-3.js |
| bigExact | 7883 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7925 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7937 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7943 | 4 | — | 0120-giac-3.js |
| insertResult | 7948 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7986 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7995 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7997 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8003 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8004 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8012 | 1 | — | 0120-giac-3.js |
| renderHistory | 8020 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8059 | 4 | — | 0120-giac-3.js |
| drawOlder | 8063 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8078 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8082 | 12 | — | 0120-giac-3.js |
| historyItem | 8095 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8158 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8184 | 16 | — | 0120-giac-3.js |
| oneItems | 8206 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8207 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8208 | 11 | — | 0120-giac-3.js |
| oneLines | 8219 | 14 | — | 0120-giac-3.js |
| edgeFade | 8235 | 6 | — | 0120-giac-3.js |
| fadeSel | 8245 | 1 | — | 0120-giac-3.js |
| fadesIn | 8246 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8259 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8268 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8294 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8345 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8346 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8354 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8388 | 92 | — | 0120-giac-3.js |
| functionOfX | 8483 | 8 | — | 0120-giac-3.js |
| outerParens | 8492 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8511 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8570 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8580 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8590 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8603 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8607 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8619 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8632 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8635 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8655 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8661 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8662 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8669 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8698 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8699 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8703 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8723 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8836 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8883 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9072 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9137 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9169 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9190 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10302 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10314 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10337 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10344 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10361 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10365 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10366 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10378 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10389 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10451 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10490 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10619 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10661 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10668 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10669 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10682 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10683 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10684 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10690 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10716 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10724 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10790 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10832 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10841 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10850 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10859 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10869 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10883 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10899 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10904 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10916 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10917 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10918 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10920 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10923 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10930 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10942 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10943 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10945 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10954 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10957 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10968 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10969 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10986 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11002 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11017 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11031 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11032 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11034 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11081 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11099 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11107 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11128 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11129 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11140 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11153 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11187 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11201 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11355 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11364 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11382 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11391 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11412 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11418 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11439 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11445 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11455 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11470 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11502 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11507 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11546 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11575 | 17 | — | 0150-a-line-of-the.js |
| panel | 11594 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11639 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11706 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11714 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11735 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11740 | 14 | — | 0160-examples.js |
| runStarter | 11754 | 6 | nextOpts | 0160-examples.js |
| useExample | 11904 | 5 | — | 0160-examples.js |
| openExamples | 11909 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11943 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11978 | 7 | — | 0170-catalogs.js |
| catName | 12022 | 1 | — | 0170-catalogs.js |
| openCatalog | 12141 | 73 | — | 0170-catalogs.js |
| catalogRow | 12214 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12247 | 11 | — | 0170-catalogs.js |
| useItem | 12258 | 5 | — | 0170-catalogs.js |
| unitText | 12300 | 5 | — | 0170-catalogs.js |
| loadSugData | 12305 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12312 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12340 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12356 | 15 | — | 0170-catalogs.js |
| unitsIn | 12373 | 14 | — | 0170-catalogs.js |
| unitNote | 12387 | 1 | — | 0170-catalogs.js |
| conversionChips | 12389 | 13 | — | 0170-catalogs.js |
| nameChips | 12404 | 40 | — | 0170-catalogs.js |
| unitCategory | 12445 | 4 | — | 0170-catalogs.js |
| showSuggest | 12449 | 11 | — | 0170-catalogs.js |
| applySuggest | 12461 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12482 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12524 | 62 | — | 0170-catalogs.js |
| argContext | 12591 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12609 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12645 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12673 | 1 | — | 0180-plot.js |
| topParts | 12675 | 12 | — | 0180-plot.js |
| topEquals | 12688 | 9 | — | 0180-plot.js |
| lineItems | 12700 | 28 | — | 0180-plot.js |
| equal2dKey | 12732 | 1 | — | 0180-plot.js |
| equal2dFor | 12733 | 9 | — | 0180-plot.js |
| plotItems | 12742 | 7 | — | 0180-plot.js |
| itemDefines | 12752 | 1 | — | 0180-plot.js |
| boxKind | 12766 | 1 | — | 0180-plot.js |
| tRange | 12768 | 1 | — | 0180-plot.js |
| sampleCurve | 12770 | 27 | — | 0180-plot.js |
| marchCells | 12799 | 48 | — | 0180-plot.js |
| gridAxis | 12847 | 1 | — | 0180-plot.js |
| computeImplicit | 12849 | 50 | — | 0180-plot.js |
| implicitWindow | 12900 | 8 | — | 0180-plot.js |
| shownExpr | 12911 | 1 | — | 0180-plot.js |
| setItems | 12912 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12953 | 1 | — | 0190-sliders.js |
| sliderLetters | 12955 | 13 | — | 0190-sliders.js |
| withSliders | 12969 | 4 | — | 0190-sliders.js |
| sliderOf | 12976 | 9 | — | 0190-sliders.js |
| sliderSet | 12985 | 5 | — | 0190-sliders.js |
| sliderValues | 12990 | 5 | — | 0190-sliders.js |
| sliderShown | 12995 | 1 | — | 0190-sliders.js |
| sliderBox | 12998 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13124 | 22 | — | 0190-sliders.js |
| sliderGif | 13148 | 39 | — | 0190-sliders.js |
| frameWithBand | 13188 | 12 | — | 0190-sliders.js |
| closedCurve | 13202 | 6 | — | 0190-sliders.js |
| selfCrossings | 13214 | 35 | — | 0190-sliders.js |
| crossesItself | 13249 | 38 | — | 0190-sliders.js |
| overlapShare | 13290 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13326 | 1 | — | 0190-sliders.js |
| curveValue | 13327 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13343 | 23 | — | 0190-sliders.js |
| computeCurves | 13366 | 12 | — | 0190-sliders.js |
| curvesBox | 13379 | 8 | — | 0190-sliders.js |
| drawCurves | 13387 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13407 | 10 | — | 0190-sliders.js |
| openPlot | 13417 | 200 | — | 0190-sliders.js |
| openPlotWith | 13625 | 30 | — | 0190-sliders.js |
| askEngine | 13661 | 4 | — | 0190-sliders.js |
| numValue | 13669 | 4 | — | 0190-sliders.js |
| exactText | 13674 | 4 | — | 0190-sliders.js |
| applyPending | 13679 | 45 | — | 0190-sliders.js |
| compute | 13724 | 93 | — | 0190-sliders.js |
| autoView | 13817 | 50 | — | 0190-sliders.js |
| ctlRoom | 13868 | 4 | — | 0190-sliders.js |
| withoutRoom | 13873 | 5 | — | 0190-sliders.js |
| gifRoom | 13879 | 5 | — | 0190-sliders.js |
| niceStep | 13884 | 6 | — | 0190-sliders.js |
| engineNum | 13891 | 3 | — | 0190-sliders.js |
| fmt | 13895 | 7 | — | 0190-sliders.js |
| gridValues | 13904 | 8 | — | 0190-sliders.js |
| viewOk | 13913 | 4 | — | 0190-sliders.js |
| draw | 13917 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14028 | 27 | — | 0190-sliders.js |
| shortValue | 14057 | 10 | — | 0190-sliders.js |
| zoom | 14067 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14098 | 134 | — | 0190-sliders.js |
| showPoint | 14232 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14258 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14307 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14308 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14313 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14329 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14333 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14334 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14349 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14378 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14388 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14409 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14468 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14477 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14488 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14499 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14510 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14535 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14550 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14571 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14578 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14585 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14604 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14624 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14637 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14664 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14666 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14671 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14692 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14694 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14713 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14736 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14742 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14750 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14769 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14800 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14812 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14825 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14827 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14832 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14838 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14839 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14841 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14842 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14849 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14867 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14894 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14962 | 56 | — | 0230-area.js |
| syncAreaBox | 15019 | 8 | — | 0230-area.js |
| setAreaOpen | 15029 | 11 | — | 0230-area.js |
| revToggled | 15042 | 11 | — | 0230-area.js |
| revFailed | 15061 | 6 | — | 0230-area.js |
| revLit | 15067 | 1 | — | 0230-area.js |
| revTo3d | 15068 | 25 | — | 0230-area.js |
| revHint | 15095 | 13 | — | 0230-area.js |
| revReady | 15110 | 7 | — | 0230-area.js |
| buildShapes | 15121 | 27 | — | 0230-area.js |
| buildShapes2d | 15148 | 1 | — | 0230-area.js |
| drawShape2d | 15151 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15162 | 19 | — | 0230-area.js |
| areaG | 15181 | 1 | — | 0230-area.js |
| areaTyped | 15185 | 1 | — | 0230-area.js |
| areaPairChanged | 15186 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15256 | 16 | — | 0230-area.js |
| findCrossings | 15276 | 34 | — | 0230-area.js |
| crossingsOver | 15313 | 12 | — | 0230-area.js |
| niceNumber | 15327 | 14 | — | 0230-area.js |
| short | 15341 | 1 | — | 0230-area.js |
| numberPart | 15343 | 4 | — | 0230-area.js |
| splitRoots | 15348 | 8 | — | 0230-area.js |
| computeArea | 15359 | 10 | — | 0230-area.js |
| areaKey | 15370 | 4 | — | 0230-area.js |
| showAreaMode | 15374 | 7 | — | 0230-area.js |
| setAreaMode | 15381 | 11 | — | 0230-area.js |
| revealArea | 15393 | 9 | — | 0230-area.js |
| computeAreaOnly | 15403 | 75 | — | 0230-area.js |
| seriesY | 15480 | 11 | — | 0230-area.js |
| drawArea | 15491 | 88 | — | 0230-area.js |
| fmtK | 15580 | 5 | — | 0230-area.js |
| revState | 15586 | 4 | — | 0230-area.js |
| revUndoable | 15590 | 12 | — | 0230-area.js |
| revRestore | 15602 | 7 | — | 0230-area.js |
| revOpen | 15610 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15629 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15630 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15632 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15637 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15649 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15652 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15666 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15700 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15707 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15715 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15735 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15745 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15749 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15804 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15806 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15944 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15971 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16052 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16196 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16228 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16241 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16257 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16258 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16260 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16272 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16285 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16292 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16296 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16307 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16513 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16530 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16696 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16714 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16717 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16741 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16761 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16768 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16793 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16806 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16872 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16986 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17021 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17034 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17064 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17086 | 1 | — | 0260-volume.js |
| shapeTo3d | 17088 | 7 | — | 0260-volume.js |
| buildVolume3d | 17095 | 143 | — | 0260-volume.js |
| volumeAuto | 17240 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17252 | 6 | — | 0260-volume.js |
| drawSphere | 17260 | 25 | — | 0260-volume.js |
| clearVolume | 17286 | 8 | — | 0260-volume.js |
| setVolumeShade | 17296 | 15 | — | 0260-volume.js |
| solidNow | 17319 | 7 | — | 0260-volume.js |
| showSolidValues | 17326 | 17 | — | 0260-volume.js |
| solidRefresh | 17344 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17349 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17356 | 30 | — | 0260-volume.js |
| volumeSetup | 17387 | 10 | — | 0260-volume.js |
| realRegion | 17407 | 10 | — | 0260-volume.js |
| findRealRegion | 17417 | 58 | — | 0260-volume.js |
| signChanges | 17476 | 9 | — | 0260-volume.js |
| polar | 17485 | 1 | — | 0260-volume.js |
| regionExpr | 17488 | 6 | — | 0260-volume.js |
| regionNumeric | 17496 | 10 | — | 0260-volume.js |
| regionDigits | 17507 | 1 | — | 0260-volume.js |
| regionExact | 17513 | 1 | — | 0260-volume.js |
| regionIntegral | 17516 | 9 | — | 0260-volume.js |
| aboutValue | 17526 | 1 | — | 0260-volume.js |
| computeVolume | 17529 | 32 | — | 0260-volume.js |
| encOffer | 17564 | 9 | — | 0260-volume.js |
| computeSurface | 17575 | 64 | — | 0260-volume.js |
| encD | 17662 | 1 | — | 0260-volume.js |
| encGrid | 17664 | 5 | — | 0260-volume.js |
| encParts | 17670 | 22 | — | 0260-volume.js |
| encEdge | 17694 | 14 | — | 0260-volume.js |
| nearSimples | 17709 | 12 | — | 0260-volume.js |
| nearSimple | 17721 | 1 | — | 0260-volume.js |
| shiftSq | 17723 | 1 | — | 0260-volume.js |
| encValues | 17725 | 1 | — | 0260-volume.js |
| encRound | 17727 | 39 | — | 0260-volume.js |
| encRect | 17768 | 33 | — | 0260-volume.js |
| encSum | 17803 | 28 | — | 0260-volume.js |
| encNumeric | 17833 | 6 | — | 0260-volume.js |
| encText | 17840 | 12 | — | 0260-volume.js |
| encExpr | 17854 | 13 | — | 0260-volume.js |
| encIntegral | 17869 | 20 | — | 0260-volume.js |
| encRegion | 17892 | 34 | — | 0260-volume.js |
| computeEnclosed | 17927 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18017 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18018 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18031 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18043 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18064 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18066 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18165 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18237 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18254 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18254 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18256 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18263 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18278 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18286 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18292 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18326 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18336 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18348 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18432 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18438 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18447 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18520 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18522 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18531 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18556 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18587 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18653 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18673 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18686 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18697 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18698 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18704 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18754 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18755 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18761 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18785 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18794 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18825 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18832 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18835 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18842 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18860 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18864 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18887 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18894 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18899 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18900 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19083 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19096 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19146 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19154 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19170 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19204 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19222 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19223 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19230 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19236 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19248 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19253 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19268 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19287 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19308 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19358 | 10 | — | 0290-3d-plot-1.js |
| labText | 19369 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19372 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19373 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19384 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19399 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19404 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19423 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19438 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19467 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19469 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19471 | 1 | — | 0290-3d-plot-1.js |
| digits | 19473 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19483 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19487 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19494 | 29 | — | 0290-3d-plot-1.js |
| digText | 19524 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19533 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19535 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19537 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19541 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19553 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19633 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19642 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19658 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19665 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19834 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19861 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19890 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19911 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19923 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19936 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19949 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20009 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20012 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20041 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20119 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20150 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20192 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20238 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20245 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20251 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20260 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20265 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20271 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20272 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20273 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20277 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20278 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20279 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20287 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20339 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20363 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20420 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20450 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20481 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20505 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20512 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20567 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20574 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20785 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20804 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20847 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20850 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20851 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20853 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20857 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20863 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20978 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21027 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21047 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21182 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21195 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21252 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21373 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21538 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21581 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21781 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21802 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21804 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21815 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21834 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21865 | 1 | — | 0310-3d-plot-3.js |
| pp | 21867 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21870 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21877 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21887 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21894 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21932 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21972 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21980 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21987 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22017 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22019 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22026 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22043 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22057 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22132 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22247 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22317 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22346 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22399 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22424 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22483 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22495 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22747 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22751 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23534 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23547 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23568 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23599 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23819 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23820 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23822 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23831 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23832 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23838 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23844 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23856 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23869 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23902 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23916 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23936 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23959 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23983 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24004 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24019 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24039 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24064 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24074 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24097 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24110 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24136 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24666 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24672 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24674 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24693 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24751 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24755 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24761 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24769 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24781 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24984 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24987 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24990 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24991 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24992 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25018 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25025 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25037 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25046 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25066 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25089 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25095 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25099 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25118 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25156 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25200 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25234 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25236 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25237 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25243 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25245 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25257 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25270 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25282 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25293 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25312 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25325 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25347 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25354 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25366 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25371 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25416 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25444 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25459 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25496 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25564 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25777 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25802 | 14 | — | 0380-user-definitions.js |
| noteNames | 25817 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25833 | 26 | — | 0380-user-definitions.js |
| renameDef | 25863 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25872 | 1 | — | 0380-user-definitions.js |
| openDefs | 25873 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26020 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26028 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26047 | 9 | — | 0390-exchange-rates.js |
| openRates | 26056 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26090 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26100 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26101 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26110 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26121 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26131 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26175 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26196 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26208 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26221 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26234 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26235 | 28 | — | 0400-history-search-selection.js |
| selKey | 26268 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26269 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26293 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26318 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26326 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26354 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26362 | 12 | — | 0400-history-search-selection.js |
| selMore | 26374 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26447 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26452 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26464 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26465 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26481 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26490 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26515 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26540 | 12 | — | 0410-memory-keys.js |
| showMemory | 26552 | 6 | — | 0410-memory-keys.js |
| memOp | 26564 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26581 | 3 | — | 0410-memory-keys.js |
| memAdd | 26584 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26634 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26651 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26661 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26667 | 5 | — | 0420-what-is-new.js |
| closeNews | 26674 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26675 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26720 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26743 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26744 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26747 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26758 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26760 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26789 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26799 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26804 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26813 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26863 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26865 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26881 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26890 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26899 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26917 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26939 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26957 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26966 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26983 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26986 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26992 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27001 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27011 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27022 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27046 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27067 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27068 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27082 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27088 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27094 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27109 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27213 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27220 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27248 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27254 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27263 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27270 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27279 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27284 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27289 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27290 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27291 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27300 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27305 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27316 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27323 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27347 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27350 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27367 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27398 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27405 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27408 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27411 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27415 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27426 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27445 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27664 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27682 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27684 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27692 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27695 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27704 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27711 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27718 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27746 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27747 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27751 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27763 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27777 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27839 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27872 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27961 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27974 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28007 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28070 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28072 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28108 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28137 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28141 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28154 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28163 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28168 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28229 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28239 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28249 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28352 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28427 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28477 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28550 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28590 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28595 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28601 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28659 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28666 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28668 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28689 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28692 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28696 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28742 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28757 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28761 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28767 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28773 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28819 | 1 | — | 0450-conversion.js |
| fuelFrom | 28820 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28823 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28842 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28844 | 5 | — | 0460-statistics-1.js |
| statNum | 28850 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28865 | 5 | — | 0460-statistics-1.js |
| statVal | 28874 | 4 | — | 0460-statistics-1.js |
| statPlain | 28886 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28897 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28909 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28921 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28934 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28941 | 4 | — | 0460-statistics-1.js |
| statMedian | 28951 | 1 | — | 0460-statistics-1.js |
| statSum | 28955 | 5 | — | 0460-statistics-1.js |
| statOne | 28961 | 17 | — | 0460-statistics-1.js |
| allSame | 28981 | 1 | — | 0460-statistics-1.js |
| statLine | 28984 | 17 | — | 0460-statistics-1.js |
| statR2 | 29003 | 10 | — | 0460-statistics-1.js |
| statModels | 29014 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29133 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29143 | 14 | — | 0460-statistics-1.js |
| slipKey | 29185 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29187 | 155 | — | 0460-statistics-1.js |
| importDecode | 29357 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29374 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29395 | 7 | — | 0460-statistics-1.js |
| importParse | 29403 | 33 | — | 0460-statistics-1.js |
| importFailText | 29436 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29447 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29462 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29537 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29561 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29567 | 2 | — | 0460-statistics-1.js |
| noteWord | 29571 | 1 | — | 0460-statistics-1.js |
| noteUses | 29573 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29587 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30263 | 9 | — | 0460-statistics-1.js |
| DISTS | 30273 | 7 | — | 0460-statistics-1.js |
| distCheck | 30282 | 7 | — | 0460-statistics-1.js |
| distPdf | 30290 | 14 | — | 0460-statistics-1.js |
| distMoments | 30325 | 7 | — | 0470-statistics-2.js |
| distRange | 30332 | 8 | — | 0470-statistics-2.js |
| distExpr | 30346 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30363 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30406 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30434 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30450 | 8 | — | 0470-statistics-2.js |
| tickNum | 30458 | 1 | — | 0470-statistics-2.js |
| binStep | 30462 | 10 | — | 0470-statistics-2.js |
| statPoly | 30473 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30494 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30496 | 1 | — | 0470-statistics-2.js |
| statsNow | 30502 | 1 | — | 0470-statistics-2.js |
| statsWith | 30509 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30521 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30544 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30558 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31296 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31673 | 1 | — | 0480-tools-1.js |
| toolMatches | 31674 | 6 | — | 0480-tools-1.js |
| toolTexts | 31685 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31698 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31707 | 4 | — | 0480-tools-1.js |
| toolMoment | 31716 | 1 | — | 0480-tools-1.js |
| toolCopy | 31717 | 1 | — | 0480-tools-1.js |
| toolKeep | 31718 | 1 | — | 0480-tools-1.js |
| toolMemo | 31720 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31721 | 1 | — | 0480-tools-1.js |
| itApi | 31722 | 8 | — | 0480-tools-1.js |
| loadCAD | 31731 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31737 | 4 | — | 0480-tools-1.js |
| cadApi | 31741 | 12 | — | 0480-tools-1.js |
| openCAD | 31753 | 4 | — | 0480-tools-1.js |
| pickCad | 31759 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31784 | 8 | — | 0480-tools-1.js |
| cadArrived | 31792 | 26 | — | 0480-tools-1.js |
| loadAR | 31819 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31822 | 4 | — | 0480-tools-1.js |
| arApi | 31828 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31835 | 3 | — | 0480-tools-1.js |
| loadTech | 31841 | 4 | — | 0480-tools-1.js |
| jsonOf | 31845 | 1 | — | 0480-tools-1.js |
| techApi | 31846 | 23 | — | 0480-tools-1.js |
| openTech | 31869 | 3 | — | 0480-tools-1.js |
| addToolLine | 31874 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31888 | 1 | — | 0480-tools-1.js |
| itKindOf | 31893 | 15 | — | 0480-tools-1.js |
| itWork | 31908 | 4 | — | 0480-tools-1.js |
| itPreview | 31913 | 8 | — | 0480-tools-1.js |
| itCommit | 31922 | 8 | — | 0480-tools-1.js |
| updateItBand | 31933 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31949 | 3 | — | 0480-tools-1.js |
| useTool | 31952 | 11 | — | 0480-tools-1.js |
| toolRow | 31963 | 5 | — | 0480-tools-1.js |
| openTools | 31968 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32034 | 2 | — | 0480-tools-1.js |
| PV | 32037 | 23 | — | 0480-tools-1.js |
| PHYS | 32062 | 144 | — | 0480-tools-1.js |
| sigDigits | 32207 | 8 | — | 0480-tools-1.js |
| sigRound | 32217 | 13 | — | 0480-tools-1.js |
| unitShow | 32231 | 1 | — | 0480-tools-1.js |
| supNum | 32232 | 1 | — | 0480-tools-1.js |
| unitDim | 32235 | 8 | — | 0480-tools-1.js |
| physValue | 32245 | 11 | — | 0480-tools-1.js |
| physParse | 32257 | 6 | — | 0480-tools-1.js |
| physSolve | 32264 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32304 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32505 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32506 | 1 | — | 0480-tools-1.js |
| prRng | 32509 | 5 | — | 0480-tools-1.js |
| prGcd | 32514 | 1 | — | 0480-tools-1.js |
| prQ | 32515 | 1 | — | 0480-tools-1.js |
| prQtext | 32516 | 1 | — | 0480-tools-1.js |
| prPoly | 32519 | 9 | — | 0480-tools-1.js |
| prMake | 32529 | 75 | — | 0480-tools-1.js |
| prSteps | 32605 | 1 | — | 0480-tools-1.js |
| prAsk | 32606 | 6 | — | 0480-tools-1.js |
| prAnswer | 32613 | 8 | — | 0480-tools-1.js |
| prParts | 32622 | 7 | — | 0480-tools-1.js |
| prJudge | 32630 | 23 | — | 0480-tools-1.js |
| prHint | 32654 | 11 | — | 0480-tools-1.js |
| prRedo | 32665 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32666 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32667 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32671 | 2 | — | 0480-tools-1.js |
| prIsIT | 32673 | 1 | — | 0480-tools-1.js |
| prSub | 32674 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32675 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32676 | 76 | — | 0480-tools-1.js |
| prAskIT | 32752 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32778 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32790 | 18 | — | 0480-tools-1.js |
| prHintIT | 32809 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32837 | 32 | — | 0480-tools-1.js |
| itGoName | 32985 | 6 | — | 0490-tools-2.js |
| itGo | 32991 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32996 | 23 | — | 0490-tools-2.js |
| openITIndex | 33019 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33033 | 13 | — | 0490-tools-2.js |
| prPrint | 33046 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33056 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33166 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33250 | 1 | — | 0490-tools-2.js |
| cardOf | 33259 | 1 | — | 0490-tools-2.js |
| levelName | 33260 | 1 | — | 0490-tools-2.js |
| openLearn | 33261 | 30 | — | 0490-tools-2.js |
| cardGraph | 33292 | 34 | — | 0490-tools-2.js |
| cardExample | 33330 | 18 | — | 0490-tools-2.js |
| cardSection | 33348 | 1 | — | 0490-tools-2.js |
| symLearned | 33365 | 1 | — | 0490-tools-2.js |
| symDictInto | 33366 | 26 | — | 0490-tools-2.js |
| symExample | 33396 | 7 | — | 0490-tools-2.js |
| symSlider | 33404 | 25 | — | 0490-tools-2.js |
| openSymCard | 33430 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33457 | 33 | — | 0490-tools-2.js |
| openCard | 33491 | 34 | — | 0490-tools-2.js |
| autoArgs | 33526 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33536 | 27 | — | 0490-tools-2.js |
| keyWhere | 33567 | 8 | — | 0490-tools-2.js |
| howShown | 33575 | 1 | — | 0490-tools-2.js |
| howGo | 33576 | 1 | — | 0490-tools-2.js |
| howRow | 33577 | 9 | — | 0490-tools-2.js |
| cardForLine | 33587 | 24 | — | 0490-tools-2.js |
| cardKeys | 33612 | 1 | — | 0490-tools-2.js |
| cardHow | 33617 | 7 | — | 0490-tools-2.js |
| lsE | 33625 | 1 | — | 0490-tools-2.js |
| lsS | 33626 | 1 | — | 0490-tools-2.js |
| lessonFill | 33637 | 10 | — | 0490-tools-2.js |
| prHow | 33648 | 1 | — | 0490-tools-2.js |
| unitSheet | 33651 | 10 | — | 0490-tools-2.js |
| newestLine | 33664 | 1 | — | 0490-tools-2.js |
| openToolId | 33665 | 1 | — | 0490-tools-2.js |
| open3dTry | 33666 | 7 | — | 0490-tools-2.js |
| needLine | 33673 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33674 | 36 | — | 0490-tools-2.js |
| openAppCard | 33710 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33729 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33734 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33742 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33754 | 8 | — | 0500-lists.js |
| openLists | 33762 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33772 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33838 | 2 | — | 0510-result-actions.js |
| copyActs | 33840 | 1 | — | 0510-result-actions.js |
| valueSheet | 33841 | 6 | — | 0510-result-actions.js |
| resultSheet | 33855 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33868 | 7 | — | 0510-result-actions.js |
| keepResult | 33882 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34055 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34260 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34297 | 10 | — | 0520-settings.js |
| fitBar | 34313 | 8 | — | 0520-settings.js |
| fitEntry | 34331 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34347 | 10 | — | 0520-settings.js |
| precisionSheet | 34358 | 14 | — | 0520-settings.js |
| cycle | 34372 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34398 | 5 | — | 0530-about.js |
| shareApp | 34404 | 6 | — | 0530-about.js |
| sendFeedback | 34412 | 9 | — | 0530-about.js |
| openAbout | 34421 | 51 | — | 0530-about.js |
| loadLicenses | 34473 | 10 | — | 0530-about.js |
| openLicenses | 34483 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34513 | 1 | — | 0540-pro.js |
| proPrompt | 34519 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34556 | 5 | — | 0540-pro.js |
| openTerms | 34564 | 1 | — | 0540-pro.js |
| cautionLine | 34570 | 4 | — | 0540-pro.js |
| joinSentences | 34575 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34580 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34592 | 1 | — | 0540-pro.js |
| PRO_LINE | 34594 | 24 | — | 0540-pro.js |
| PRO_INFO | 34619 | 32 | — | 0540-pro.js |
| proFeatures | 34655 | 7 | — | 0540-pro.js |
| proIco | 34685 | 6 | — | 0540-pro.js |
| freeFeatures | 34692 | 6 | — | 0540-pro.js |
| openPro | 34698 | 7 | — | 0540-pro.js |
| proStrip | 34709 | 18 | — | 0540-pro.js |
| fillPro | 34727 | 78 | — | 0540-pro.js |
| buyPro | 34805 | 4 | — | 0540-pro.js |
| restorePro | 34809 | 5 | — | 0540-pro.js |
| proChanged | 34815 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34831 | 30 | — | 0550-export.js |
| plainNumber | 34866 | 4 | — | 0550-export.js |
| clearHistImport | 34878 | 4 | histImport | 0550-export.js |
| importHistory | 34882 | 6 | histImport | 0550-export.js |
| csvContext | 34903 | 6 | — | 0550-export.js |
| readContext | 34909 | 13 | — | 0550-export.js |
| mapSnapshot | 34922 | 1 | — | 0550-export.js |
| fitFormOk | 34927 | 1 | — | 0550-export.js |
| histArith | 34933 | 28 | — | 0550-export.js |
| histValueOk | 34961 | 1 | — | 0550-export.js |
| histDec | 34969 | 1 | — | 0550-export.js |
| histKindCell | 34977 | 1 | — | 0550-export.js |
| histValueCell | 34984 | 1 | — | 0550-export.js |
| histSolFits | 34987 | 9 | — | 0550-export.js |
| histValueFits | 34999 | 21 | — | 0550-export.js |
| histToolFromFile | 35024 | 15 | — | 0550-export.js |
| histKeyExpr | 35040 | 1 | — | 0550-export.js |
| histFromComma | 35042 | 7 | — | 0550-export.js |
| histFromFile | 35053 | 6 | — | 0550-export.js |
| histExprFromFile | 35062 | 4 | — | 0550-export.js |
| histMinute | 35068 | 1 | — | 0550-export.js |
| histFileSame | 35081 | 23 | — | 0550-export.js |
| histAnswerKey | 35107 | 6 | — | 0550-export.js |
| histSameLine | 35116 | 2 | — | 0550-export.js |
| renumberRead | 35122 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35137 | 6 | — | 0550-export.js |
| parseHistoryFile | 35144 | 91 | — | 0550-export.js |
| histCsvKey | 35260 | 1 | — | 0550-export.js |
| readHistoryFile | 35269 | 85 | histPinned | 0550-export.js |
| historyFileText | 35358 | 1 | — | 0550-export.js |
| exportHistory | 35361 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35392 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35397 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35405 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35415 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35421 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35430 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35448 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35478 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35501 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35508 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35543 | 7 | — | 0570-back-pause.js |
| resetKeys | 35554 | 5 | — | 0570-back-pause.js |
| resetSheet | 35559 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35584 | 12 | — | 0570-back-pause.js |
| undoReady | 35598 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35602 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35604 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35607 | 7 | — | 0570-back-pause.js |
| resetAll | 35614 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35644 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35653 | 23 | — | 0570-back-pause.js |
| defsOf | 35676 | 1 | — | 0570-back-pause.js |
| namesGone | 35678 | 10 | — | 0570-back-pause.js |
| putBackLater | 35691 | 7 | — | 0570-back-pause.js |
| lostSheet | 35700 | 10 | — | 0570-back-pause.js |
| resetUndo | 35710 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35771 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35780 | 4 | — | 0570-back-pause.js |
| plainObj | 35784 | 1 | — | 0570-back-pause.js |
| keptInner | 35786 | 1 | — | 0570-back-pause.js |
| nameOk | 35788 | 1 | — | 0570-back-pause.js |
| textOk | 35789 | 1 | — | 0570-back-pause.js |
| defVarOk | 35790 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35791 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35794 | 2 | — | 0570-back-pause.js |
| backupValue | 35797 | 56 | — | 0570-back-pause.js |
| backupCheck | 35856 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35905 | 4 | — | 0570-back-pause.js |
| utf8Size | 35930 | 10 | — | 0570-back-pause.js |
| megabytes | 35940 | 1 | — | 0570-back-pause.js |
| groupedInt | 35941 | 1 | — | 0570-back-pause.js |
| backupOver | 35943 | 35 | — | 0570-back-pause.js |
| backupData | 35979 | 24 | — | 0570-back-pause.js |
| backupExport | 36003 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36040 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36054 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36072 | 13 | — | 0570-back-pause.js |
| backupArrived | 36086 | 7 | — | 0570-back-pause.js |
| backupSheet | 36094 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36124 | 1 | — | 0570-back-pause.js |
| defineEach | 36126 | 12 | — | 0570-back-pause.js |
| backupApply | 36138 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36189 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36190 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36223 | 3 | — | 0580-boot.js |
| activeSkin | 36226 | 1 | — | 0580-boot.js |
| skinFace | 36228 | 6 | — | 0580-boot.js |
| openSettingAt | 36235 | 8 | — | 0580-boot.js |
| openThemes | 36244 | 5 | — | 0580-boot.js |
| closeSkinTip | 36254 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36255 | 21 | skinTip | 0580-boot.js |
| tellBars | 36279 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36289 | 7 | — | 0580-boot.js |
| addKeyHint | 36297 | 4 | — | 0580-boot.js |
| syncKeyHints | 36301 | 6 | — | 0580-boot.js |
| fitKeyHints | 36309 | 13 | — | 0580-boot.js |
| applyTheme | 36323 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36354 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36378 | 20 | — | 0580-boot.js |
| chooseLanguage | 36401 | 5 | — | 0580-boot.js |
| langAutoLabel | 36407 | 5 | — | 0580-boot.js |
| langAutoNote | 36412 | 1 | — | 0580-boot.js |
| setLanguage | 36413 | 25 | — | 0580-boot.js |
| boot | 36462 | 28 | — | 0580-boot.js |
| startupMark | 36495 | 8 | — | 0580-boot.js |
| startEngine | 36503 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
