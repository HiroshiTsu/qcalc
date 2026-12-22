# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,544、ページの関数の一番上の関数 1,593、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22730 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30537 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29566 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24115 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22474 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5142 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27424 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25543 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34039 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16284 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13400 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24760 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21560 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32288 | 193 | tools | 0480-tools-1.js |
| openWhole | 8867 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18878 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20553 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31275 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19644 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16507 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21352 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29166 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11184 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25852 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32046 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17072 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16029 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15783 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14081 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21026 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11346 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27658 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10619 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26025 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8003 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26153 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29439 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12257 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36172 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5119 | 3 | 2 | commit, commitWork |
| stopping | 5119 | 3 | 2 | commit, commitWork |
| skinTip | 36237 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5119 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11717 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12257 | 1 | 2 | invalidateCatalogs, loadSugData |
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
| digitsSeen | 26868 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34372 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1609 | 2 | 1 | showPreview |
| progEl | 2270 | 2 | 1 | progBand |
| previewTimer | 3151 | 2 | 1 | exprChanged |
| busyTimer | 5119 | 2 | 1 | commitWork |
| flashTimer | 5413 | 2 | 1 | flashRecorded |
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
| inputNotes | 3320 | 93 | — | 0090-elements-2.js |
| withNotes | 3414 | 10 | — | 0090-elements-2.js |
| previewFor | 3426 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3453 | 9 | — | 0090-elements-2.js |
| previewRefs | 3465 | 9 | — | 0090-elements-2.js |
| runPreview | 3474 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3510 | 16 | — | 0090-elements-2.js |
| shownText | 3527 | 6 | — | 0090-elements-2.js |
| displayResult | 3533 | 6 | — | 0090-elements-2.js |
| copyResultText | 3541 | 5 | — | 0090-elements-2.js |
| latexOf | 3549 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3583 | 20 | — | 0090-elements-2.js |
| ungroupText | 3605 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3611 | 4 | — | 0090-elements-2.js |
| resultText | 3615 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3626 | 40 | — | 0090-elements-2.js |
| supText | 3679 | 1 | — | 0090-elements-2.js |
| topApprox | 3681 | 13 | — | 0090-elements-2.js |
| resultLines | 3695 | 7 | — | 0090-elements-2.js |
| hasUnits | 3703 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3709 | 7 | — | 0090-elements-2.js |
| numberNodes | 3719 | 41 | — | 0090-elements-2.js |
| plainInto | 3761 | 14 | — | 0090-elements-2.js |
| groupText | 3781 | 14 | — | 0090-elements-2.js |
| mathWords | 3799 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3863 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3894 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3931 | 7 | — | 0090-elements-2.js |
| showResult | 3938 | 20 | — | 0090-elements-2.js |
| showReply | 3958 | 1 | — | 0090-elements-2.js |
| fitLines | 3961 | 27 | — | 0090-elements-2.js |
| isMathWord | 3991 | 1 | — | 0090-elements-2.js |
| mathResult | 3994 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4135 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4136 | 6 | — | 0090-elements-2.js |
| endsOpen | 4143 | 1 | — | 0090-elements-2.js |
| localMessage | 4144 | 13 | — | 0090-elements-2.js |
| sayable | 4165 | 1 | — | 0090-elements-2.js |
| POLE | 4166 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4167 | 1 | — | 0090-elements-2.js |
| typedCall | 4169 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4180 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4193 | 1 | — | 0100-giac-1.js |
| casKind | 4194 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4213 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4225 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4235 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4245 | 10 | — | 0100-giac-1.js |
| casHint | 4256 | 13 | — | 0100-giac-1.js |
| casLoad | 4272 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4276 | 9 | — | 0100-giac-1.js |
| casFailText | 4287 | 1 | — | 0100-giac-1.js |
| casPlain | 4294 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4295 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4300 | 6 | — | 0100-giac-1.js |
| casSame | 4308 | 5 | — | 0100-giac-1.js |
| casNum | 4329 | 6 | — | 0100-giac-1.js |
| casClose | 4337 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4342 | 1 | — | 0100-giac-1.js |
| listOf | 4343 | 1 | — | 0100-giac-1.js |
| casCheck | 4344 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4452 | 5 | — | 0100-giac-1.js |
| casDefinite | 4462 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4514 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4546 | 23 | — | 0100-giac-1.js |
| topSplit | 4570 | 9 | — | 0100-giac-1.js |
| casAngled | 4585 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4591 | 12 | — | 0100-giac-1.js |
| casTry | 4603 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4738 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4757 | 65 | — | 0100-giac-1.js |
| topArgs | 4823 | 10 | — | 0100-giac-1.js |
| engineForm | 4837 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4838 | 49 | — | 0100-giac-1.js |
| exactAgain | 4898 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4909 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4946 | 15 | — | 0100-giac-1.js |
| quantityName | 4961 | 1 | — | 0100-giac-1.js |
| dimText | 4963 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4975 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4980 | 25 | — | 0100-giac-1.js |
| showPreview | 5013 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5025 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5026 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5027 | 36 | — | 0100-giac-1.js |
| inchHint | 5066 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5077 | 1 | — | 0100-giac-1.js |
| symbolNote | 5080 | 20 | — | 0100-giac-1.js |
| inchNote | 5100 | 11 | — | 0100-giac-1.js |
| cutMessage | 5112 | 6 | — | 0100-giac-1.js |
| commit | 5130 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5142 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5407 | 1 | — | 0100-giac-1.js |
| keptStale | 5408 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5410 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5414 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5421 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5465 | 19 | — | 0100-giac-1.js |
| releaseKept | 5486 | 31 | kept | 0100-giac-1.js |
| keptCut | 5523 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5571 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5595 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5605 | 16 | — | 0100-giac-1.js |
| definitionMade | 5621 | 27 | — | 0100-giac-1.js |
| setInput | 5648 | 8 | — | 0100-giac-1.js |
| hasAns | 5662 | 1 | — | 0110-giac-2.js |
| ansResolved | 5663 | 13 | — | 0110-giac-2.js |
| ansAgain | 5681 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5705 | 7 | — | 0110-giac-2.js |
| announce | 5736 | 7 | — | 0110-giac-2.js |
| formBoxes | 5769 | 1 | — | 0110-giac-2.js |
| cfRow | 5771 | 1 | — | 0110-giac-2.js |
| cfCol | 5772 | 1 | — | 0110-giac-2.js |
| cfOp | 5773 | 1 | — | 0110-giac-2.js |
| cfBig | 5774 | 1 | — | 0110-giac-2.js |
| cfT | 5775 | 1 | — | 0110-giac-2.js |
| cfLbl | 5776 | 1 | — | 0110-giac-2.js |
| textWidth | 5876 | 1 | — | 0110-giac-2.js |
| cfTeX | 5878 | 1 | — | 0110-giac-2.js |
| renderTeX | 5879 | 4 | — | 0110-giac-2.js |
| scanBox | 5887 | 11 | — | 0110-giac-2.js |
| boxText | 5899 | 5 | — | 0110-giac-2.js |
| isName | 5904 | 1 | — | 0110-giac-2.js |
| asUnknown | 5907 | 5 | — | 0110-giac-2.js |
| formUnknown | 5915 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5917 | 9 | — | 0110-giac-2.js |
| formVar | 5927 | 5 | — | 0110-giac-2.js |
| formValue | 5932 | 10 | — | 0110-giac-2.js |
| eqNames | 5943 | 4 | — | 0110-giac-2.js |
| countEq | 5947 | 1 | — | 0110-giac-2.js |
| formProblems | 5949 | 36 | — | 0110-giac-2.js |
| formMissing | 5986 | 9 | — | 0110-giac-2.js |
| openForm | 5996 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6119 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6181 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6205 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6255 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6259 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6294 | 7 | — | 0110-giac-2.js |
| showCellPos | 6301 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6306 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6334 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6344 | 1 | — | 0110-giac-2.js |
| buildEquations | 6345 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6379 | 2 | — | 0110-giac-2.js |
| removeEquation | 6381 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6392 | 6 | — | 0110-giac-2.js |
| eqSide | 6399 | 5 | — | 0110-giac-2.js |
| solveExpr | 6404 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6418 | 4 | — | 0110-giac-2.js |
| closeForm | 6422 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6434 | 4 | — | 0110-giac-2.js |
| focusBox | 6441 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6450 | 11 | — | 0110-giac-2.js |
| formEnter | 6464 | 17 | — | 0110-giac-2.js |
| formChanged | 6481 | 67 | — | 0110-giac-2.js |
| revealResult | 6552 | 14 | — | 0110-giac-2.js |
| formInsert | 6567 | 17 | — | 0110-giac-2.js |
| formCalculate | 6584 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6617 | 8 | — | 0110-giac-2.js |
| formRestore | 6625 | 8 | — | 0110-giac-2.js |
| formRemember | 6634 | 19 | — | 0110-giac-2.js |
| keepDraft | 6656 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6661 | 5 | — | 0110-giac-2.js |
| formStep | 6667 | 14 | — | 0110-giac-2.js |
| formClear | 6681 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6692 | 23 | — | 0110-giac-2.js |
| matrixCells | 6716 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6726 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6739 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6756 | 11 | — | 0110-giac-2.js |
| pasteValue | 6769 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6777 | 10 | — | 0110-giac-2.js |
| pastedValues | 6788 | 12 | — | 0110-giac-2.js |
| pasteText | 6802 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6808 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6875 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6884 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6913 | 27 | — | 0110-giac-2.js |
| parseBlock | 6940 | 17 | — | 0110-giac-2.js |
| formPaste | 6957 | 42 | — | 0110-giac-2.js |
| splitTop | 7001 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7012 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7055 | 8 | — | 0110-giac-2.js |
| hasX | 7069 | 1 | — | 0110-giac-2.js |
| r6 | 7070 | 1 | — | 0110-giac-2.js |
| eqVars | 7071 | 4 | — | 0110-giac-2.js |
| formGraphable | 7075 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7095 | 11 | — | 0110-giac-2.js |
| around | 7106 | 1 | — | 0110-giac-2.js |
| pairText | 7107 | 1 | — | 0110-giac-2.js |
| formGraph | 7108 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7192 | 11 | — | 0120-giac-3.js |
| plotSystem | 7204 | 15 | — | 0120-giac-3.js |
| matrixRows | 7230 | 15 | — | 0120-giac-3.js |
| graphRoute | 7245 | 32 | — | 0120-giac-3.js |
| graphOf | 7277 | 23 | — | 0120-giac-3.js |
| graphLabel | 7301 | 2 | — | 0120-giac-3.js |
| plottable | 7308 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7317 | 1 | — | 0120-giac-3.js |
| beforeClose | 7319 | 4 | — | 0120-giac-3.js |
| selectBox | 7325 | 17 | — | 0120-giac-3.js |
| firstPart | 7344 | 5 | — | 0120-giac-3.js |
| referenceParts | 7362 | 1 | — | 0120-giac-3.js |
| referenceText | 7363 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7364 | 1 | — | 0120-giac-3.js |
| lineRefs | 7366 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7367 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7389 | 16 | — | 0120-giac-3.js |
| rowValue | 7435 | 7 | — | 0120-giac-3.js |
| insertText | 7445 | 7 | — | 0120-giac-3.js |
| wrapValue | 7452 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7466 | 7 | — | 0120-giac-3.js |
| roundHowText | 7474 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7480 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7505 | 4 | — | 0120-giac-3.js |
| halfUlp | 7510 | 5 | — | 0120-giac-3.js |
| keptValue | 7522 | 7 | — | 0120-giac-3.js |
| applyUnc | 7531 | 10 | — | 0120-giac-3.js |
| settlePM | 7545 | 1 | — | 0120-giac-3.js |
| settleUnc | 7550 | 21 | — | 0120-giac-3.js |
| pmRight | 7589 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7590 | 1 | — | 0120-giac-3.js |
| lossKind | 7591 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7606 | 1 | — | 0120-giac-3.js |
| lossFound | 7609 | 17 | — | 0120-giac-3.js |
| settleLoss | 7628 | 31 | — | 0120-giac-3.js |
| lossPreview | 7661 | 6 | — | 0120-giac-3.js |
| decParts | 7669 | 6 | — | 0120-giac-3.js |
| sigDigits | 7676 | 1 | — | 0120-giac-3.js |
| roundSig | 7678 | 12 | — | 0120-giac-3.js |
| decAgree | 7691 | 7 | — | 0120-giac-3.js |
| curPrecision | 7699 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7703 | 1 | — | 0120-giac-3.js |
| ansBack | 7719 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7737 | 1 | — | 0120-giac-3.js |
| bigGet | 7743 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7746 | 1 | — | 0120-giac-3.js |
| bigTried | 7747 | 1 | — | 0120-giac-3.js |
| hpGet | 7748 | 1 | — | 0120-giac-3.js |
| selUnc | 7752 | 5 | — | 0120-giac-3.js |
| lineUsable | 7758 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7760 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7764 | 5 | — | 0120-giac-3.js |
| refApprox | 7770 | 12 | — | 0120-giac-3.js |
| refineRefs | 7786 | 31 | — | 0120-giac-3.js |
| askExact | 7823 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7830 | 10 | — | 0120-giac-3.js |
| knowSure | 7842 | 17 | — | 0120-giac-3.js |
| sureRefs | 7860 | 1 | — | 0120-giac-3.js |
| lineAgain | 7866 | 1 | — | 0120-giac-3.js |
| bigExact | 7867 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7909 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7921 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7927 | 4 | — | 0120-giac-3.js |
| insertResult | 7932 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7970 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7979 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7981 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7987 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7988 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7996 | 1 | — | 0120-giac-3.js |
| renderHistory | 8004 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8043 | 4 | — | 0120-giac-3.js |
| drawOlder | 8047 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8062 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8066 | 12 | — | 0120-giac-3.js |
| historyItem | 8079 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8142 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8168 | 16 | — | 0120-giac-3.js |
| oneItems | 8190 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8191 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8192 | 11 | — | 0120-giac-3.js |
| oneLines | 8203 | 14 | — | 0120-giac-3.js |
| edgeFade | 8219 | 6 | — | 0120-giac-3.js |
| fadeSel | 8229 | 1 | — | 0120-giac-3.js |
| fadesIn | 8230 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8243 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8252 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8278 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8329 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8330 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8338 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8372 | 92 | — | 0120-giac-3.js |
| functionOfX | 8467 | 8 | — | 0120-giac-3.js |
| outerParens | 8476 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8495 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8554 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8564 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8574 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8587 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8591 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8603 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8616 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8619 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8639 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8645 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8646 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8653 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8682 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8683 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8687 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8707 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8820 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8867 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9056 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9121 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9153 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9174 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10286 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10298 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10321 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10324 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10328 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10349 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10350 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10362 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10373 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10435 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10474 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10603 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10645 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10652 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10653 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10666 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10667 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10668 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10674 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10700 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10708 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10774 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10816 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10825 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10834 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10843 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10853 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10867 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10883 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10888 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10900 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10901 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10903 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10906 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10913 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10925 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10926 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10928 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10937 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10940 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10951 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10952 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10969 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10985 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11000 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11014 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11015 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11017 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11064 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11082 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11090 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11111 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11112 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11123 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11136 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11170 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11184 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11338 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11347 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11365 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11374 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11395 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11401 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11422 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11428 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11438 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11453 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11485 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11490 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11529 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11558 | 17 | — | 0150-a-line-of-the.js |
| panel | 11577 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11622 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11689 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11697 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11718 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11723 | 14 | — | 0160-examples.js |
| runStarter | 11737 | 6 | nextOpts | 0160-examples.js |
| useExample | 11887 | 5 | — | 0160-examples.js |
| openExamples | 11892 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11926 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11961 | 7 | — | 0170-catalogs.js |
| catName | 12005 | 1 | — | 0170-catalogs.js |
| openCatalog | 12124 | 73 | — | 0170-catalogs.js |
| catalogRow | 12197 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12230 | 11 | — | 0170-catalogs.js |
| useItem | 12241 | 5 | — | 0170-catalogs.js |
| unitText | 12283 | 5 | — | 0170-catalogs.js |
| loadSugData | 12288 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12295 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12323 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12339 | 15 | — | 0170-catalogs.js |
| unitsIn | 12356 | 14 | — | 0170-catalogs.js |
| unitNote | 12370 | 1 | — | 0170-catalogs.js |
| conversionChips | 12372 | 13 | — | 0170-catalogs.js |
| nameChips | 12387 | 40 | — | 0170-catalogs.js |
| unitCategory | 12428 | 4 | — | 0170-catalogs.js |
| showSuggest | 12432 | 11 | — | 0170-catalogs.js |
| applySuggest | 12444 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12465 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12507 | 62 | — | 0170-catalogs.js |
| argContext | 12574 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12592 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12628 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12656 | 1 | — | 0180-plot.js |
| topParts | 12658 | 12 | — | 0180-plot.js |
| topEquals | 12671 | 9 | — | 0180-plot.js |
| lineItems | 12683 | 28 | — | 0180-plot.js |
| equal2dKey | 12715 | 1 | — | 0180-plot.js |
| equal2dFor | 12716 | 9 | — | 0180-plot.js |
| plotItems | 12725 | 7 | — | 0180-plot.js |
| itemDefines | 12735 | 1 | — | 0180-plot.js |
| boxKind | 12749 | 1 | — | 0180-plot.js |
| tRange | 12751 | 1 | — | 0180-plot.js |
| sampleCurve | 12753 | 27 | — | 0180-plot.js |
| marchCells | 12782 | 48 | — | 0180-plot.js |
| gridAxis | 12830 | 1 | — | 0180-plot.js |
| computeImplicit | 12832 | 50 | — | 0180-plot.js |
| implicitWindow | 12883 | 8 | — | 0180-plot.js |
| shownExpr | 12894 | 1 | — | 0180-plot.js |
| setItems | 12895 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12936 | 1 | — | 0190-sliders.js |
| sliderLetters | 12938 | 13 | — | 0190-sliders.js |
| withSliders | 12952 | 4 | — | 0190-sliders.js |
| sliderOf | 12959 | 9 | — | 0190-sliders.js |
| sliderSet | 12968 | 5 | — | 0190-sliders.js |
| sliderValues | 12973 | 5 | — | 0190-sliders.js |
| sliderShown | 12978 | 1 | — | 0190-sliders.js |
| sliderBox | 12981 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13107 | 22 | — | 0190-sliders.js |
| sliderGif | 13131 | 39 | — | 0190-sliders.js |
| frameWithBand | 13171 | 12 | — | 0190-sliders.js |
| closedCurve | 13185 | 6 | — | 0190-sliders.js |
| selfCrossings | 13197 | 35 | — | 0190-sliders.js |
| crossesItself | 13232 | 38 | — | 0190-sliders.js |
| overlapShare | 13273 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13309 | 1 | — | 0190-sliders.js |
| curveValue | 13310 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13326 | 23 | — | 0190-sliders.js |
| computeCurves | 13349 | 12 | — | 0190-sliders.js |
| curvesBox | 13362 | 8 | — | 0190-sliders.js |
| drawCurves | 13370 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13390 | 10 | — | 0190-sliders.js |
| openPlot | 13400 | 200 | — | 0190-sliders.js |
| openPlotWith | 13608 | 30 | — | 0190-sliders.js |
| askEngine | 13644 | 4 | — | 0190-sliders.js |
| numValue | 13652 | 4 | — | 0190-sliders.js |
| exactText | 13657 | 4 | — | 0190-sliders.js |
| applyPending | 13662 | 45 | — | 0190-sliders.js |
| compute | 13707 | 93 | — | 0190-sliders.js |
| autoView | 13800 | 50 | — | 0190-sliders.js |
| ctlRoom | 13851 | 4 | — | 0190-sliders.js |
| withoutRoom | 13856 | 5 | — | 0190-sliders.js |
| gifRoom | 13862 | 5 | — | 0190-sliders.js |
| niceStep | 13867 | 6 | — | 0190-sliders.js |
| engineNum | 13874 | 3 | — | 0190-sliders.js |
| fmt | 13878 | 7 | — | 0190-sliders.js |
| gridValues | 13887 | 8 | — | 0190-sliders.js |
| viewOk | 13896 | 4 | — | 0190-sliders.js |
| draw | 13900 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14011 | 27 | — | 0190-sliders.js |
| shortValue | 14040 | 10 | — | 0190-sliders.js |
| zoom | 14050 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14081 | 134 | — | 0190-sliders.js |
| showPoint | 14215 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14241 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14289 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14290 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14295 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14311 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14315 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14316 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14331 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14360 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14370 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14391 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14443 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14447 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14448 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14454 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14465 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14476 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14487 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14512 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14527 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14548 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14562 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14581 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14599 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14601 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14614 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14643 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14648 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14661 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14669 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14671 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14690 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14713 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14719 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14727 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14746 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14777 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14789 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14802 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14804 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14809 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14815 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14816 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14818 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14819 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14826 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14844 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14871 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14939 | 56 | — | 0230-area.js |
| syncAreaBox | 14996 | 8 | — | 0230-area.js |
| setAreaOpen | 15006 | 11 | — | 0230-area.js |
| revToggled | 15019 | 11 | — | 0230-area.js |
| revFailed | 15038 | 6 | — | 0230-area.js |
| revLit | 15044 | 1 | — | 0230-area.js |
| revTo3d | 15045 | 25 | — | 0230-area.js |
| revHint | 15072 | 13 | — | 0230-area.js |
| revReady | 15087 | 7 | — | 0230-area.js |
| buildShapes | 15098 | 27 | — | 0230-area.js |
| buildShapes2d | 15125 | 1 | — | 0230-area.js |
| drawShape2d | 15128 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15139 | 19 | — | 0230-area.js |
| areaG | 15158 | 1 | — | 0230-area.js |
| areaTyped | 15162 | 1 | — | 0230-area.js |
| areaPairChanged | 15163 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15233 | 16 | — | 0230-area.js |
| findCrossings | 15253 | 34 | — | 0230-area.js |
| crossingsOver | 15290 | 12 | — | 0230-area.js |
| niceNumber | 15304 | 14 | — | 0230-area.js |
| short | 15318 | 1 | — | 0230-area.js |
| numberPart | 15320 | 4 | — | 0230-area.js |
| splitRoots | 15325 | 8 | — | 0230-area.js |
| computeArea | 15336 | 10 | — | 0230-area.js |
| areaKey | 15347 | 4 | — | 0230-area.js |
| showAreaMode | 15351 | 7 | — | 0230-area.js |
| setAreaMode | 15358 | 11 | — | 0230-area.js |
| revealArea | 15370 | 9 | — | 0230-area.js |
| computeAreaOnly | 15380 | 75 | — | 0230-area.js |
| seriesY | 15457 | 11 | — | 0230-area.js |
| drawArea | 15468 | 88 | — | 0230-area.js |
| fmtK | 15557 | 5 | — | 0230-area.js |
| revState | 15563 | 4 | — | 0230-area.js |
| revUndoable | 15567 | 12 | — | 0230-area.js |
| revRestore | 15579 | 7 | — | 0230-area.js |
| revOpen | 15587 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15606 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15607 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15609 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15614 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15626 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15629 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15643 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15677 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15684 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15692 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15712 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15722 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15726 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15781 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15783 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15921 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15948 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16029 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16173 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16205 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16218 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16234 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16235 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16237 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16249 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16262 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16269 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16273 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16284 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16490 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16507 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16673 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16691 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16694 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16718 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16738 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16745 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16770 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16783 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16849 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16963 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16998 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17011 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17041 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17063 | 1 | — | 0260-volume.js |
| shapeTo3d | 17065 | 7 | — | 0260-volume.js |
| buildVolume3d | 17072 | 143 | — | 0260-volume.js |
| volumeAuto | 17217 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17229 | 6 | — | 0260-volume.js |
| drawSphere | 17237 | 25 | — | 0260-volume.js |
| clearVolume | 17263 | 8 | — | 0260-volume.js |
| setVolumeShade | 17273 | 15 | — | 0260-volume.js |
| solidNow | 17296 | 7 | — | 0260-volume.js |
| showSolidValues | 17303 | 17 | — | 0260-volume.js |
| solidRefresh | 17321 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17326 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17333 | 30 | — | 0260-volume.js |
| volumeSetup | 17364 | 10 | — | 0260-volume.js |
| realRegion | 17384 | 10 | — | 0260-volume.js |
| findRealRegion | 17394 | 58 | — | 0260-volume.js |
| signChanges | 17453 | 9 | — | 0260-volume.js |
| polar | 17462 | 1 | — | 0260-volume.js |
| regionExpr | 17465 | 6 | — | 0260-volume.js |
| regionNumeric | 17473 | 10 | — | 0260-volume.js |
| regionDigits | 17484 | 1 | — | 0260-volume.js |
| regionExact | 17490 | 1 | — | 0260-volume.js |
| regionIntegral | 17493 | 9 | — | 0260-volume.js |
| aboutValue | 17503 | 1 | — | 0260-volume.js |
| computeVolume | 17506 | 32 | — | 0260-volume.js |
| encOffer | 17541 | 9 | — | 0260-volume.js |
| computeSurface | 17552 | 64 | — | 0260-volume.js |
| encD | 17639 | 1 | — | 0260-volume.js |
| encGrid | 17641 | 5 | — | 0260-volume.js |
| encParts | 17647 | 22 | — | 0260-volume.js |
| encEdge | 17671 | 14 | — | 0260-volume.js |
| nearSimples | 17686 | 12 | — | 0260-volume.js |
| nearSimple | 17698 | 1 | — | 0260-volume.js |
| shiftSq | 17700 | 1 | — | 0260-volume.js |
| encValues | 17702 | 1 | — | 0260-volume.js |
| encRound | 17704 | 39 | — | 0260-volume.js |
| encRect | 17745 | 33 | — | 0260-volume.js |
| encSum | 17780 | 28 | — | 0260-volume.js |
| encNumeric | 17810 | 6 | — | 0260-volume.js |
| encText | 17817 | 12 | — | 0260-volume.js |
| encExpr | 17831 | 13 | — | 0260-volume.js |
| encIntegral | 17846 | 20 | — | 0260-volume.js |
| encRegion | 17869 | 34 | — | 0260-volume.js |
| computeEnclosed | 17904 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17994 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17995 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18008 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18020 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18041 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18043 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18142 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18214 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18231 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18231 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18233 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18240 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18255 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18263 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18269 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18303 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18313 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18325 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18409 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18415 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18424 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18497 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18499 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18508 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18533 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18564 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18630 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18650 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18663 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18674 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18675 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18681 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18731 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18732 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18738 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18762 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18771 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18802 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18809 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18812 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18819 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18837 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18841 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18865 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18872 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18877 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18878 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19062 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19075 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19125 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19133 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19149 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19183 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19201 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19202 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19209 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19215 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19227 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19232 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19247 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19266 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19287 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19337 | 10 | — | 0290-3d-plot-1.js |
| labText | 19348 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19351 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19352 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19363 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19378 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19383 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19402 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19417 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19446 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19448 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19450 | 1 | — | 0290-3d-plot-1.js |
| digits | 19452 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19462 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19466 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19473 | 29 | — | 0290-3d-plot-1.js |
| digText | 19503 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19512 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19514 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19516 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19520 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19532 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19612 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19621 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19637 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19644 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19813 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19840 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19869 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19890 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19902 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19915 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19928 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19988 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19991 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20020 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20098 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20129 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20171 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20217 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20224 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20230 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20239 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20244 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20250 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20251 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20252 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20256 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20257 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20258 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20266 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20318 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20342 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20399 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20429 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20460 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20484 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20491 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20546 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20553 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20764 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20783 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20826 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20829 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20830 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20832 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20836 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20842 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20957 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21006 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21026 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21161 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21174 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21231 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21352 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21517 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21560 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21760 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21781 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21783 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21794 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21813 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21844 | 1 | — | 0310-3d-plot-3.js |
| pp | 21846 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21849 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21856 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21866 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21873 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21911 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21951 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21959 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21966 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21996 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21998 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22005 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22022 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22036 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22111 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22226 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22296 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22325 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22378 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22403 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22462 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22474 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22726 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22730 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23513 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23526 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23547 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23578 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23798 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23799 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23801 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23810 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23811 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23813 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23816 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23817 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23823 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23835 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23848 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23881 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23895 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23915 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23938 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23962 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23983 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23998 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24018 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24043 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24053 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24076 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24089 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24115 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24645 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24651 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24653 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24672 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24730 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24734 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24740 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24748 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24760 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24963 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24966 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24969 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24970 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24971 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24997 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25004 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25016 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25025 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25045 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25068 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25074 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25078 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25097 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25135 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25179 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25213 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25215 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25216 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25222 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25224 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25236 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25249 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25261 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25272 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25291 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25304 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25326 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25333 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25345 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25350 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25395 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25423 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25438 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25475 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25543 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25756 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25781 | 14 | — | 0380-user-definitions.js |
| noteNames | 25796 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25812 | 26 | — | 0380-user-definitions.js |
| renameDef | 25842 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25851 | 1 | — | 0380-user-definitions.js |
| openDefs | 25852 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25999 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26007 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26026 | 9 | — | 0390-exchange-rates.js |
| openRates | 26035 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26069 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26079 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26080 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26089 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26100 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26110 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26154 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26175 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26187 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26200 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26213 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26214 | 28 | — | 0400-history-search-selection.js |
| selKey | 26247 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26248 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26272 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26297 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26305 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26333 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26341 | 12 | — | 0400-history-search-selection.js |
| selMore | 26353 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26426 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26431 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26443 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26444 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26460 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26469 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26494 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26519 | 12 | — | 0410-memory-keys.js |
| showMemory | 26531 | 6 | — | 0410-memory-keys.js |
| memOp | 26543 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26560 | 3 | — | 0410-memory-keys.js |
| memAdd | 26563 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26613 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26630 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26640 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26646 | 5 | — | 0420-what-is-new.js |
| closeNews | 26653 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26654 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26699 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26722 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26723 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26726 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26737 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26739 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26768 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26778 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26783 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26792 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26842 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26844 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26860 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26869 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26878 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26896 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26918 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26936 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26945 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26962 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26965 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26971 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26980 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26990 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27001 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27025 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27046 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27047 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27061 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27067 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27073 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27088 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27192 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27199 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27227 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27233 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27242 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27249 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27258 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27263 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27268 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27269 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27270 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27279 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27284 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27295 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27302 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27326 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27329 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27346 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27377 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27384 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27387 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27390 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27394 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27405 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27424 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27643 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27661 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27663 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27671 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27674 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27683 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27690 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27697 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27725 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27726 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27730 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27742 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27756 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27818 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27851 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27940 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27953 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27986 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28049 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28051 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28087 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28096 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28097 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28099 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28099 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28100 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28105 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28108 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28120 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28133 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28143 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28147 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28208 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28218 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28228 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28331 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28406 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28456 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28529 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28569 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28574 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28580 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28638 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28645 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28647 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28667 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28668 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28669 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28671 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28674 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28675 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28721 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28740 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28746 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28752 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28798 | 1 | — | 0450-conversion.js |
| fuelFrom | 28799 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28802 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28821 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28823 | 5 | — | 0460-statistics-1.js |
| statNum | 28829 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28844 | 5 | — | 0460-statistics-1.js |
| statVal | 28853 | 4 | — | 0460-statistics-1.js |
| statPlain | 28865 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28876 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28888 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28900 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28913 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28920 | 4 | — | 0460-statistics-1.js |
| statMedian | 28930 | 1 | — | 0460-statistics-1.js |
| statSum | 28934 | 5 | — | 0460-statistics-1.js |
| statOne | 28940 | 17 | — | 0460-statistics-1.js |
| allSame | 28960 | 1 | — | 0460-statistics-1.js |
| statLine | 28963 | 17 | — | 0460-statistics-1.js |
| statR2 | 28982 | 10 | — | 0460-statistics-1.js |
| statModels | 28993 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29112 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29122 | 14 | — | 0460-statistics-1.js |
| slipKey | 29164 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29166 | 155 | — | 0460-statistics-1.js |
| importDecode | 29336 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29353 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29374 | 7 | — | 0460-statistics-1.js |
| importParse | 29382 | 33 | — | 0460-statistics-1.js |
| importFailText | 29415 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29426 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29441 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29516 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29540 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29546 | 2 | — | 0460-statistics-1.js |
| noteWord | 29550 | 1 | — | 0460-statistics-1.js |
| noteUses | 29552 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29566 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30242 | 9 | — | 0460-statistics-1.js |
| DISTS | 30252 | 7 | — | 0460-statistics-1.js |
| distCheck | 30261 | 7 | — | 0460-statistics-1.js |
| distPdf | 30269 | 14 | — | 0460-statistics-1.js |
| distMoments | 30304 | 7 | — | 0470-statistics-2.js |
| distRange | 30311 | 8 | — | 0470-statistics-2.js |
| distExpr | 30325 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30342 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30385 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30413 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30429 | 8 | — | 0470-statistics-2.js |
| tickNum | 30437 | 1 | — | 0470-statistics-2.js |
| binStep | 30441 | 10 | — | 0470-statistics-2.js |
| statPoly | 30452 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30473 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30475 | 1 | — | 0470-statistics-2.js |
| statsNow | 30481 | 1 | — | 0470-statistics-2.js |
| statsWith | 30488 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30500 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30523 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30537 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31275 | 176 | — | 0470-statistics-2.js |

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
