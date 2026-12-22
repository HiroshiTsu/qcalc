# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,544、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22736 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30542 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29571 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24121 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22480 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5159 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27429 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25548 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34039 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16292 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13406 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21566 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24766 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32288 | 193 | tools | 0480-tools-1.js |
| openWhole | 8872 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18885 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20559 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31280 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19650 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16515 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21358 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29171 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11190 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25857 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32046 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17080 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16037 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15791 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14086 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21032 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11352 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27663 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10624 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26030 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8008 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26158 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29444 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12263 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36172 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5136 | 3 | 2 | commit, commitWork |
| stopping | 5136 | 3 | 2 | commit, commitWork |
| skinTip | 36237 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5136 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11723 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12263 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34859 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26873 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34372 | 3 | 1 | startEngine |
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
| announce | 5742 | 7 | — | 0110-giac-2.js |
| formBoxes | 5775 | 1 | — | 0110-giac-2.js |
| cfRow | 5777 | 1 | — | 0110-giac-2.js |
| cfCol | 5778 | 1 | — | 0110-giac-2.js |
| cfOp | 5779 | 1 | — | 0110-giac-2.js |
| cfBig | 5780 | 1 | — | 0110-giac-2.js |
| cfT | 5781 | 1 | — | 0110-giac-2.js |
| cfLbl | 5782 | 1 | — | 0110-giac-2.js |
| textWidth | 5882 | 1 | — | 0110-giac-2.js |
| cfTeX | 5884 | 1 | — | 0110-giac-2.js |
| renderTeX | 5885 | 4 | — | 0110-giac-2.js |
| scanBox | 5893 | 11 | — | 0110-giac-2.js |
| boxText | 5905 | 5 | — | 0110-giac-2.js |
| isName | 5910 | 1 | — | 0110-giac-2.js |
| asUnknown | 5913 | 5 | — | 0110-giac-2.js |
| formUnknown | 5921 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5923 | 9 | — | 0110-giac-2.js |
| formVar | 5933 | 5 | — | 0110-giac-2.js |
| formValue | 5938 | 10 | — | 0110-giac-2.js |
| eqNames | 5949 | 4 | — | 0110-giac-2.js |
| countEq | 5953 | 1 | — | 0110-giac-2.js |
| formProblems | 5955 | 36 | — | 0110-giac-2.js |
| formMissing | 5992 | 9 | — | 0110-giac-2.js |
| openForm | 6002 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6125 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6187 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6211 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6261 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6265 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6300 | 7 | — | 0110-giac-2.js |
| showCellPos | 6307 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6312 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6340 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6350 | 1 | — | 0110-giac-2.js |
| buildEquations | 6351 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6385 | 2 | — | 0110-giac-2.js |
| removeEquation | 6387 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6398 | 6 | — | 0110-giac-2.js |
| eqSide | 6405 | 5 | — | 0110-giac-2.js |
| solveExpr | 6410 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6424 | 4 | — | 0110-giac-2.js |
| closeForm | 6428 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6440 | 4 | — | 0110-giac-2.js |
| focusBox | 6447 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6456 | 11 | — | 0110-giac-2.js |
| formEnter | 6470 | 17 | — | 0110-giac-2.js |
| formChanged | 6487 | 67 | — | 0110-giac-2.js |
| revealResult | 6558 | 14 | — | 0110-giac-2.js |
| formInsert | 6573 | 17 | — | 0110-giac-2.js |
| formCalculate | 6590 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6623 | 8 | — | 0110-giac-2.js |
| formRestore | 6631 | 8 | — | 0110-giac-2.js |
| formRemember | 6640 | 19 | — | 0110-giac-2.js |
| keepDraft | 6662 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6667 | 5 | — | 0110-giac-2.js |
| formStep | 6673 | 14 | — | 0110-giac-2.js |
| formClear | 6687 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6698 | 23 | — | 0110-giac-2.js |
| matrixCells | 6722 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6732 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6745 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6762 | 11 | — | 0110-giac-2.js |
| pasteValue | 6775 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6783 | 10 | — | 0110-giac-2.js |
| pastedValues | 6794 | 12 | — | 0110-giac-2.js |
| pasteText | 6808 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6814 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6881 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6890 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6919 | 27 | — | 0110-giac-2.js |
| parseBlock | 6946 | 17 | — | 0110-giac-2.js |
| formPaste | 6963 | 42 | — | 0110-giac-2.js |
| splitTop | 7007 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7018 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7061 | 8 | — | 0110-giac-2.js |
| hasX | 7075 | 1 | — | 0110-giac-2.js |
| hasVar | 7076 | 1 | — | 0110-giac-2.js |
| r6 | 7077 | 1 | — | 0110-giac-2.js |
| eqVars | 7078 | 4 | — | 0110-giac-2.js |
| formGraphable | 7082 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7102 | 11 | — | 0110-giac-2.js |
| around | 7113 | 1 | — | 0110-giac-2.js |
| pairText | 7114 | 1 | — | 0110-giac-2.js |
| formGraph | 7115 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7199 | 11 | — | 0120-giac-3.js |
| plotSystem | 7211 | 15 | — | 0120-giac-3.js |
| matrixRows | 7237 | 15 | — | 0120-giac-3.js |
| graphRoute | 7252 | 32 | — | 0120-giac-3.js |
| graphOf | 7284 | 23 | — | 0120-giac-3.js |
| graphLabel | 7308 | 2 | — | 0120-giac-3.js |
| plottable | 7315 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7324 | 1 | — | 0120-giac-3.js |
| beforeClose | 7326 | 4 | — | 0120-giac-3.js |
| selectBox | 7332 | 17 | — | 0120-giac-3.js |
| firstPart | 7351 | 5 | — | 0120-giac-3.js |
| referenceParts | 7369 | 1 | — | 0120-giac-3.js |
| referenceText | 7370 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7371 | 1 | — | 0120-giac-3.js |
| lineRefs | 7373 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7374 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7396 | 16 | — | 0120-giac-3.js |
| rowValue | 7442 | 7 | — | 0120-giac-3.js |
| insertText | 7452 | 7 | — | 0120-giac-3.js |
| wrapValue | 7459 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7473 | 7 | — | 0120-giac-3.js |
| roundHowText | 7481 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7487 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7512 | 4 | — | 0120-giac-3.js |
| halfUlp | 7517 | 5 | — | 0120-giac-3.js |
| keptValue | 7529 | 7 | — | 0120-giac-3.js |
| applyUnc | 7538 | 10 | — | 0120-giac-3.js |
| settlePM | 7552 | 1 | — | 0120-giac-3.js |
| settleUnc | 7557 | 21 | — | 0120-giac-3.js |
| pmRight | 7596 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7597 | 1 | — | 0120-giac-3.js |
| lossKind | 7598 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7613 | 1 | — | 0120-giac-3.js |
| lossFound | 7616 | 17 | — | 0120-giac-3.js |
| settleLoss | 7635 | 31 | — | 0120-giac-3.js |
| lossPreview | 7668 | 6 | — | 0120-giac-3.js |
| decParts | 7676 | 6 | — | 0120-giac-3.js |
| sigDigits | 7683 | 1 | — | 0120-giac-3.js |
| roundSig | 7685 | 12 | — | 0120-giac-3.js |
| decAgree | 7698 | 7 | — | 0120-giac-3.js |
| curPrecision | 7706 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7710 | 1 | — | 0120-giac-3.js |
| ansBack | 7726 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7744 | 1 | — | 0120-giac-3.js |
| bigGet | 7750 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7753 | 1 | — | 0120-giac-3.js |
| bigTried | 7754 | 1 | — | 0120-giac-3.js |
| hpGet | 7755 | 1 | — | 0120-giac-3.js |
| selUnc | 7759 | 5 | — | 0120-giac-3.js |
| lineUsable | 7765 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7767 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7771 | 5 | — | 0120-giac-3.js |
| refApprox | 7777 | 12 | — | 0120-giac-3.js |
| refineRefs | 7793 | 31 | — | 0120-giac-3.js |
| askExact | 7830 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7837 | 8 | — | 0120-giac-3.js |
| knowSure | 7847 | 17 | — | 0120-giac-3.js |
| sureRefs | 7865 | 1 | — | 0120-giac-3.js |
| lineAgain | 7871 | 1 | — | 0120-giac-3.js |
| bigExact | 7872 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7914 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7926 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7932 | 4 | — | 0120-giac-3.js |
| insertResult | 7937 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7975 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7984 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7986 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7992 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7993 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8001 | 1 | — | 0120-giac-3.js |
| renderHistory | 8009 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8048 | 4 | — | 0120-giac-3.js |
| drawOlder | 8052 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8067 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8071 | 12 | — | 0120-giac-3.js |
| historyItem | 8084 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8147 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8173 | 16 | — | 0120-giac-3.js |
| oneItems | 8195 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8196 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8197 | 11 | — | 0120-giac-3.js |
| oneLines | 8208 | 14 | — | 0120-giac-3.js |
| edgeFade | 8224 | 6 | — | 0120-giac-3.js |
| fadeSel | 8234 | 1 | — | 0120-giac-3.js |
| fadesIn | 8235 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8248 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8257 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8283 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8334 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8335 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8343 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8377 | 92 | — | 0120-giac-3.js |
| functionOfX | 8472 | 8 | — | 0120-giac-3.js |
| outerParens | 8481 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8500 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8559 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8569 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8579 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8592 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8596 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8608 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8621 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8624 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8644 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8650 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8651 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8658 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8687 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8688 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8692 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8712 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8825 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8872 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9061 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9126 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9158 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9179 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10291 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10303 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10326 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10329 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10333 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10354 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10355 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10367 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10378 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10440 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10479 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10608 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10650 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10657 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10658 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10671 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10672 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10673 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10679 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10705 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10713 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10779 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10821 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10830 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10839 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10848 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10858 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10872 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10888 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10893 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10905 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10906 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10907 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10909 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10912 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10919 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10931 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10932 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10934 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10943 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10946 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10957 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10958 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10975 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10991 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11006 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11020 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11021 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11023 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11070 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11088 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11096 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11117 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11118 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11129 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11142 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11176 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11190 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11344 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11353 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11371 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11380 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11401 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11407 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11428 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11434 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11444 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11459 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11491 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11496 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11535 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11564 | 17 | — | 0150-a-line-of-the.js |
| panel | 11583 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11628 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11695 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11703 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11724 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11729 | 14 | — | 0160-examples.js |
| runStarter | 11743 | 6 | nextOpts | 0160-examples.js |
| useExample | 11893 | 5 | — | 0160-examples.js |
| openExamples | 11898 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11932 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11967 | 7 | — | 0170-catalogs.js |
| catName | 12011 | 1 | — | 0170-catalogs.js |
| openCatalog | 12130 | 73 | — | 0170-catalogs.js |
| catalogRow | 12203 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12236 | 11 | — | 0170-catalogs.js |
| useItem | 12247 | 5 | — | 0170-catalogs.js |
| unitText | 12289 | 5 | — | 0170-catalogs.js |
| loadSugData | 12294 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12301 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12329 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12345 | 15 | — | 0170-catalogs.js |
| unitsIn | 12362 | 14 | — | 0170-catalogs.js |
| unitNote | 12376 | 1 | — | 0170-catalogs.js |
| conversionChips | 12378 | 13 | — | 0170-catalogs.js |
| nameChips | 12393 | 40 | — | 0170-catalogs.js |
| unitCategory | 12434 | 4 | — | 0170-catalogs.js |
| showSuggest | 12438 | 11 | — | 0170-catalogs.js |
| applySuggest | 12450 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12471 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12513 | 62 | — | 0170-catalogs.js |
| argContext | 12580 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12598 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12634 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12662 | 1 | — | 0180-plot.js |
| topParts | 12664 | 12 | — | 0180-plot.js |
| topEquals | 12677 | 9 | — | 0180-plot.js |
| lineItems | 12689 | 28 | — | 0180-plot.js |
| equal2dKey | 12721 | 1 | — | 0180-plot.js |
| equal2dFor | 12722 | 9 | — | 0180-plot.js |
| plotItems | 12731 | 7 | — | 0180-plot.js |
| itemDefines | 12741 | 1 | — | 0180-plot.js |
| boxKind | 12755 | 1 | — | 0180-plot.js |
| tRange | 12757 | 1 | — | 0180-plot.js |
| sampleCurve | 12759 | 27 | — | 0180-plot.js |
| marchCells | 12788 | 48 | — | 0180-plot.js |
| gridAxis | 12836 | 1 | — | 0180-plot.js |
| computeImplicit | 12838 | 50 | — | 0180-plot.js |
| implicitWindow | 12889 | 8 | — | 0180-plot.js |
| shownExpr | 12900 | 1 | — | 0180-plot.js |
| setItems | 12901 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12942 | 1 | — | 0190-sliders.js |
| sliderLetters | 12944 | 13 | — | 0190-sliders.js |
| withSliders | 12958 | 4 | — | 0190-sliders.js |
| sliderOf | 12965 | 9 | — | 0190-sliders.js |
| sliderSet | 12974 | 5 | — | 0190-sliders.js |
| sliderValues | 12979 | 5 | — | 0190-sliders.js |
| sliderShown | 12984 | 1 | — | 0190-sliders.js |
| sliderBox | 12987 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13113 | 22 | — | 0190-sliders.js |
| sliderGif | 13137 | 39 | — | 0190-sliders.js |
| frameWithBand | 13177 | 12 | — | 0190-sliders.js |
| closedCurve | 13191 | 6 | — | 0190-sliders.js |
| selfCrossings | 13203 | 35 | — | 0190-sliders.js |
| crossesItself | 13238 | 38 | — | 0190-sliders.js |
| overlapShare | 13279 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13315 | 1 | — | 0190-sliders.js |
| curveValue | 13316 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13332 | 23 | — | 0190-sliders.js |
| computeCurves | 13355 | 12 | — | 0190-sliders.js |
| curvesBox | 13368 | 8 | — | 0190-sliders.js |
| drawCurves | 13376 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13396 | 10 | — | 0190-sliders.js |
| openPlot | 13406 | 200 | — | 0190-sliders.js |
| openPlotWith | 13614 | 30 | — | 0190-sliders.js |
| askEngine | 13650 | 4 | — | 0190-sliders.js |
| numValue | 13658 | 4 | — | 0190-sliders.js |
| exactText | 13663 | 4 | — | 0190-sliders.js |
| applyPending | 13668 | 45 | — | 0190-sliders.js |
| compute | 13713 | 92 | — | 0190-sliders.js |
| autoView | 13805 | 50 | — | 0190-sliders.js |
| ctlRoom | 13856 | 4 | — | 0190-sliders.js |
| withoutRoom | 13861 | 5 | — | 0190-sliders.js |
| gifRoom | 13867 | 5 | — | 0190-sliders.js |
| niceStep | 13872 | 6 | — | 0190-sliders.js |
| engineNum | 13879 | 3 | — | 0190-sliders.js |
| fmt | 13883 | 7 | — | 0190-sliders.js |
| gridValues | 13892 | 8 | — | 0190-sliders.js |
| viewOk | 13901 | 4 | — | 0190-sliders.js |
| draw | 13905 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14016 | 27 | — | 0190-sliders.js |
| shortValue | 14045 | 10 | — | 0190-sliders.js |
| zoom | 14055 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14086 | 134 | — | 0190-sliders.js |
| showPoint | 14220 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14246 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14295 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14296 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14301 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14317 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14321 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14322 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14337 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14366 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14376 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14397 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14449 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14454 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14456 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14465 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14476 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14487 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14498 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14523 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14538 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14559 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14566 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14573 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14592 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14612 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14625 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14654 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14659 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14672 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14680 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14682 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14701 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14724 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14730 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14738 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14757 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14788 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14800 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14813 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14815 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14820 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14826 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14827 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14829 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14830 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14837 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14855 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14882 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14950 | 56 | — | 0230-area.js |
| syncAreaBox | 15007 | 8 | — | 0230-area.js |
| setAreaOpen | 15017 | 11 | — | 0230-area.js |
| revToggled | 15030 | 11 | — | 0230-area.js |
| revFailed | 15049 | 6 | — | 0230-area.js |
| revLit | 15055 | 1 | — | 0230-area.js |
| revTo3d | 15056 | 25 | — | 0230-area.js |
| revHint | 15083 | 13 | — | 0230-area.js |
| revReady | 15098 | 7 | — | 0230-area.js |
| buildShapes | 15109 | 27 | — | 0230-area.js |
| buildShapes2d | 15136 | 1 | — | 0230-area.js |
| drawShape2d | 15139 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15150 | 19 | — | 0230-area.js |
| areaG | 15169 | 1 | — | 0230-area.js |
| areaTyped | 15173 | 1 | — | 0230-area.js |
| areaPairChanged | 15174 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15241 | 16 | — | 0230-area.js |
| findCrossings | 15261 | 34 | — | 0230-area.js |
| crossingsOver | 15298 | 12 | — | 0230-area.js |
| niceNumber | 15312 | 14 | — | 0230-area.js |
| short | 15326 | 1 | — | 0230-area.js |
| numberPart | 15328 | 4 | — | 0230-area.js |
| splitRoots | 15333 | 8 | — | 0230-area.js |
| computeArea | 15344 | 10 | — | 0230-area.js |
| areaKey | 15355 | 4 | — | 0230-area.js |
| showAreaMode | 15359 | 7 | — | 0230-area.js |
| setAreaMode | 15366 | 11 | — | 0230-area.js |
| revealArea | 15378 | 9 | — | 0230-area.js |
| computeAreaOnly | 15388 | 75 | — | 0230-area.js |
| seriesY | 15465 | 11 | — | 0230-area.js |
| drawArea | 15476 | 88 | — | 0230-area.js |
| fmtK | 15565 | 5 | — | 0230-area.js |
| revState | 15571 | 4 | — | 0230-area.js |
| revUndoable | 15575 | 12 | — | 0230-area.js |
| revRestore | 15587 | 7 | — | 0230-area.js |
| revOpen | 15595 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15614 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15615 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15617 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15622 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15634 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15637 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15651 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15685 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15692 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15700 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15720 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15730 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15734 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15789 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15791 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15929 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15956 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16037 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16181 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16213 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16226 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16242 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16243 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16245 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16257 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16270 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16277 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16281 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16292 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16498 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16515 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16681 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16699 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16702 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16726 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16746 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16753 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16778 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16791 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16857 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16971 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17006 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17019 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17049 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17071 | 1 | — | 0260-volume.js |
| shapeTo3d | 17073 | 7 | — | 0260-volume.js |
| buildVolume3d | 17080 | 143 | — | 0260-volume.js |
| volumeAuto | 17225 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17237 | 6 | — | 0260-volume.js |
| drawSphere | 17245 | 25 | — | 0260-volume.js |
| clearVolume | 17271 | 8 | — | 0260-volume.js |
| setVolumeShade | 17281 | 15 | — | 0260-volume.js |
| solidNow | 17304 | 7 | — | 0260-volume.js |
| showSolidValues | 17311 | 17 | — | 0260-volume.js |
| solidRefresh | 17329 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17334 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17341 | 30 | — | 0260-volume.js |
| volumeSetup | 17372 | 10 | — | 0260-volume.js |
| realRegion | 17392 | 10 | — | 0260-volume.js |
| findRealRegion | 17402 | 58 | — | 0260-volume.js |
| signChanges | 17461 | 9 | — | 0260-volume.js |
| polar | 17470 | 1 | — | 0260-volume.js |
| regionExpr | 17473 | 6 | — | 0260-volume.js |
| regionNumeric | 17481 | 10 | — | 0260-volume.js |
| regionDigits | 17492 | 1 | — | 0260-volume.js |
| regionExact | 17498 | 1 | — | 0260-volume.js |
| regionIntegral | 17501 | 9 | — | 0260-volume.js |
| aboutValue | 17511 | 1 | — | 0260-volume.js |
| computeVolume | 17514 | 32 | — | 0260-volume.js |
| encOffer | 17549 | 9 | — | 0260-volume.js |
| computeSurface | 17560 | 64 | — | 0260-volume.js |
| encD | 17647 | 1 | — | 0260-volume.js |
| encGrid | 17649 | 5 | — | 0260-volume.js |
| encParts | 17655 | 22 | — | 0260-volume.js |
| encEdge | 17679 | 14 | — | 0260-volume.js |
| nearSimples | 17694 | 12 | — | 0260-volume.js |
| nearSimple | 17706 | 1 | — | 0260-volume.js |
| shiftSq | 17708 | 1 | — | 0260-volume.js |
| encValues | 17710 | 1 | — | 0260-volume.js |
| encRound | 17712 | 39 | — | 0260-volume.js |
| encRect | 17753 | 33 | — | 0260-volume.js |
| encSum | 17788 | 28 | — | 0260-volume.js |
| encNumeric | 17818 | 6 | — | 0260-volume.js |
| encText | 17825 | 12 | — | 0260-volume.js |
| encExpr | 17839 | 13 | — | 0260-volume.js |
| encIntegral | 17854 | 20 | — | 0260-volume.js |
| encRegion | 17877 | 34 | — | 0260-volume.js |
| computeEnclosed | 17912 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18002 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18003 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18016 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18028 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18049 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18051 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18150 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18222 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18239 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18239 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18241 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18248 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18263 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18271 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18277 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18311 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18321 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18333 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18417 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18423 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18432 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18505 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18507 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18516 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18541 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18572 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18638 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18658 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18671 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18682 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18683 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18689 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18739 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18740 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18746 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18770 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18779 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18810 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18817 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18820 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18827 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18845 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18849 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18872 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18879 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18884 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18885 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19068 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19081 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19131 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19139 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19155 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19189 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19207 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19208 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19215 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19221 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19233 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19238 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19253 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19272 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19293 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19343 | 10 | — | 0290-3d-plot-1.js |
| labText | 19354 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19357 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19358 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19369 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19384 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19389 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19408 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19423 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19452 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19454 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19456 | 1 | — | 0290-3d-plot-1.js |
| digits | 19458 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19468 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19472 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19479 | 29 | — | 0290-3d-plot-1.js |
| digText | 19509 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19518 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19520 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19522 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19526 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19538 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19618 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19627 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19643 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19650 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19819 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19846 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19875 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19896 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19908 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19921 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19934 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19994 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19997 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20026 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20104 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20135 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20177 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20223 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20230 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20236 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20245 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20250 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20256 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20257 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20258 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20262 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20263 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20264 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20272 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20324 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20348 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20405 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20435 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20466 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20490 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20497 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20552 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20559 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20770 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20789 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20832 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20835 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20836 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20838 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20842 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20848 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20963 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21012 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21032 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21167 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21180 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21237 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21358 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21523 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21566 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21766 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21787 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21789 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21800 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21819 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21850 | 1 | — | 0310-3d-plot-3.js |
| pp | 21852 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21855 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21862 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21872 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21879 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21917 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21957 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21965 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21972 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22002 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22004 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22011 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22028 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22042 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22117 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22232 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22302 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22331 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22384 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22409 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22468 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22480 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22732 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22736 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23519 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23532 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23553 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23584 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23804 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23805 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23807 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23816 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23817 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23819 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23822 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23823 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23829 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23841 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23887 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23901 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23921 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23944 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23968 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23989 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24004 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24024 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24049 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24059 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24082 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24095 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24121 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24651 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24657 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24659 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24678 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24736 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24740 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24746 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24754 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24766 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24968 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24971 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24974 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24975 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24976 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25002 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25009 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25021 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25030 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25050 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25073 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25079 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25083 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25102 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25140 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25184 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25218 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25220 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25221 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25227 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25229 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25241 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25254 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25266 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25277 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25296 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25309 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25331 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25338 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25350 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25355 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25400 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25428 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25443 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25480 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25548 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25761 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25786 | 14 | — | 0380-user-definitions.js |
| noteNames | 25801 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25817 | 26 | — | 0380-user-definitions.js |
| renameDef | 25847 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25856 | 1 | — | 0380-user-definitions.js |
| openDefs | 25857 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26004 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26012 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26031 | 9 | — | 0390-exchange-rates.js |
| openRates | 26040 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26074 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26084 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26085 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26094 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26105 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26115 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26159 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26180 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26192 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26205 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26218 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26219 | 28 | — | 0400-history-search-selection.js |
| selKey | 26252 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26253 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26277 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26302 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26310 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26338 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26346 | 12 | — | 0400-history-search-selection.js |
| selMore | 26358 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26431 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26436 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26448 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26449 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26465 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26474 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26499 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26524 | 12 | — | 0410-memory-keys.js |
| showMemory | 26536 | 6 | — | 0410-memory-keys.js |
| memOp | 26548 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26565 | 3 | — | 0410-memory-keys.js |
| memAdd | 26568 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26618 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26635 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26645 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26651 | 5 | — | 0420-what-is-new.js |
| closeNews | 26658 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26659 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26704 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26727 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26728 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26731 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26742 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26744 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26773 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26783 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26788 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26797 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26849 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26865 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26874 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26883 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26901 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26923 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26941 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26950 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26967 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26970 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26976 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26985 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26995 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27006 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27030 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27051 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27052 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27066 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27072 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27078 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27093 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27197 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27204 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27232 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27238 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27247 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27254 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27263 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27268 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27273 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27274 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27275 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27284 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27289 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27300 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27307 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27331 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27334 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27351 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27382 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27389 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27392 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27395 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27399 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27410 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27429 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27648 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27666 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27668 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27676 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27679 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27688 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27695 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27702 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27730 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27731 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27735 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27747 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27761 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27823 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27856 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27945 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27958 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27991 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28054 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28056 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28092 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28099 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28105 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28107 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28125 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28138 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28144 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28148 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28152 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28213 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28223 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28233 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28336 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28411 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28461 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28534 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28574 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28579 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28585 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28643 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28650 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28652 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28672 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28673 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28674 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28676 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28679 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28680 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28726 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28741 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28745 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28751 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28757 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28803 | 1 | — | 0450-conversion.js |
| fuelFrom | 28804 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28807 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28826 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28828 | 5 | — | 0460-statistics-1.js |
| statNum | 28834 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28849 | 5 | — | 0460-statistics-1.js |
| statVal | 28858 | 4 | — | 0460-statistics-1.js |
| statPlain | 28870 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28881 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28893 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28905 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28918 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28925 | 4 | — | 0460-statistics-1.js |
| statMedian | 28935 | 1 | — | 0460-statistics-1.js |
| statSum | 28939 | 5 | — | 0460-statistics-1.js |
| statOne | 28945 | 17 | — | 0460-statistics-1.js |
| allSame | 28965 | 1 | — | 0460-statistics-1.js |
| statLine | 28968 | 17 | — | 0460-statistics-1.js |
| statR2 | 28987 | 10 | — | 0460-statistics-1.js |
| statModels | 28998 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29117 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29127 | 14 | — | 0460-statistics-1.js |
| slipKey | 29169 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29171 | 155 | — | 0460-statistics-1.js |
| importDecode | 29341 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29358 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29379 | 7 | — | 0460-statistics-1.js |
| importParse | 29387 | 33 | — | 0460-statistics-1.js |
| importFailText | 29420 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29431 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29446 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29521 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29545 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29551 | 2 | — | 0460-statistics-1.js |
| noteWord | 29555 | 1 | — | 0460-statistics-1.js |
| noteUses | 29557 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29571 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30247 | 9 | — | 0460-statistics-1.js |
| DISTS | 30257 | 7 | — | 0460-statistics-1.js |
| distCheck | 30266 | 7 | — | 0460-statistics-1.js |
| distPdf | 30274 | 14 | — | 0460-statistics-1.js |
| distMoments | 30309 | 7 | — | 0470-statistics-2.js |
| distRange | 30316 | 8 | — | 0470-statistics-2.js |
| distExpr | 30330 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30347 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30390 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30418 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30434 | 8 | — | 0470-statistics-2.js |
| tickNum | 30442 | 1 | — | 0470-statistics-2.js |
| binStep | 30446 | 10 | — | 0470-statistics-2.js |
| statPoly | 30457 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30478 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30480 | 1 | — | 0470-statistics-2.js |
| statsNow | 30486 | 1 | — | 0470-statistics-2.js |
| statsWith | 30493 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30505 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30528 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30542 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31280 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31657 | 1 | — | 0480-tools-1.js |
| toolMatches | 31658 | 6 | — | 0480-tools-1.js |
| toolTexts | 31669 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31682 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31691 | 4 | — | 0480-tools-1.js |
| toolMoment | 31700 | 1 | — | 0480-tools-1.js |
| toolCopy | 31701 | 1 | — | 0480-tools-1.js |
| toolKeep | 31702 | 1 | — | 0480-tools-1.js |
| toolMemo | 31704 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31705 | 1 | — | 0480-tools-1.js |
| itApi | 31706 | 8 | — | 0480-tools-1.js |
| loadCAD | 31715 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31721 | 4 | — | 0480-tools-1.js |
| cadApi | 31725 | 12 | — | 0480-tools-1.js |
| openCAD | 31737 | 4 | — | 0480-tools-1.js |
| pickCad | 31743 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31768 | 8 | — | 0480-tools-1.js |
| cadArrived | 31776 | 26 | — | 0480-tools-1.js |
| loadAR | 31803 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31806 | 4 | — | 0480-tools-1.js |
| arApi | 31812 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31819 | 3 | — | 0480-tools-1.js |
| loadTech | 31825 | 4 | — | 0480-tools-1.js |
| jsonOf | 31829 | 1 | — | 0480-tools-1.js |
| techApi | 31830 | 23 | — | 0480-tools-1.js |
| openTech | 31853 | 3 | — | 0480-tools-1.js |
| addToolLine | 31858 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31872 | 1 | — | 0480-tools-1.js |
| itKindOf | 31877 | 15 | — | 0480-tools-1.js |
| itWork | 31892 | 4 | — | 0480-tools-1.js |
| itPreview | 31897 | 8 | — | 0480-tools-1.js |
| itCommit | 31906 | 8 | — | 0480-tools-1.js |
| updateItBand | 31917 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31933 | 3 | — | 0480-tools-1.js |
| useTool | 31936 | 11 | — | 0480-tools-1.js |
| toolRow | 31947 | 5 | — | 0480-tools-1.js |
| openTools | 31952 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32018 | 2 | — | 0480-tools-1.js |
| PV | 32021 | 23 | — | 0480-tools-1.js |
| PHYS | 32046 | 144 | — | 0480-tools-1.js |
| sigDigits | 32191 | 8 | — | 0480-tools-1.js |
| sigRound | 32201 | 13 | — | 0480-tools-1.js |
| unitShow | 32215 | 1 | — | 0480-tools-1.js |
| supNum | 32216 | 1 | — | 0480-tools-1.js |
| unitDim | 32219 | 8 | — | 0480-tools-1.js |
| physValue | 32229 | 11 | — | 0480-tools-1.js |
| physParse | 32241 | 6 | — | 0480-tools-1.js |
| physSolve | 32248 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32288 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32489 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32490 | 1 | — | 0480-tools-1.js |
| prRng | 32493 | 5 | — | 0480-tools-1.js |
| prGcd | 32498 | 1 | — | 0480-tools-1.js |
| prQ | 32499 | 1 | — | 0480-tools-1.js |
| prQtext | 32500 | 1 | — | 0480-tools-1.js |
| prPoly | 32503 | 9 | — | 0480-tools-1.js |
| prMake | 32513 | 75 | — | 0480-tools-1.js |
| prSteps | 32589 | 1 | — | 0480-tools-1.js |
| prAsk | 32590 | 6 | — | 0480-tools-1.js |
| prAnswer | 32597 | 8 | — | 0480-tools-1.js |
| prParts | 32606 | 7 | — | 0480-tools-1.js |
| prJudge | 32614 | 23 | — | 0480-tools-1.js |
| prHint | 32638 | 11 | — | 0480-tools-1.js |
| prRedo | 32649 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32650 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32651 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32655 | 2 | — | 0480-tools-1.js |
| prIsIT | 32657 | 1 | — | 0480-tools-1.js |
| prSub | 32658 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32659 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32660 | 76 | — | 0480-tools-1.js |
| prAskIT | 32736 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32762 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32774 | 18 | — | 0480-tools-1.js |
| prHintIT | 32793 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32821 | 32 | — | 0480-tools-1.js |
| itGoName | 32969 | 6 | — | 0490-tools-2.js |
| itGo | 32975 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32980 | 23 | — | 0490-tools-2.js |
| openITIndex | 33003 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33017 | 13 | — | 0490-tools-2.js |
| prPrint | 33030 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33040 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33150 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33234 | 1 | — | 0490-tools-2.js |
| cardOf | 33243 | 1 | — | 0490-tools-2.js |
| levelName | 33244 | 1 | — | 0490-tools-2.js |
| openLearn | 33245 | 30 | — | 0490-tools-2.js |
| cardGraph | 33276 | 34 | — | 0490-tools-2.js |
| cardExample | 33314 | 18 | — | 0490-tools-2.js |
| cardSection | 33332 | 1 | — | 0490-tools-2.js |
| symLearned | 33349 | 1 | — | 0490-tools-2.js |
| symDictInto | 33350 | 26 | — | 0490-tools-2.js |
| symExample | 33380 | 7 | — | 0490-tools-2.js |
| symSlider | 33388 | 25 | — | 0490-tools-2.js |
| openSymCard | 33414 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33441 | 33 | — | 0490-tools-2.js |
| openCard | 33475 | 34 | — | 0490-tools-2.js |
| autoArgs | 33510 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33520 | 27 | — | 0490-tools-2.js |
| keyWhere | 33551 | 8 | — | 0490-tools-2.js |
| howShown | 33559 | 1 | — | 0490-tools-2.js |
| howGo | 33560 | 1 | — | 0490-tools-2.js |
| howRow | 33561 | 9 | — | 0490-tools-2.js |
| cardForLine | 33571 | 24 | — | 0490-tools-2.js |
| cardKeys | 33596 | 1 | — | 0490-tools-2.js |
| cardHow | 33601 | 7 | — | 0490-tools-2.js |
| lsE | 33609 | 1 | — | 0490-tools-2.js |
| lsS | 33610 | 1 | — | 0490-tools-2.js |
| lessonFill | 33621 | 10 | — | 0490-tools-2.js |
| prHow | 33632 | 1 | — | 0490-tools-2.js |
| unitSheet | 33635 | 10 | — | 0490-tools-2.js |
| newestLine | 33648 | 1 | — | 0490-tools-2.js |
| openToolId | 33649 | 1 | — | 0490-tools-2.js |
| open3dTry | 33650 | 7 | — | 0490-tools-2.js |
| needLine | 33657 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33658 | 36 | — | 0490-tools-2.js |
| openAppCard | 33694 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33713 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33718 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33726 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33738 | 8 | — | 0500-lists.js |
| openLists | 33746 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33756 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33822 | 2 | — | 0510-result-actions.js |
| copyActs | 33824 | 1 | — | 0510-result-actions.js |
| valueSheet | 33825 | 6 | — | 0510-result-actions.js |
| resultSheet | 33839 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33852 | 7 | — | 0510-result-actions.js |
| keepResult | 33866 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34039 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34244 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34281 | 10 | — | 0520-settings.js |
| fitBar | 34297 | 8 | — | 0520-settings.js |
| fitEntry | 34315 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34331 | 10 | — | 0520-settings.js |
| precisionSheet | 34342 | 14 | — | 0520-settings.js |
| cycle | 34356 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34382 | 5 | — | 0530-about.js |
| shareApp | 34388 | 6 | — | 0530-about.js |
| sendFeedback | 34396 | 9 | — | 0530-about.js |
| openAbout | 34405 | 51 | — | 0530-about.js |
| loadLicenses | 34457 | 10 | — | 0530-about.js |
| openLicenses | 34467 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34497 | 1 | — | 0540-pro.js |
| proPrompt | 34503 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34540 | 5 | — | 0540-pro.js |
| openTerms | 34548 | 1 | — | 0540-pro.js |
| cautionLine | 34554 | 4 | — | 0540-pro.js |
| joinSentences | 34559 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34564 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34576 | 1 | — | 0540-pro.js |
| PRO_LINE | 34578 | 24 | — | 0540-pro.js |
| PRO_INFO | 34603 | 32 | — | 0540-pro.js |
| proFeatures | 34639 | 7 | — | 0540-pro.js |
| proIco | 34669 | 6 | — | 0540-pro.js |
| freeFeatures | 34676 | 6 | — | 0540-pro.js |
| openPro | 34682 | 7 | — | 0540-pro.js |
| proStrip | 34693 | 18 | — | 0540-pro.js |
| fillPro | 34711 | 78 | — | 0540-pro.js |
| buyPro | 34789 | 4 | — | 0540-pro.js |
| restorePro | 34793 | 5 | — | 0540-pro.js |
| proChanged | 34799 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34815 | 30 | — | 0550-export.js |
| plainNumber | 34850 | 4 | — | 0550-export.js |
| clearHistImport | 34862 | 4 | histImport | 0550-export.js |
| importHistory | 34866 | 6 | histImport | 0550-export.js |
| csvContext | 34887 | 6 | — | 0550-export.js |
| readContext | 34893 | 13 | — | 0550-export.js |
| mapSnapshot | 34906 | 1 | — | 0550-export.js |
| fitFormOk | 34911 | 1 | — | 0550-export.js |
| histArith | 34917 | 28 | — | 0550-export.js |
| histValueOk | 34945 | 1 | — | 0550-export.js |
| histDec | 34953 | 1 | — | 0550-export.js |
| histKindCell | 34961 | 1 | — | 0550-export.js |
| histValueCell | 34968 | 1 | — | 0550-export.js |
| histSolFits | 34971 | 9 | — | 0550-export.js |
| histValueFits | 34983 | 21 | — | 0550-export.js |
| histToolFromFile | 35008 | 15 | — | 0550-export.js |
| histKeyExpr | 35024 | 1 | — | 0550-export.js |
| histFromComma | 35026 | 7 | — | 0550-export.js |
| histFromFile | 35037 | 6 | — | 0550-export.js |
| histExprFromFile | 35046 | 4 | — | 0550-export.js |
| histMinute | 35052 | 1 | — | 0550-export.js |
| histFileSame | 35065 | 23 | — | 0550-export.js |
| histAnswerKey | 35091 | 6 | — | 0550-export.js |
| histSameLine | 35100 | 2 | — | 0550-export.js |
| renumberRead | 35106 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35121 | 6 | — | 0550-export.js |
| parseHistoryFile | 35128 | 91 | — | 0550-export.js |
| histCsvKey | 35244 | 1 | — | 0550-export.js |
| readHistoryFile | 35253 | 85 | histPinned | 0550-export.js |
| historyFileText | 35342 | 1 | — | 0550-export.js |
| exportHistory | 35345 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35376 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35381 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35389 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35399 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35405 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35414 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35432 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35462 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35485 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35492 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35527 | 7 | — | 0570-back-pause.js |
| resetKeys | 35538 | 5 | — | 0570-back-pause.js |
| resetSheet | 35543 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35568 | 12 | — | 0570-back-pause.js |
| undoReady | 35582 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35586 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35588 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35591 | 7 | — | 0570-back-pause.js |
| resetAll | 35598 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35628 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35637 | 23 | — | 0570-back-pause.js |
| defsOf | 35660 | 1 | — | 0570-back-pause.js |
| namesGone | 35662 | 10 | — | 0570-back-pause.js |
| putBackLater | 35675 | 7 | — | 0570-back-pause.js |
| lostSheet | 35684 | 10 | — | 0570-back-pause.js |
| resetUndo | 35694 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35755 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35764 | 4 | — | 0570-back-pause.js |
| plainObj | 35768 | 1 | — | 0570-back-pause.js |
| keptInner | 35770 | 1 | — | 0570-back-pause.js |
| nameOk | 35772 | 1 | — | 0570-back-pause.js |
| textOk | 35773 | 1 | — | 0570-back-pause.js |
| defVarOk | 35774 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35775 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35778 | 2 | — | 0570-back-pause.js |
| backupValue | 35781 | 56 | — | 0570-back-pause.js |
| backupCheck | 35840 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35889 | 4 | — | 0570-back-pause.js |
| utf8Size | 35914 | 10 | — | 0570-back-pause.js |
| megabytes | 35924 | 1 | — | 0570-back-pause.js |
| groupedInt | 35925 | 1 | — | 0570-back-pause.js |
| backupOver | 35927 | 35 | — | 0570-back-pause.js |
| backupData | 35963 | 24 | — | 0570-back-pause.js |
| backupExport | 35987 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36024 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36038 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36056 | 13 | — | 0570-back-pause.js |
| backupArrived | 36070 | 7 | — | 0570-back-pause.js |
| backupSheet | 36078 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36108 | 1 | — | 0570-back-pause.js |
| defineEach | 36110 | 12 | — | 0570-back-pause.js |
| backupApply | 36122 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36173 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36174 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36207 | 3 | — | 0580-boot.js |
| activeSkin | 36210 | 1 | — | 0580-boot.js |
| skinFace | 36212 | 6 | — | 0580-boot.js |
| openSettingAt | 36219 | 8 | — | 0580-boot.js |
| openThemes | 36228 | 5 | — | 0580-boot.js |
| closeSkinTip | 36238 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36239 | 21 | skinTip | 0580-boot.js |
| tellBars | 36263 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36273 | 7 | — | 0580-boot.js |
| addKeyHint | 36281 | 4 | — | 0580-boot.js |
| syncKeyHints | 36285 | 6 | — | 0580-boot.js |
| fitKeyHints | 36293 | 13 | — | 0580-boot.js |
| applyTheme | 36307 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36338 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36362 | 20 | — | 0580-boot.js |
| chooseLanguage | 36385 | 5 | — | 0580-boot.js |
| langAutoLabel | 36391 | 5 | — | 0580-boot.js |
| langAutoNote | 36396 | 1 | — | 0580-boot.js |
| setLanguage | 36397 | 25 | — | 0580-boot.js |
| boot | 36446 | 28 | — | 0580-boot.js |
| startupMark | 36479 | 8 | — | 0580-boot.js |
| startEngine | 36487 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
