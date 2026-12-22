# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,578、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22764 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30571 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29600 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24149 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22508 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5167 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27458 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25577 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34073 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16318 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13428 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24794 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21594 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32322 | 193 | tools | 0480-tools-1.js |
| openWhole | 8893 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18912 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20587 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31309 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19678 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16541 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21386 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29200 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11212 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25886 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32080 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17106 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16063 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15817 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14109 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21060 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11374 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27692 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10645 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26059 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8029 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26187 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29473 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12285 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36206 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5144 | 3 | 2 | commit, commitWork |
| stopping | 5144 | 3 | 2 | commit, commitWork |
| skinTip | 36271 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5144 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11745 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12285 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34893 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26902 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34406 | 3 | 1 | startEngine |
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
| sameAsShown | 7856 | 10 | — | 0120-giac-3.js |
| knowSure | 7868 | 17 | — | 0120-giac-3.js |
| sureRefs | 7886 | 1 | — | 0120-giac-3.js |
| lineAgain | 7892 | 1 | — | 0120-giac-3.js |
| bigExact | 7893 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7935 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7947 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7953 | 4 | — | 0120-giac-3.js |
| insertResult | 7958 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7996 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8005 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8007 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8013 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8014 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8022 | 1 | — | 0120-giac-3.js |
| renderHistory | 8030 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8069 | 4 | — | 0120-giac-3.js |
| drawOlder | 8073 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8088 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8092 | 12 | — | 0120-giac-3.js |
| historyItem | 8105 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8168 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8194 | 16 | — | 0120-giac-3.js |
| oneItems | 8216 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8217 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8218 | 11 | — | 0120-giac-3.js |
| oneLines | 8229 | 14 | — | 0120-giac-3.js |
| edgeFade | 8245 | 6 | — | 0120-giac-3.js |
| fadeSel | 8255 | 1 | — | 0120-giac-3.js |
| fadesIn | 8256 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8269 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8278 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8304 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8355 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8356 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8364 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8398 | 92 | — | 0120-giac-3.js |
| functionOfX | 8493 | 8 | — | 0120-giac-3.js |
| outerParens | 8502 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8521 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8580 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8590 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8600 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8613 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8617 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8629 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8642 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8645 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8665 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8671 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8672 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8679 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8708 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8709 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8713 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8733 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8846 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8893 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9082 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9147 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9179 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9200 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10312 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10324 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10347 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10354 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10371 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10375 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10376 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10388 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10399 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10461 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10500 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10629 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10671 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10678 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10679 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10692 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10693 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10694 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10700 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10726 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10734 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10800 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10842 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10851 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10860 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10869 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10879 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10893 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10909 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10914 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10926 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10927 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10929 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10931 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10934 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10941 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10953 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10954 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10956 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10965 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10968 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10979 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10980 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10997 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11013 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11028 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11042 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11043 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11045 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11092 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11110 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11118 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11139 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11140 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11151 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11164 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11198 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11212 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11366 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11375 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11393 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11402 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11423 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11429 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11450 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11456 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11466 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11481 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11513 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11518 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11557 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11586 | 17 | — | 0150-a-line-of-the.js |
| panel | 11605 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11650 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11717 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11725 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11746 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11751 | 14 | — | 0160-examples.js |
| runStarter | 11765 | 6 | nextOpts | 0160-examples.js |
| useExample | 11915 | 5 | — | 0160-examples.js |
| openExamples | 11920 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11954 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11989 | 7 | — | 0170-catalogs.js |
| catName | 12033 | 1 | — | 0170-catalogs.js |
| openCatalog | 12152 | 73 | — | 0170-catalogs.js |
| catalogRow | 12225 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12258 | 11 | — | 0170-catalogs.js |
| useItem | 12269 | 5 | — | 0170-catalogs.js |
| unitText | 12311 | 5 | — | 0170-catalogs.js |
| loadSugData | 12316 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12323 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12351 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12367 | 15 | — | 0170-catalogs.js |
| unitsIn | 12384 | 14 | — | 0170-catalogs.js |
| unitNote | 12398 | 1 | — | 0170-catalogs.js |
| conversionChips | 12400 | 13 | — | 0170-catalogs.js |
| nameChips | 12415 | 40 | — | 0170-catalogs.js |
| unitCategory | 12456 | 4 | — | 0170-catalogs.js |
| showSuggest | 12460 | 11 | — | 0170-catalogs.js |
| applySuggest | 12472 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12493 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12535 | 62 | — | 0170-catalogs.js |
| argContext | 12602 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12620 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12656 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12684 | 1 | — | 0180-plot.js |
| topParts | 12686 | 12 | — | 0180-plot.js |
| topEquals | 12699 | 9 | — | 0180-plot.js |
| lineItems | 12711 | 28 | — | 0180-plot.js |
| equal2dKey | 12743 | 1 | — | 0180-plot.js |
| equal2dFor | 12744 | 9 | — | 0180-plot.js |
| plotItems | 12753 | 7 | — | 0180-plot.js |
| itemDefines | 12763 | 1 | — | 0180-plot.js |
| boxKind | 12777 | 1 | — | 0180-plot.js |
| tRange | 12779 | 1 | — | 0180-plot.js |
| sampleCurve | 12781 | 27 | — | 0180-plot.js |
| marchCells | 12810 | 48 | — | 0180-plot.js |
| gridAxis | 12858 | 1 | — | 0180-plot.js |
| computeImplicit | 12860 | 50 | — | 0180-plot.js |
| implicitWindow | 12911 | 8 | — | 0180-plot.js |
| shownExpr | 12922 | 1 | — | 0180-plot.js |
| setItems | 12923 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12964 | 1 | — | 0190-sliders.js |
| sliderLetters | 12966 | 13 | — | 0190-sliders.js |
| withSliders | 12980 | 4 | — | 0190-sliders.js |
| sliderOf | 12987 | 9 | — | 0190-sliders.js |
| sliderSet | 12996 | 5 | — | 0190-sliders.js |
| sliderValues | 13001 | 5 | — | 0190-sliders.js |
| sliderShown | 13006 | 1 | — | 0190-sliders.js |
| sliderBox | 13009 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13135 | 22 | — | 0190-sliders.js |
| sliderGif | 13159 | 39 | — | 0190-sliders.js |
| frameWithBand | 13199 | 12 | — | 0190-sliders.js |
| closedCurve | 13213 | 6 | — | 0190-sliders.js |
| selfCrossings | 13225 | 35 | — | 0190-sliders.js |
| crossesItself | 13260 | 38 | — | 0190-sliders.js |
| overlapShare | 13301 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13337 | 1 | — | 0190-sliders.js |
| curveValue | 13338 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13354 | 23 | — | 0190-sliders.js |
| computeCurves | 13377 | 12 | — | 0190-sliders.js |
| curvesBox | 13390 | 8 | — | 0190-sliders.js |
| drawCurves | 13398 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13418 | 10 | — | 0190-sliders.js |
| openPlot | 13428 | 200 | — | 0190-sliders.js |
| openPlotWith | 13636 | 30 | — | 0190-sliders.js |
| askEngine | 13672 | 4 | — | 0190-sliders.js |
| numValue | 13680 | 4 | — | 0190-sliders.js |
| exactText | 13685 | 4 | — | 0190-sliders.js |
| applyPending | 13690 | 45 | — | 0190-sliders.js |
| compute | 13735 | 93 | — | 0190-sliders.js |
| autoView | 13828 | 50 | — | 0190-sliders.js |
| ctlRoom | 13879 | 4 | — | 0190-sliders.js |
| withoutRoom | 13884 | 5 | — | 0190-sliders.js |
| gifRoom | 13890 | 5 | — | 0190-sliders.js |
| niceStep | 13895 | 6 | — | 0190-sliders.js |
| engineNum | 13902 | 3 | — | 0190-sliders.js |
| fmt | 13906 | 7 | — | 0190-sliders.js |
| gridValues | 13915 | 8 | — | 0190-sliders.js |
| viewOk | 13924 | 4 | — | 0190-sliders.js |
| draw | 13928 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14039 | 27 | — | 0190-sliders.js |
| shortValue | 14068 | 10 | — | 0190-sliders.js |
| zoom | 14078 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14109 | 134 | — | 0190-sliders.js |
| showPoint | 14243 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14269 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14318 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14319 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14324 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14340 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14344 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14345 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14360 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14389 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14399 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14420 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14472 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14476 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14479 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14488 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14499 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14510 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14521 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14546 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14561 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14582 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14589 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14596 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14615 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14633 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14635 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14648 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14677 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14682 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14695 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14703 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14705 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14724 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14747 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14753 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14761 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14780 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14811 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14823 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14836 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14838 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14843 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14849 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14850 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14852 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14853 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14860 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14878 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14905 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14973 | 56 | — | 0230-area.js |
| syncAreaBox | 15030 | 8 | — | 0230-area.js |
| setAreaOpen | 15040 | 11 | — | 0230-area.js |
| revToggled | 15053 | 11 | — | 0230-area.js |
| revFailed | 15072 | 6 | — | 0230-area.js |
| revLit | 15078 | 1 | — | 0230-area.js |
| revTo3d | 15079 | 25 | — | 0230-area.js |
| revHint | 15106 | 13 | — | 0230-area.js |
| revReady | 15121 | 7 | — | 0230-area.js |
| buildShapes | 15132 | 27 | — | 0230-area.js |
| buildShapes2d | 15159 | 1 | — | 0230-area.js |
| drawShape2d | 15162 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15173 | 19 | — | 0230-area.js |
| areaG | 15192 | 1 | — | 0230-area.js |
| areaTyped | 15196 | 1 | — | 0230-area.js |
| areaPairChanged | 15197 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15267 | 16 | — | 0230-area.js |
| findCrossings | 15287 | 34 | — | 0230-area.js |
| crossingsOver | 15324 | 12 | — | 0230-area.js |
| niceNumber | 15338 | 14 | — | 0230-area.js |
| short | 15352 | 1 | — | 0230-area.js |
| numberPart | 15354 | 4 | — | 0230-area.js |
| splitRoots | 15359 | 8 | — | 0230-area.js |
| computeArea | 15370 | 10 | — | 0230-area.js |
| areaKey | 15381 | 4 | — | 0230-area.js |
| showAreaMode | 15385 | 7 | — | 0230-area.js |
| setAreaMode | 15392 | 11 | — | 0230-area.js |
| revealArea | 15404 | 9 | — | 0230-area.js |
| computeAreaOnly | 15414 | 75 | — | 0230-area.js |
| seriesY | 15491 | 11 | — | 0230-area.js |
| drawArea | 15502 | 88 | — | 0230-area.js |
| fmtK | 15591 | 5 | — | 0230-area.js |
| revState | 15597 | 4 | — | 0230-area.js |
| revUndoable | 15601 | 12 | — | 0230-area.js |
| revRestore | 15613 | 7 | — | 0230-area.js |
| revOpen | 15621 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15640 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15641 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15643 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15648 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15660 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15663 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15677 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15711 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15718 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15726 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15746 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15756 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15760 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15815 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15817 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15955 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15982 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16063 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16207 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16239 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16252 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16268 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16269 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16271 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16283 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16296 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16303 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16307 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16318 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16524 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16541 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16707 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16725 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16728 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16752 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16772 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16779 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16804 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16817 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16883 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16997 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17032 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17045 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17075 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17097 | 1 | — | 0260-volume.js |
| shapeTo3d | 17099 | 7 | — | 0260-volume.js |
| buildVolume3d | 17106 | 143 | — | 0260-volume.js |
| volumeAuto | 17251 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17263 | 6 | — | 0260-volume.js |
| drawSphere | 17271 | 25 | — | 0260-volume.js |
| clearVolume | 17297 | 8 | — | 0260-volume.js |
| setVolumeShade | 17307 | 15 | — | 0260-volume.js |
| solidNow | 17330 | 7 | — | 0260-volume.js |
| showSolidValues | 17337 | 17 | — | 0260-volume.js |
| solidRefresh | 17355 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17360 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17367 | 30 | — | 0260-volume.js |
| volumeSetup | 17398 | 10 | — | 0260-volume.js |
| realRegion | 17418 | 10 | — | 0260-volume.js |
| findRealRegion | 17428 | 58 | — | 0260-volume.js |
| signChanges | 17487 | 9 | — | 0260-volume.js |
| polar | 17496 | 1 | — | 0260-volume.js |
| regionExpr | 17499 | 6 | — | 0260-volume.js |
| regionNumeric | 17507 | 10 | — | 0260-volume.js |
| regionDigits | 17518 | 1 | — | 0260-volume.js |
| regionExact | 17524 | 1 | — | 0260-volume.js |
| regionIntegral | 17527 | 9 | — | 0260-volume.js |
| aboutValue | 17537 | 1 | — | 0260-volume.js |
| computeVolume | 17540 | 32 | — | 0260-volume.js |
| encOffer | 17575 | 9 | — | 0260-volume.js |
| computeSurface | 17586 | 64 | — | 0260-volume.js |
| encD | 17673 | 1 | — | 0260-volume.js |
| encGrid | 17675 | 5 | — | 0260-volume.js |
| encParts | 17681 | 22 | — | 0260-volume.js |
| encEdge | 17705 | 14 | — | 0260-volume.js |
| nearSimples | 17720 | 12 | — | 0260-volume.js |
| nearSimple | 17732 | 1 | — | 0260-volume.js |
| shiftSq | 17734 | 1 | — | 0260-volume.js |
| encValues | 17736 | 1 | — | 0260-volume.js |
| encRound | 17738 | 39 | — | 0260-volume.js |
| encRect | 17779 | 33 | — | 0260-volume.js |
| encSum | 17814 | 28 | — | 0260-volume.js |
| encNumeric | 17844 | 6 | — | 0260-volume.js |
| encText | 17851 | 12 | — | 0260-volume.js |
| encExpr | 17865 | 13 | — | 0260-volume.js |
| encIntegral | 17880 | 20 | — | 0260-volume.js |
| encRegion | 17903 | 34 | — | 0260-volume.js |
| computeEnclosed | 17938 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18028 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18029 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18042 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18054 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18075 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18077 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18176 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18248 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18265 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18265 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18267 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18274 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18289 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18297 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18303 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18337 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18347 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18359 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18443 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18449 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18458 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18531 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18533 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18542 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18567 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18598 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18664 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18684 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18697 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18708 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18709 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18715 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18765 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18766 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18772 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18796 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18805 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18836 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18843 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18846 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18853 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18871 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18875 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18899 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18906 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18911 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18912 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19096 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19109 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19159 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19167 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19183 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19217 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19235 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19236 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19243 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19249 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19261 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19266 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19281 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19300 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19321 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19371 | 10 | — | 0290-3d-plot-1.js |
| labText | 19382 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19385 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19386 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19397 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19412 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19417 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19436 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19451 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19480 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19482 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19484 | 1 | — | 0290-3d-plot-1.js |
| digits | 19486 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19496 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19500 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19507 | 29 | — | 0290-3d-plot-1.js |
| digText | 19537 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19546 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19548 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19550 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19554 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19566 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19646 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19655 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19671 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19678 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19847 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19874 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19903 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19924 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19936 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19949 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19962 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20022 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20025 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20054 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20132 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20163 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20205 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20251 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20258 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20264 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20273 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20278 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20284 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20285 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20286 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20290 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20291 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20292 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20300 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20352 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20376 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20433 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20463 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20494 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20518 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20525 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20580 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20587 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20798 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20817 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20860 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20863 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20864 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20866 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20870 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20876 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20991 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21040 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21060 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21195 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21208 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21265 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21386 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21551 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21594 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21794 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21815 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21817 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21828 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21847 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21878 | 1 | — | 0310-3d-plot-3.js |
| pp | 21880 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21883 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21890 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21900 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21907 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21945 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21985 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21993 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22000 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22030 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22032 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22039 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22056 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22070 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22145 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22260 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22330 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22359 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22412 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22437 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22496 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22508 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22760 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22764 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23547 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23560 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23581 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23612 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23832 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23835 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23847 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23850 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23851 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23857 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23868 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23869 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23882 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23915 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23929 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23949 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23972 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23996 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24017 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24032 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24052 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24077 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24087 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24110 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24123 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24149 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24679 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24685 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24687 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24706 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24764 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24768 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24774 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24782 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24794 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24997 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25000 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25003 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25004 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25005 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25031 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25038 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25050 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25059 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25079 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25102 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25108 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25112 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25131 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25169 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25213 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25247 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25249 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25250 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25256 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25258 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25270 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25283 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25295 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25306 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25325 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25338 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25360 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25367 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25379 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25384 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25429 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25457 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25472 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25509 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25577 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25790 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25815 | 14 | — | 0380-user-definitions.js |
| noteNames | 25830 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25846 | 26 | — | 0380-user-definitions.js |
| renameDef | 25876 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25885 | 1 | — | 0380-user-definitions.js |
| openDefs | 25886 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26033 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26041 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26060 | 9 | — | 0390-exchange-rates.js |
| openRates | 26069 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26103 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26113 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26114 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26123 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26134 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26144 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26188 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26209 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26221 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26234 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26247 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26248 | 28 | — | 0400-history-search-selection.js |
| selKey | 26281 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26282 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26306 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26331 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26339 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26367 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26375 | 12 | — | 0400-history-search-selection.js |
| selMore | 26387 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26460 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26465 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26477 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26478 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26494 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26503 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26528 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26553 | 12 | — | 0410-memory-keys.js |
| showMemory | 26565 | 6 | — | 0410-memory-keys.js |
| memOp | 26577 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26594 | 3 | — | 0410-memory-keys.js |
| memAdd | 26597 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26647 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26664 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26674 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26680 | 5 | — | 0420-what-is-new.js |
| closeNews | 26687 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26688 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26733 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26756 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26757 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26760 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26771 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26773 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26802 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26812 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26817 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26826 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26876 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26878 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26894 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26903 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26912 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26930 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26952 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26970 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26979 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26996 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26999 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27005 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27014 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27024 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27035 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27059 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27080 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27081 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27095 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27101 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27107 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27122 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27226 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27233 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27261 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27267 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27276 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27283 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27292 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27297 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27302 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27303 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27304 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27313 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27318 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27329 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27336 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27360 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27363 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27380 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27411 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27418 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27421 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27424 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27428 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27439 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27458 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27677 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27695 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27697 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27705 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27708 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27717 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27724 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27731 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27759 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27760 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27764 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27776 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27790 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27852 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27885 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27974 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27987 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28020 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28083 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28085 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28121 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28134 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28148 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28149 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28152 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28154 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28167 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28181 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28242 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28252 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28262 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28365 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28440 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28490 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28563 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28603 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28608 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28614 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28672 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28679 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28681 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28701 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28702 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28703 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28705 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28708 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28709 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28755 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28770 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28774 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28780 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28786 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28832 | 1 | — | 0450-conversion.js |
| fuelFrom | 28833 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28836 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28855 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28857 | 5 | — | 0460-statistics-1.js |
| statNum | 28863 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28878 | 5 | — | 0460-statistics-1.js |
| statVal | 28887 | 4 | — | 0460-statistics-1.js |
| statPlain | 28899 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28910 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28922 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28934 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28947 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28954 | 4 | — | 0460-statistics-1.js |
| statMedian | 28964 | 1 | — | 0460-statistics-1.js |
| statSum | 28968 | 5 | — | 0460-statistics-1.js |
| statOne | 28974 | 17 | — | 0460-statistics-1.js |
| allSame | 28994 | 1 | — | 0460-statistics-1.js |
| statLine | 28997 | 17 | — | 0460-statistics-1.js |
| statR2 | 29016 | 10 | — | 0460-statistics-1.js |
| statModels | 29027 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29146 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29156 | 14 | — | 0460-statistics-1.js |
| slipKey | 29198 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29200 | 155 | — | 0460-statistics-1.js |
| importDecode | 29370 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29387 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29408 | 7 | — | 0460-statistics-1.js |
| importParse | 29416 | 33 | — | 0460-statistics-1.js |
| importFailText | 29449 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29460 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29475 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29550 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29574 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29580 | 2 | — | 0460-statistics-1.js |
| noteWord | 29584 | 1 | — | 0460-statistics-1.js |
| noteUses | 29586 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29600 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30276 | 9 | — | 0460-statistics-1.js |
| DISTS | 30286 | 7 | — | 0460-statistics-1.js |
| distCheck | 30295 | 7 | — | 0460-statistics-1.js |
| distPdf | 30303 | 14 | — | 0460-statistics-1.js |
| distMoments | 30338 | 7 | — | 0470-statistics-2.js |
| distRange | 30345 | 8 | — | 0470-statistics-2.js |
| distExpr | 30359 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30376 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30419 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30447 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30463 | 8 | — | 0470-statistics-2.js |
| tickNum | 30471 | 1 | — | 0470-statistics-2.js |
| binStep | 30475 | 10 | — | 0470-statistics-2.js |
| statPoly | 30486 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30507 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30509 | 1 | — | 0470-statistics-2.js |
| statsNow | 30515 | 1 | — | 0470-statistics-2.js |
| statsWith | 30522 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30534 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30557 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30571 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31309 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31691 | 1 | — | 0480-tools-1.js |
| toolMatches | 31692 | 6 | — | 0480-tools-1.js |
| toolTexts | 31703 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31716 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31725 | 4 | — | 0480-tools-1.js |
| toolMoment | 31734 | 1 | — | 0480-tools-1.js |
| toolCopy | 31735 | 1 | — | 0480-tools-1.js |
| toolKeep | 31736 | 1 | — | 0480-tools-1.js |
| toolMemo | 31738 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31739 | 1 | — | 0480-tools-1.js |
| itApi | 31740 | 8 | — | 0480-tools-1.js |
| loadCAD | 31749 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31755 | 4 | — | 0480-tools-1.js |
| cadApi | 31759 | 12 | — | 0480-tools-1.js |
| openCAD | 31771 | 4 | — | 0480-tools-1.js |
| pickCad | 31777 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31802 | 8 | — | 0480-tools-1.js |
| cadArrived | 31810 | 26 | — | 0480-tools-1.js |
| loadAR | 31837 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31840 | 4 | — | 0480-tools-1.js |
| arApi | 31846 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31853 | 3 | — | 0480-tools-1.js |
| loadTech | 31859 | 4 | — | 0480-tools-1.js |
| jsonOf | 31863 | 1 | — | 0480-tools-1.js |
| techApi | 31864 | 23 | — | 0480-tools-1.js |
| openTech | 31887 | 3 | — | 0480-tools-1.js |
| addToolLine | 31892 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31906 | 1 | — | 0480-tools-1.js |
| itKindOf | 31911 | 15 | — | 0480-tools-1.js |
| itWork | 31926 | 4 | — | 0480-tools-1.js |
| itPreview | 31931 | 8 | — | 0480-tools-1.js |
| itCommit | 31940 | 8 | — | 0480-tools-1.js |
| updateItBand | 31951 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31967 | 3 | — | 0480-tools-1.js |
| useTool | 31970 | 11 | — | 0480-tools-1.js |
| toolRow | 31981 | 5 | — | 0480-tools-1.js |
| openTools | 31986 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32052 | 2 | — | 0480-tools-1.js |
| PV | 32055 | 23 | — | 0480-tools-1.js |
| PHYS | 32080 | 144 | — | 0480-tools-1.js |
| sigDigits | 32225 | 8 | — | 0480-tools-1.js |
| sigRound | 32235 | 13 | — | 0480-tools-1.js |
| unitShow | 32249 | 1 | — | 0480-tools-1.js |
| supNum | 32250 | 1 | — | 0480-tools-1.js |
| unitDim | 32253 | 8 | — | 0480-tools-1.js |
| physValue | 32263 | 11 | — | 0480-tools-1.js |
| physParse | 32275 | 6 | — | 0480-tools-1.js |
| physSolve | 32282 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32322 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32523 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32524 | 1 | — | 0480-tools-1.js |
| prRng | 32527 | 5 | — | 0480-tools-1.js |
| prGcd | 32532 | 1 | — | 0480-tools-1.js |
| prQ | 32533 | 1 | — | 0480-tools-1.js |
| prQtext | 32534 | 1 | — | 0480-tools-1.js |
| prPoly | 32537 | 9 | — | 0480-tools-1.js |
| prMake | 32547 | 75 | — | 0480-tools-1.js |
| prSteps | 32623 | 1 | — | 0480-tools-1.js |
| prAsk | 32624 | 6 | — | 0480-tools-1.js |
| prAnswer | 32631 | 8 | — | 0480-tools-1.js |
| prParts | 32640 | 7 | — | 0480-tools-1.js |
| prJudge | 32648 | 23 | — | 0480-tools-1.js |
| prHint | 32672 | 11 | — | 0480-tools-1.js |
| prRedo | 32683 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32684 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32685 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32689 | 2 | — | 0480-tools-1.js |
| prIsIT | 32691 | 1 | — | 0480-tools-1.js |
| prSub | 32692 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32693 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32694 | 76 | — | 0480-tools-1.js |
| prAskIT | 32770 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32796 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32808 | 18 | — | 0480-tools-1.js |
| prHintIT | 32827 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32855 | 32 | — | 0480-tools-1.js |
| itGoName | 33003 | 6 | — | 0490-tools-2.js |
| itGo | 33009 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33014 | 23 | — | 0490-tools-2.js |
| openITIndex | 33037 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33051 | 13 | — | 0490-tools-2.js |
| prPrint | 33064 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33074 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33184 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33268 | 1 | — | 0490-tools-2.js |
| cardOf | 33277 | 1 | — | 0490-tools-2.js |
| levelName | 33278 | 1 | — | 0490-tools-2.js |
| openLearn | 33279 | 30 | — | 0490-tools-2.js |
| cardGraph | 33310 | 34 | — | 0490-tools-2.js |
| cardExample | 33348 | 18 | — | 0490-tools-2.js |
| cardSection | 33366 | 1 | — | 0490-tools-2.js |
| symLearned | 33383 | 1 | — | 0490-tools-2.js |
| symDictInto | 33384 | 26 | — | 0490-tools-2.js |
| symExample | 33414 | 7 | — | 0490-tools-2.js |
| symSlider | 33422 | 25 | — | 0490-tools-2.js |
| openSymCard | 33448 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33475 | 33 | — | 0490-tools-2.js |
| openCard | 33509 | 34 | — | 0490-tools-2.js |
| autoArgs | 33544 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33554 | 27 | — | 0490-tools-2.js |
| keyWhere | 33585 | 8 | — | 0490-tools-2.js |
| howShown | 33593 | 1 | — | 0490-tools-2.js |
| howGo | 33594 | 1 | — | 0490-tools-2.js |
| howRow | 33595 | 9 | — | 0490-tools-2.js |
| cardForLine | 33605 | 24 | — | 0490-tools-2.js |
| cardKeys | 33630 | 1 | — | 0490-tools-2.js |
| cardHow | 33635 | 7 | — | 0490-tools-2.js |
| lsE | 33643 | 1 | — | 0490-tools-2.js |
| lsS | 33644 | 1 | — | 0490-tools-2.js |
| lessonFill | 33655 | 10 | — | 0490-tools-2.js |
| prHow | 33666 | 1 | — | 0490-tools-2.js |
| unitSheet | 33669 | 10 | — | 0490-tools-2.js |
| newestLine | 33682 | 1 | — | 0490-tools-2.js |
| openToolId | 33683 | 1 | — | 0490-tools-2.js |
| open3dTry | 33684 | 7 | — | 0490-tools-2.js |
| needLine | 33691 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33692 | 36 | — | 0490-tools-2.js |
| openAppCard | 33728 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33747 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33752 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33760 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33772 | 8 | — | 0500-lists.js |
| openLists | 33780 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33790 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33856 | 2 | — | 0510-result-actions.js |
| copyActs | 33858 | 1 | — | 0510-result-actions.js |
| valueSheet | 33859 | 6 | — | 0510-result-actions.js |
| resultSheet | 33873 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33886 | 7 | — | 0510-result-actions.js |
| keepResult | 33900 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34073 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34278 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34315 | 10 | — | 0520-settings.js |
| fitBar | 34331 | 8 | — | 0520-settings.js |
| fitEntry | 34349 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34365 | 10 | — | 0520-settings.js |
| precisionSheet | 34376 | 14 | — | 0520-settings.js |
| cycle | 34390 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34416 | 5 | — | 0530-about.js |
| shareApp | 34422 | 6 | — | 0530-about.js |
| sendFeedback | 34430 | 9 | — | 0530-about.js |
| openAbout | 34439 | 51 | — | 0530-about.js |
| loadLicenses | 34491 | 10 | — | 0530-about.js |
| openLicenses | 34501 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34531 | 1 | — | 0540-pro.js |
| proPrompt | 34537 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34574 | 5 | — | 0540-pro.js |
| openTerms | 34582 | 1 | — | 0540-pro.js |
| cautionLine | 34588 | 4 | — | 0540-pro.js |
| joinSentences | 34593 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34598 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34610 | 1 | — | 0540-pro.js |
| PRO_LINE | 34612 | 24 | — | 0540-pro.js |
| PRO_INFO | 34637 | 32 | — | 0540-pro.js |
| proFeatures | 34673 | 7 | — | 0540-pro.js |
| proIco | 34703 | 6 | — | 0540-pro.js |
| freeFeatures | 34710 | 6 | — | 0540-pro.js |
| openPro | 34716 | 7 | — | 0540-pro.js |
| proStrip | 34727 | 18 | — | 0540-pro.js |
| fillPro | 34745 | 78 | — | 0540-pro.js |
| buyPro | 34823 | 4 | — | 0540-pro.js |
| restorePro | 34827 | 5 | — | 0540-pro.js |
| proChanged | 34833 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34849 | 30 | — | 0550-export.js |
| plainNumber | 34884 | 4 | — | 0550-export.js |
| clearHistImport | 34896 | 4 | histImport | 0550-export.js |
| importHistory | 34900 | 6 | histImport | 0550-export.js |
| csvContext | 34921 | 6 | — | 0550-export.js |
| readContext | 34927 | 13 | — | 0550-export.js |
| mapSnapshot | 34940 | 1 | — | 0550-export.js |
| fitFormOk | 34945 | 1 | — | 0550-export.js |
| histArith | 34951 | 28 | — | 0550-export.js |
| histValueOk | 34979 | 1 | — | 0550-export.js |
| histDec | 34987 | 1 | — | 0550-export.js |
| histKindCell | 34995 | 1 | — | 0550-export.js |
| histValueCell | 35002 | 1 | — | 0550-export.js |
| histSolFits | 35005 | 9 | — | 0550-export.js |
| histValueFits | 35017 | 21 | — | 0550-export.js |
| histToolFromFile | 35042 | 15 | — | 0550-export.js |
| histKeyExpr | 35058 | 1 | — | 0550-export.js |
| histFromComma | 35060 | 7 | — | 0550-export.js |
| histFromFile | 35071 | 6 | — | 0550-export.js |
| histExprFromFile | 35080 | 4 | — | 0550-export.js |
| histMinute | 35086 | 1 | — | 0550-export.js |
| histFileSame | 35099 | 23 | — | 0550-export.js |
| histAnswerKey | 35125 | 6 | — | 0550-export.js |
| histSameLine | 35134 | 2 | — | 0550-export.js |
| renumberRead | 35140 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35155 | 6 | — | 0550-export.js |
| parseHistoryFile | 35162 | 91 | — | 0550-export.js |
| histCsvKey | 35278 | 1 | — | 0550-export.js |
| readHistoryFile | 35287 | 85 | histPinned | 0550-export.js |
| historyFileText | 35376 | 1 | — | 0550-export.js |
| exportHistory | 35379 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35410 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35415 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35423 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35433 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35439 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35448 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35466 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35496 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35519 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35526 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35561 | 7 | — | 0570-back-pause.js |
| resetKeys | 35572 | 5 | — | 0570-back-pause.js |
| resetSheet | 35577 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35602 | 12 | — | 0570-back-pause.js |
| undoReady | 35616 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35620 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35622 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35625 | 7 | — | 0570-back-pause.js |
| resetAll | 35632 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35662 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35671 | 23 | — | 0570-back-pause.js |
| defsOf | 35694 | 1 | — | 0570-back-pause.js |
| namesGone | 35696 | 10 | — | 0570-back-pause.js |
| putBackLater | 35709 | 7 | — | 0570-back-pause.js |
| lostSheet | 35718 | 10 | — | 0570-back-pause.js |
| resetUndo | 35728 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35789 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35798 | 4 | — | 0570-back-pause.js |
| plainObj | 35802 | 1 | — | 0570-back-pause.js |
| keptInner | 35804 | 1 | — | 0570-back-pause.js |
| nameOk | 35806 | 1 | — | 0570-back-pause.js |
| textOk | 35807 | 1 | — | 0570-back-pause.js |
| defVarOk | 35808 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35809 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35812 | 2 | — | 0570-back-pause.js |
| backupValue | 35815 | 56 | — | 0570-back-pause.js |
| backupCheck | 35874 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35923 | 4 | — | 0570-back-pause.js |
| utf8Size | 35948 | 10 | — | 0570-back-pause.js |
| megabytes | 35958 | 1 | — | 0570-back-pause.js |
| groupedInt | 35959 | 1 | — | 0570-back-pause.js |
| backupOver | 35961 | 35 | — | 0570-back-pause.js |
| backupData | 35997 | 24 | — | 0570-back-pause.js |
| backupExport | 36021 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36058 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36072 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36090 | 13 | — | 0570-back-pause.js |
| backupArrived | 36104 | 7 | — | 0570-back-pause.js |
| backupSheet | 36112 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36142 | 1 | — | 0570-back-pause.js |
| defineEach | 36144 | 12 | — | 0570-back-pause.js |
| backupApply | 36156 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36207 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36208 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36241 | 3 | — | 0580-boot.js |
| activeSkin | 36244 | 1 | — | 0580-boot.js |
| skinFace | 36246 | 6 | — | 0580-boot.js |
| openSettingAt | 36253 | 8 | — | 0580-boot.js |
| openThemes | 36262 | 5 | — | 0580-boot.js |
| closeSkinTip | 36272 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36273 | 21 | skinTip | 0580-boot.js |
| tellBars | 36297 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36307 | 7 | — | 0580-boot.js |
| addKeyHint | 36315 | 4 | — | 0580-boot.js |
| syncKeyHints | 36319 | 6 | — | 0580-boot.js |
| fitKeyHints | 36327 | 13 | — | 0580-boot.js |
| applyTheme | 36341 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36372 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36396 | 20 | — | 0580-boot.js |
| chooseLanguage | 36419 | 5 | — | 0580-boot.js |
| langAutoLabel | 36425 | 5 | — | 0580-boot.js |
| langAutoNote | 36430 | 1 | — | 0580-boot.js |
| setLanguage | 36431 | 25 | — | 0580-boot.js |
| boot | 36480 | 28 | — | 0580-boot.js |
| startupMark | 36513 | 8 | — | 0580-boot.js |
| startEngine | 36521 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
