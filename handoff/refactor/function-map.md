# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,555、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22747 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30553 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29582 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24132 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22491 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5159 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27440 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25559 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34050 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16303 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13417 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21577 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24777 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32299 | 193 | tools | 0480-tools-1.js |
| openWhole | 8883 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18896 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20570 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31291 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19661 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16526 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21369 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29182 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11201 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25868 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32057 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17091 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16048 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15802 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14097 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21043 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11363 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27674 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10635 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26041 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8019 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26169 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29455 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12274 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36183 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5136 | 3 | 2 | commit, commitWork |
| stopping | 5136 | 3 | 2 | commit, commitWork |
| skinTip | 36248 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5136 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11734 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12274 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34870 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26884 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34383 | 3 | 1 | startEngine |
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
| compute | 13724 | 92 | — | 0190-sliders.js |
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
| areaPairChanged | 15185 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15252 | 16 | — | 0230-area.js |
| findCrossings | 15272 | 34 | — | 0230-area.js |
| crossingsOver | 15309 | 12 | — | 0230-area.js |
| niceNumber | 15323 | 14 | — | 0230-area.js |
| short | 15337 | 1 | — | 0230-area.js |
| numberPart | 15339 | 4 | — | 0230-area.js |
| splitRoots | 15344 | 8 | — | 0230-area.js |
| computeArea | 15355 | 10 | — | 0230-area.js |
| areaKey | 15366 | 4 | — | 0230-area.js |
| showAreaMode | 15370 | 7 | — | 0230-area.js |
| setAreaMode | 15377 | 11 | — | 0230-area.js |
| revealArea | 15389 | 9 | — | 0230-area.js |
| computeAreaOnly | 15399 | 75 | — | 0230-area.js |
| seriesY | 15476 | 11 | — | 0230-area.js |
| drawArea | 15487 | 88 | — | 0230-area.js |
| fmtK | 15576 | 5 | — | 0230-area.js |
| revState | 15582 | 4 | — | 0230-area.js |
| revUndoable | 15586 | 12 | — | 0230-area.js |
| revRestore | 15598 | 7 | — | 0230-area.js |
| revOpen | 15606 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15625 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15626 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15628 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15633 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15645 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15648 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15662 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15696 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15703 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15711 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15731 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15741 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15745 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15800 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15802 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15940 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15967 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16048 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16192 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16224 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16237 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16253 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16254 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16256 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16268 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16281 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16288 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16292 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16303 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16509 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16526 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16692 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16710 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16713 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16737 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16757 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16764 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16789 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16802 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16868 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16982 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17017 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17030 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17060 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17082 | 1 | — | 0260-volume.js |
| shapeTo3d | 17084 | 7 | — | 0260-volume.js |
| buildVolume3d | 17091 | 143 | — | 0260-volume.js |
| volumeAuto | 17236 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17248 | 6 | — | 0260-volume.js |
| drawSphere | 17256 | 25 | — | 0260-volume.js |
| clearVolume | 17282 | 8 | — | 0260-volume.js |
| setVolumeShade | 17292 | 15 | — | 0260-volume.js |
| solidNow | 17315 | 7 | — | 0260-volume.js |
| showSolidValues | 17322 | 17 | — | 0260-volume.js |
| solidRefresh | 17340 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17345 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17352 | 30 | — | 0260-volume.js |
| volumeSetup | 17383 | 10 | — | 0260-volume.js |
| realRegion | 17403 | 10 | — | 0260-volume.js |
| findRealRegion | 17413 | 58 | — | 0260-volume.js |
| signChanges | 17472 | 9 | — | 0260-volume.js |
| polar | 17481 | 1 | — | 0260-volume.js |
| regionExpr | 17484 | 6 | — | 0260-volume.js |
| regionNumeric | 17492 | 10 | — | 0260-volume.js |
| regionDigits | 17503 | 1 | — | 0260-volume.js |
| regionExact | 17509 | 1 | — | 0260-volume.js |
| regionIntegral | 17512 | 9 | — | 0260-volume.js |
| aboutValue | 17522 | 1 | — | 0260-volume.js |
| computeVolume | 17525 | 32 | — | 0260-volume.js |
| encOffer | 17560 | 9 | — | 0260-volume.js |
| computeSurface | 17571 | 64 | — | 0260-volume.js |
| encD | 17658 | 1 | — | 0260-volume.js |
| encGrid | 17660 | 5 | — | 0260-volume.js |
| encParts | 17666 | 22 | — | 0260-volume.js |
| encEdge | 17690 | 14 | — | 0260-volume.js |
| nearSimples | 17705 | 12 | — | 0260-volume.js |
| nearSimple | 17717 | 1 | — | 0260-volume.js |
| shiftSq | 17719 | 1 | — | 0260-volume.js |
| encValues | 17721 | 1 | — | 0260-volume.js |
| encRound | 17723 | 39 | — | 0260-volume.js |
| encRect | 17764 | 33 | — | 0260-volume.js |
| encSum | 17799 | 28 | — | 0260-volume.js |
| encNumeric | 17829 | 6 | — | 0260-volume.js |
| encText | 17836 | 12 | — | 0260-volume.js |
| encExpr | 17850 | 13 | — | 0260-volume.js |
| encIntegral | 17865 | 20 | — | 0260-volume.js |
| encRegion | 17888 | 34 | — | 0260-volume.js |
| computeEnclosed | 17923 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18013 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18014 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18027 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18039 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18060 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18062 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18161 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18233 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18250 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18250 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18252 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18259 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18274 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18282 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18288 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18322 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18332 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18344 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18428 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18434 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18443 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18516 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18518 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18527 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18552 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18583 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18649 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18669 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18682 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18693 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18694 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18700 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18750 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18751 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18757 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18781 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18790 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18821 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18828 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18831 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18838 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18856 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18860 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18883 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18890 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18895 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18896 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19079 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19092 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19142 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19150 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19166 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19200 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19218 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19219 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19226 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19232 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19244 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19249 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19264 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19283 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19304 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19354 | 10 | — | 0290-3d-plot-1.js |
| labText | 19365 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19368 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19369 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19380 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19395 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19400 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19419 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19434 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19463 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19465 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19467 | 1 | — | 0290-3d-plot-1.js |
| digits | 19469 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19479 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19483 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19490 | 29 | — | 0290-3d-plot-1.js |
| digText | 19520 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19529 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19531 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19533 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19537 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19549 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19629 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19638 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19654 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19661 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19830 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19857 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19886 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19907 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19919 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19932 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19945 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20005 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20008 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20037 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20115 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20146 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20188 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20234 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20241 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20247 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20256 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20261 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20267 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20268 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20269 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20273 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20274 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20275 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20283 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20335 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20359 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20416 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20446 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20477 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20501 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20508 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20563 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20570 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20781 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20800 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20843 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20846 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20847 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20849 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20853 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20859 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20974 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21023 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21043 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21178 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21191 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21248 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21369 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21534 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21577 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21777 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21798 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21800 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21811 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21830 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21861 | 1 | — | 0310-3d-plot-3.js |
| pp | 21863 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21866 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21873 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21883 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21890 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21928 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21968 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21976 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21983 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22013 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22015 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22022 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22039 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22053 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22128 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22243 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22313 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22342 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22395 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22420 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22479 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22491 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22743 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22747 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23530 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23543 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23564 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23595 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23815 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23816 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23818 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23827 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23828 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23830 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23834 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23840 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23852 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23898 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23912 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23932 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23955 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23979 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24000 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24015 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24035 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24060 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24070 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24093 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24106 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24132 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24662 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24668 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24670 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24689 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24747 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24751 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24757 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24765 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24777 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24979 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24982 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24985 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24986 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24987 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25013 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25020 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25032 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25041 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25061 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25084 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25090 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25094 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25113 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25151 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25195 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25229 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25231 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25232 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25238 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25240 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25252 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25265 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25277 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25288 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25307 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25320 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25342 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25349 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25361 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25366 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25411 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25439 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25454 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25491 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25559 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25772 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25797 | 14 | — | 0380-user-definitions.js |
| noteNames | 25812 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25828 | 26 | — | 0380-user-definitions.js |
| renameDef | 25858 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25867 | 1 | — | 0380-user-definitions.js |
| openDefs | 25868 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26015 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26023 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26042 | 9 | — | 0390-exchange-rates.js |
| openRates | 26051 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26085 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26095 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26096 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26105 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26116 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26126 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26170 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26191 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26203 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26216 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26229 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26230 | 28 | — | 0400-history-search-selection.js |
| selKey | 26263 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26264 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26288 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26313 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26321 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26349 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26357 | 12 | — | 0400-history-search-selection.js |
| selMore | 26369 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26442 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26447 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26459 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26460 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26476 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26485 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26510 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26535 | 12 | — | 0410-memory-keys.js |
| showMemory | 26547 | 6 | — | 0410-memory-keys.js |
| memOp | 26559 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26576 | 3 | — | 0410-memory-keys.js |
| memAdd | 26579 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26629 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26646 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26656 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26662 | 5 | — | 0420-what-is-new.js |
| closeNews | 26669 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26670 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26715 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26738 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26739 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26742 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26753 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26755 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26784 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26794 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26799 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26808 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26858 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26860 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26876 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26885 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26894 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26912 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26934 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26952 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26961 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26978 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26981 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26987 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26996 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27006 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27017 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27041 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27062 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27063 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27077 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27083 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27089 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27104 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27208 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27215 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27243 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27249 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27258 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27265 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27274 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27279 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27284 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27285 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27286 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27295 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27300 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27311 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27318 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27342 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27345 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27362 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27393 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27400 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27403 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27406 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27410 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27421 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27440 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27659 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27677 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27679 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27687 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27690 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27699 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27706 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27713 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27741 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27742 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27746 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27758 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27772 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27834 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27867 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27956 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27969 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28002 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28065 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28067 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28103 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28124 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28134 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28136 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28149 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28155 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28163 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28224 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28234 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28244 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28347 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28422 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28472 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28545 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28585 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28590 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28596 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28654 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28661 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28663 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28684 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28685 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28687 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28691 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28737 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28752 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28756 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28762 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28768 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28814 | 1 | — | 0450-conversion.js |
| fuelFrom | 28815 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28818 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28837 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28839 | 5 | — | 0460-statistics-1.js |
| statNum | 28845 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28860 | 5 | — | 0460-statistics-1.js |
| statVal | 28869 | 4 | — | 0460-statistics-1.js |
| statPlain | 28881 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28892 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28904 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28916 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28929 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28936 | 4 | — | 0460-statistics-1.js |
| statMedian | 28946 | 1 | — | 0460-statistics-1.js |
| statSum | 28950 | 5 | — | 0460-statistics-1.js |
| statOne | 28956 | 17 | — | 0460-statistics-1.js |
| allSame | 28976 | 1 | — | 0460-statistics-1.js |
| statLine | 28979 | 17 | — | 0460-statistics-1.js |
| statR2 | 28998 | 10 | — | 0460-statistics-1.js |
| statModels | 29009 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29128 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29138 | 14 | — | 0460-statistics-1.js |
| slipKey | 29180 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29182 | 155 | — | 0460-statistics-1.js |
| importDecode | 29352 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29369 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29390 | 7 | — | 0460-statistics-1.js |
| importParse | 29398 | 33 | — | 0460-statistics-1.js |
| importFailText | 29431 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29442 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29457 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29532 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29556 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29562 | 2 | — | 0460-statistics-1.js |
| noteWord | 29566 | 1 | — | 0460-statistics-1.js |
| noteUses | 29568 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29582 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30258 | 9 | — | 0460-statistics-1.js |
| DISTS | 30268 | 7 | — | 0460-statistics-1.js |
| distCheck | 30277 | 7 | — | 0460-statistics-1.js |
| distPdf | 30285 | 14 | — | 0460-statistics-1.js |
| distMoments | 30320 | 7 | — | 0470-statistics-2.js |
| distRange | 30327 | 8 | — | 0470-statistics-2.js |
| distExpr | 30341 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30358 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30401 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30429 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30445 | 8 | — | 0470-statistics-2.js |
| tickNum | 30453 | 1 | — | 0470-statistics-2.js |
| binStep | 30457 | 10 | — | 0470-statistics-2.js |
| statPoly | 30468 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30489 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30491 | 1 | — | 0470-statistics-2.js |
| statsNow | 30497 | 1 | — | 0470-statistics-2.js |
| statsWith | 30504 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30516 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30539 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30553 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31291 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31668 | 1 | — | 0480-tools-1.js |
| toolMatches | 31669 | 6 | — | 0480-tools-1.js |
| toolTexts | 31680 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31693 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31702 | 4 | — | 0480-tools-1.js |
| toolMoment | 31711 | 1 | — | 0480-tools-1.js |
| toolCopy | 31712 | 1 | — | 0480-tools-1.js |
| toolKeep | 31713 | 1 | — | 0480-tools-1.js |
| toolMemo | 31715 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31716 | 1 | — | 0480-tools-1.js |
| itApi | 31717 | 8 | — | 0480-tools-1.js |
| loadCAD | 31726 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31732 | 4 | — | 0480-tools-1.js |
| cadApi | 31736 | 12 | — | 0480-tools-1.js |
| openCAD | 31748 | 4 | — | 0480-tools-1.js |
| pickCad | 31754 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31779 | 8 | — | 0480-tools-1.js |
| cadArrived | 31787 | 26 | — | 0480-tools-1.js |
| loadAR | 31814 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31817 | 4 | — | 0480-tools-1.js |
| arApi | 31823 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31830 | 3 | — | 0480-tools-1.js |
| loadTech | 31836 | 4 | — | 0480-tools-1.js |
| jsonOf | 31840 | 1 | — | 0480-tools-1.js |
| techApi | 31841 | 23 | — | 0480-tools-1.js |
| openTech | 31864 | 3 | — | 0480-tools-1.js |
| addToolLine | 31869 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31883 | 1 | — | 0480-tools-1.js |
| itKindOf | 31888 | 15 | — | 0480-tools-1.js |
| itWork | 31903 | 4 | — | 0480-tools-1.js |
| itPreview | 31908 | 8 | — | 0480-tools-1.js |
| itCommit | 31917 | 8 | — | 0480-tools-1.js |
| updateItBand | 31928 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31944 | 3 | — | 0480-tools-1.js |
| useTool | 31947 | 11 | — | 0480-tools-1.js |
| toolRow | 31958 | 5 | — | 0480-tools-1.js |
| openTools | 31963 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32029 | 2 | — | 0480-tools-1.js |
| PV | 32032 | 23 | — | 0480-tools-1.js |
| PHYS | 32057 | 144 | — | 0480-tools-1.js |
| sigDigits | 32202 | 8 | — | 0480-tools-1.js |
| sigRound | 32212 | 13 | — | 0480-tools-1.js |
| unitShow | 32226 | 1 | — | 0480-tools-1.js |
| supNum | 32227 | 1 | — | 0480-tools-1.js |
| unitDim | 32230 | 8 | — | 0480-tools-1.js |
| physValue | 32240 | 11 | — | 0480-tools-1.js |
| physParse | 32252 | 6 | — | 0480-tools-1.js |
| physSolve | 32259 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32299 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32500 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32501 | 1 | — | 0480-tools-1.js |
| prRng | 32504 | 5 | — | 0480-tools-1.js |
| prGcd | 32509 | 1 | — | 0480-tools-1.js |
| prQ | 32510 | 1 | — | 0480-tools-1.js |
| prQtext | 32511 | 1 | — | 0480-tools-1.js |
| prPoly | 32514 | 9 | — | 0480-tools-1.js |
| prMake | 32524 | 75 | — | 0480-tools-1.js |
| prSteps | 32600 | 1 | — | 0480-tools-1.js |
| prAsk | 32601 | 6 | — | 0480-tools-1.js |
| prAnswer | 32608 | 8 | — | 0480-tools-1.js |
| prParts | 32617 | 7 | — | 0480-tools-1.js |
| prJudge | 32625 | 23 | — | 0480-tools-1.js |
| prHint | 32649 | 11 | — | 0480-tools-1.js |
| prRedo | 32660 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32661 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32662 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32666 | 2 | — | 0480-tools-1.js |
| prIsIT | 32668 | 1 | — | 0480-tools-1.js |
| prSub | 32669 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32670 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32671 | 76 | — | 0480-tools-1.js |
| prAskIT | 32747 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32773 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32785 | 18 | — | 0480-tools-1.js |
| prHintIT | 32804 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32832 | 32 | — | 0480-tools-1.js |
| itGoName | 32980 | 6 | — | 0490-tools-2.js |
| itGo | 32986 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32991 | 23 | — | 0490-tools-2.js |
| openITIndex | 33014 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33028 | 13 | — | 0490-tools-2.js |
| prPrint | 33041 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33051 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33161 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33245 | 1 | — | 0490-tools-2.js |
| cardOf | 33254 | 1 | — | 0490-tools-2.js |
| levelName | 33255 | 1 | — | 0490-tools-2.js |
| openLearn | 33256 | 30 | — | 0490-tools-2.js |
| cardGraph | 33287 | 34 | — | 0490-tools-2.js |
| cardExample | 33325 | 18 | — | 0490-tools-2.js |
| cardSection | 33343 | 1 | — | 0490-tools-2.js |
| symLearned | 33360 | 1 | — | 0490-tools-2.js |
| symDictInto | 33361 | 26 | — | 0490-tools-2.js |
| symExample | 33391 | 7 | — | 0490-tools-2.js |
| symSlider | 33399 | 25 | — | 0490-tools-2.js |
| openSymCard | 33425 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33452 | 33 | — | 0490-tools-2.js |
| openCard | 33486 | 34 | — | 0490-tools-2.js |
| autoArgs | 33521 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33531 | 27 | — | 0490-tools-2.js |
| keyWhere | 33562 | 8 | — | 0490-tools-2.js |
| howShown | 33570 | 1 | — | 0490-tools-2.js |
| howGo | 33571 | 1 | — | 0490-tools-2.js |
| howRow | 33572 | 9 | — | 0490-tools-2.js |
| cardForLine | 33582 | 24 | — | 0490-tools-2.js |
| cardKeys | 33607 | 1 | — | 0490-tools-2.js |
| cardHow | 33612 | 7 | — | 0490-tools-2.js |
| lsE | 33620 | 1 | — | 0490-tools-2.js |
| lsS | 33621 | 1 | — | 0490-tools-2.js |
| lessonFill | 33632 | 10 | — | 0490-tools-2.js |
| prHow | 33643 | 1 | — | 0490-tools-2.js |
| unitSheet | 33646 | 10 | — | 0490-tools-2.js |
| newestLine | 33659 | 1 | — | 0490-tools-2.js |
| openToolId | 33660 | 1 | — | 0490-tools-2.js |
| open3dTry | 33661 | 7 | — | 0490-tools-2.js |
| needLine | 33668 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33669 | 36 | — | 0490-tools-2.js |
| openAppCard | 33705 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33724 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33729 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33737 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33749 | 8 | — | 0500-lists.js |
| openLists | 33757 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33767 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33833 | 2 | — | 0510-result-actions.js |
| copyActs | 33835 | 1 | — | 0510-result-actions.js |
| valueSheet | 33836 | 6 | — | 0510-result-actions.js |
| resultSheet | 33850 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33863 | 7 | — | 0510-result-actions.js |
| keepResult | 33877 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34050 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34255 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34292 | 10 | — | 0520-settings.js |
| fitBar | 34308 | 8 | — | 0520-settings.js |
| fitEntry | 34326 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34342 | 10 | — | 0520-settings.js |
| precisionSheet | 34353 | 14 | — | 0520-settings.js |
| cycle | 34367 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34393 | 5 | — | 0530-about.js |
| shareApp | 34399 | 6 | — | 0530-about.js |
| sendFeedback | 34407 | 9 | — | 0530-about.js |
| openAbout | 34416 | 51 | — | 0530-about.js |
| loadLicenses | 34468 | 10 | — | 0530-about.js |
| openLicenses | 34478 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34508 | 1 | — | 0540-pro.js |
| proPrompt | 34514 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34551 | 5 | — | 0540-pro.js |
| openTerms | 34559 | 1 | — | 0540-pro.js |
| cautionLine | 34565 | 4 | — | 0540-pro.js |
| joinSentences | 34570 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34575 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34587 | 1 | — | 0540-pro.js |
| PRO_LINE | 34589 | 24 | — | 0540-pro.js |
| PRO_INFO | 34614 | 32 | — | 0540-pro.js |
| proFeatures | 34650 | 7 | — | 0540-pro.js |
| proIco | 34680 | 6 | — | 0540-pro.js |
| freeFeatures | 34687 | 6 | — | 0540-pro.js |
| openPro | 34693 | 7 | — | 0540-pro.js |
| proStrip | 34704 | 18 | — | 0540-pro.js |
| fillPro | 34722 | 78 | — | 0540-pro.js |
| buyPro | 34800 | 4 | — | 0540-pro.js |
| restorePro | 34804 | 5 | — | 0540-pro.js |
| proChanged | 34810 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34826 | 30 | — | 0550-export.js |
| plainNumber | 34861 | 4 | — | 0550-export.js |
| clearHistImport | 34873 | 4 | histImport | 0550-export.js |
| importHistory | 34877 | 6 | histImport | 0550-export.js |
| csvContext | 34898 | 6 | — | 0550-export.js |
| readContext | 34904 | 13 | — | 0550-export.js |
| mapSnapshot | 34917 | 1 | — | 0550-export.js |
| fitFormOk | 34922 | 1 | — | 0550-export.js |
| histArith | 34928 | 28 | — | 0550-export.js |
| histValueOk | 34956 | 1 | — | 0550-export.js |
| histDec | 34964 | 1 | — | 0550-export.js |
| histKindCell | 34972 | 1 | — | 0550-export.js |
| histValueCell | 34979 | 1 | — | 0550-export.js |
| histSolFits | 34982 | 9 | — | 0550-export.js |
| histValueFits | 34994 | 21 | — | 0550-export.js |
| histToolFromFile | 35019 | 15 | — | 0550-export.js |
| histKeyExpr | 35035 | 1 | — | 0550-export.js |
| histFromComma | 35037 | 7 | — | 0550-export.js |
| histFromFile | 35048 | 6 | — | 0550-export.js |
| histExprFromFile | 35057 | 4 | — | 0550-export.js |
| histMinute | 35063 | 1 | — | 0550-export.js |
| histFileSame | 35076 | 23 | — | 0550-export.js |
| histAnswerKey | 35102 | 6 | — | 0550-export.js |
| histSameLine | 35111 | 2 | — | 0550-export.js |
| renumberRead | 35117 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35132 | 6 | — | 0550-export.js |
| parseHistoryFile | 35139 | 91 | — | 0550-export.js |
| histCsvKey | 35255 | 1 | — | 0550-export.js |
| readHistoryFile | 35264 | 85 | histPinned | 0550-export.js |
| historyFileText | 35353 | 1 | — | 0550-export.js |
| exportHistory | 35356 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35387 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35392 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35400 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35410 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35416 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35425 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35443 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35473 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35496 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35503 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35538 | 7 | — | 0570-back-pause.js |
| resetKeys | 35549 | 5 | — | 0570-back-pause.js |
| resetSheet | 35554 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35579 | 12 | — | 0570-back-pause.js |
| undoReady | 35593 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35597 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35599 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35602 | 7 | — | 0570-back-pause.js |
| resetAll | 35609 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35639 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35648 | 23 | — | 0570-back-pause.js |
| defsOf | 35671 | 1 | — | 0570-back-pause.js |
| namesGone | 35673 | 10 | — | 0570-back-pause.js |
| putBackLater | 35686 | 7 | — | 0570-back-pause.js |
| lostSheet | 35695 | 10 | — | 0570-back-pause.js |
| resetUndo | 35705 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35766 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35775 | 4 | — | 0570-back-pause.js |
| plainObj | 35779 | 1 | — | 0570-back-pause.js |
| keptInner | 35781 | 1 | — | 0570-back-pause.js |
| nameOk | 35783 | 1 | — | 0570-back-pause.js |
| textOk | 35784 | 1 | — | 0570-back-pause.js |
| defVarOk | 35785 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35786 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35789 | 2 | — | 0570-back-pause.js |
| backupValue | 35792 | 56 | — | 0570-back-pause.js |
| backupCheck | 35851 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35900 | 4 | — | 0570-back-pause.js |
| utf8Size | 35925 | 10 | — | 0570-back-pause.js |
| megabytes | 35935 | 1 | — | 0570-back-pause.js |
| groupedInt | 35936 | 1 | — | 0570-back-pause.js |
| backupOver | 35938 | 35 | — | 0570-back-pause.js |
| backupData | 35974 | 24 | — | 0570-back-pause.js |
| backupExport | 35998 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36035 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36049 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36067 | 13 | — | 0570-back-pause.js |
| backupArrived | 36081 | 7 | — | 0570-back-pause.js |
| backupSheet | 36089 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36119 | 1 | — | 0570-back-pause.js |
| defineEach | 36121 | 12 | — | 0570-back-pause.js |
| backupApply | 36133 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36184 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36185 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36218 | 3 | — | 0580-boot.js |
| activeSkin | 36221 | 1 | — | 0580-boot.js |
| skinFace | 36223 | 6 | — | 0580-boot.js |
| openSettingAt | 36230 | 8 | — | 0580-boot.js |
| openThemes | 36239 | 5 | — | 0580-boot.js |
| closeSkinTip | 36249 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36250 | 21 | skinTip | 0580-boot.js |
| tellBars | 36274 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36284 | 7 | — | 0580-boot.js |
| addKeyHint | 36292 | 4 | — | 0580-boot.js |
| syncKeyHints | 36296 | 6 | — | 0580-boot.js |
| fitKeyHints | 36304 | 13 | — | 0580-boot.js |
| applyTheme | 36318 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36349 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36373 | 20 | — | 0580-boot.js |
| chooseLanguage | 36396 | 5 | — | 0580-boot.js |
| langAutoLabel | 36402 | 5 | — | 0580-boot.js |
| langAutoNote | 36407 | 1 | — | 0580-boot.js |
| setLanguage | 36408 | 25 | — | 0580-boot.js |
| boot | 36457 | 28 | — | 0580-boot.js |
| startupMark | 36490 | 8 | — | 0580-boot.js |
| startEngine | 36498 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
