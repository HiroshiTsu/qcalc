# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,579、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22765 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30572 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29601 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24150 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22509 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5168 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27459 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25578 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34074 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16319 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13429 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24795 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21595 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32323 | 193 | tools | 0480-tools-1.js |
| openWhole | 8894 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18913 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20588 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31310 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19679 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16542 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21387 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29201 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11213 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25887 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32081 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17107 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16064 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15818 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14110 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21061 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11375 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27693 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10646 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26060 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8030 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26188 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29474 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12286 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36207 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5145 | 3 | 2 | commit, commitWork |
| stopping | 5145 | 3 | 2 | commit, commitWork |
| skinTip | 36272 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5145 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11746 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12286 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34894 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26903 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34407 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1609 | 2 | 1 | showPreview |
| progEl | 2270 | 2 | 1 | progBand |
| previewTimer | 3151 | 2 | 1 | exprChanged |
| busyTimer | 5145 | 2 | 1 | commitWork |
| flashTimer | 5439 | 2 | 1 | flashRecorded |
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
| engineFormOutside | 4838 | 75 | — | 0100-giac-1.js |
| exactAgain | 4924 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4935 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4972 | 15 | — | 0100-giac-1.js |
| quantityName | 4987 | 1 | — | 0100-giac-1.js |
| dimText | 4989 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5001 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5006 | 25 | — | 0100-giac-1.js |
| showPreview | 5039 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5051 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5052 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5053 | 36 | — | 0100-giac-1.js |
| inchHint | 5092 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5103 | 1 | — | 0100-giac-1.js |
| symbolNote | 5106 | 20 | — | 0100-giac-1.js |
| inchNote | 5126 | 11 | — | 0100-giac-1.js |
| cutMessage | 5138 | 6 | — | 0100-giac-1.js |
| commit | 5156 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5168 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5433 | 1 | — | 0100-giac-1.js |
| keptStale | 5434 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5436 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5440 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5447 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5491 | 19 | — | 0100-giac-1.js |
| releaseKept | 5512 | 31 | kept | 0100-giac-1.js |
| keptCut | 5549 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5597 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5621 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5631 | 16 | — | 0100-giac-1.js |
| definitionMade | 5647 | 27 | — | 0100-giac-1.js |
| setInput | 5674 | 8 | — | 0100-giac-1.js |
| hasAns | 5688 | 1 | — | 0110-giac-2.js |
| ansResolved | 5689 | 13 | — | 0110-giac-2.js |
| ansAgain | 5707 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5731 | 7 | — | 0110-giac-2.js |
| announce | 5762 | 7 | — | 0110-giac-2.js |
| formBoxes | 5795 | 1 | — | 0110-giac-2.js |
| cfRow | 5797 | 1 | — | 0110-giac-2.js |
| cfCol | 5798 | 1 | — | 0110-giac-2.js |
| cfOp | 5799 | 1 | — | 0110-giac-2.js |
| cfBig | 5800 | 1 | — | 0110-giac-2.js |
| cfT | 5801 | 1 | — | 0110-giac-2.js |
| cfLbl | 5802 | 1 | — | 0110-giac-2.js |
| textWidth | 5902 | 1 | — | 0110-giac-2.js |
| cfTeX | 5904 | 1 | — | 0110-giac-2.js |
| renderTeX | 5905 | 4 | — | 0110-giac-2.js |
| scanBox | 5913 | 11 | — | 0110-giac-2.js |
| boxText | 5925 | 5 | — | 0110-giac-2.js |
| isName | 5930 | 1 | — | 0110-giac-2.js |
| asUnknown | 5933 | 5 | — | 0110-giac-2.js |
| formUnknown | 5941 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5943 | 9 | — | 0110-giac-2.js |
| formVar | 5953 | 5 | — | 0110-giac-2.js |
| formValue | 5958 | 10 | — | 0110-giac-2.js |
| eqNames | 5969 | 4 | — | 0110-giac-2.js |
| countEq | 5973 | 1 | — | 0110-giac-2.js |
| formProblems | 5975 | 36 | — | 0110-giac-2.js |
| formMissing | 6012 | 9 | — | 0110-giac-2.js |
| openForm | 6022 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6145 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6207 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6231 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6281 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6285 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6320 | 7 | — | 0110-giac-2.js |
| showCellPos | 6327 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6332 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6360 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6370 | 1 | — | 0110-giac-2.js |
| buildEquations | 6371 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6405 | 2 | — | 0110-giac-2.js |
| removeEquation | 6407 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6418 | 6 | — | 0110-giac-2.js |
| eqSide | 6425 | 5 | — | 0110-giac-2.js |
| solveExpr | 6430 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6444 | 4 | — | 0110-giac-2.js |
| closeForm | 6448 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6460 | 4 | — | 0110-giac-2.js |
| focusBox | 6467 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6476 | 11 | — | 0110-giac-2.js |
| formEnter | 6490 | 17 | — | 0110-giac-2.js |
| formChanged | 6507 | 67 | — | 0110-giac-2.js |
| revealResult | 6578 | 14 | — | 0110-giac-2.js |
| formInsert | 6593 | 17 | — | 0110-giac-2.js |
| formCalculate | 6610 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6643 | 8 | — | 0110-giac-2.js |
| formRestore | 6651 | 8 | — | 0110-giac-2.js |
| formRemember | 6660 | 19 | — | 0110-giac-2.js |
| keepDraft | 6682 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6687 | 5 | — | 0110-giac-2.js |
| formStep | 6693 | 14 | — | 0110-giac-2.js |
| formClear | 6707 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6718 | 23 | — | 0110-giac-2.js |
| matrixCells | 6742 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6752 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6765 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6782 | 11 | — | 0110-giac-2.js |
| pasteValue | 6795 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6803 | 10 | — | 0110-giac-2.js |
| pastedValues | 6814 | 12 | — | 0110-giac-2.js |
| pasteText | 6828 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6834 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6901 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6910 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6939 | 27 | — | 0110-giac-2.js |
| parseBlock | 6966 | 17 | — | 0110-giac-2.js |
| formPaste | 6983 | 42 | — | 0110-giac-2.js |
| splitTop | 7027 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7038 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7081 | 8 | — | 0110-giac-2.js |
| hasX | 7095 | 1 | — | 0110-giac-2.js |
| hasVar | 7096 | 1 | — | 0110-giac-2.js |
| r6 | 7097 | 1 | — | 0110-giac-2.js |
| eqVars | 7098 | 4 | — | 0110-giac-2.js |
| formGraphable | 7102 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7122 | 11 | — | 0110-giac-2.js |
| around | 7133 | 1 | — | 0110-giac-2.js |
| pairText | 7134 | 1 | — | 0110-giac-2.js |
| formGraph | 7135 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7219 | 11 | — | 0120-giac-3.js |
| plotSystem | 7231 | 15 | — | 0120-giac-3.js |
| matrixRows | 7257 | 15 | — | 0120-giac-3.js |
| graphRoute | 7272 | 32 | — | 0120-giac-3.js |
| graphOf | 7304 | 23 | — | 0120-giac-3.js |
| graphLabel | 7328 | 2 | — | 0120-giac-3.js |
| plottable | 7335 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7344 | 1 | — | 0120-giac-3.js |
| beforeClose | 7346 | 4 | — | 0120-giac-3.js |
| selectBox | 7352 | 17 | — | 0120-giac-3.js |
| firstPart | 7371 | 5 | — | 0120-giac-3.js |
| referenceParts | 7389 | 1 | — | 0120-giac-3.js |
| referenceText | 7390 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7391 | 1 | — | 0120-giac-3.js |
| lineRefs | 7393 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7394 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7416 | 16 | — | 0120-giac-3.js |
| rowValue | 7462 | 7 | — | 0120-giac-3.js |
| insertText | 7472 | 7 | — | 0120-giac-3.js |
| wrapValue | 7479 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7493 | 7 | — | 0120-giac-3.js |
| roundHowText | 7501 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7507 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7532 | 4 | — | 0120-giac-3.js |
| halfUlp | 7537 | 5 | — | 0120-giac-3.js |
| keptValue | 7549 | 7 | — | 0120-giac-3.js |
| applyUnc | 7558 | 10 | — | 0120-giac-3.js |
| settlePM | 7572 | 1 | — | 0120-giac-3.js |
| settleUnc | 7577 | 21 | — | 0120-giac-3.js |
| pmRight | 7616 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7617 | 1 | — | 0120-giac-3.js |
| lossKind | 7618 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7633 | 1 | — | 0120-giac-3.js |
| lossFound | 7636 | 17 | — | 0120-giac-3.js |
| settleLoss | 7655 | 31 | — | 0120-giac-3.js |
| lossPreview | 7688 | 6 | — | 0120-giac-3.js |
| decParts | 7696 | 6 | — | 0120-giac-3.js |
| sigDigits | 7703 | 1 | — | 0120-giac-3.js |
| roundSig | 7705 | 12 | — | 0120-giac-3.js |
| decAgree | 7718 | 7 | — | 0120-giac-3.js |
| curPrecision | 7726 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7730 | 1 | — | 0120-giac-3.js |
| ansBack | 7746 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7764 | 1 | — | 0120-giac-3.js |
| bigGet | 7770 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7773 | 1 | — | 0120-giac-3.js |
| bigTried | 7774 | 1 | — | 0120-giac-3.js |
| hpGet | 7775 | 1 | — | 0120-giac-3.js |
| selUnc | 7779 | 5 | — | 0120-giac-3.js |
| lineUsable | 7785 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7787 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7791 | 5 | — | 0120-giac-3.js |
| refApprox | 7797 | 12 | — | 0120-giac-3.js |
| refineRefs | 7813 | 31 | — | 0120-giac-3.js |
| askExact | 7850 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7857 | 10 | — | 0120-giac-3.js |
| knowSure | 7869 | 17 | — | 0120-giac-3.js |
| sureRefs | 7887 | 1 | — | 0120-giac-3.js |
| lineAgain | 7893 | 1 | — | 0120-giac-3.js |
| bigExact | 7894 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7936 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7948 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7954 | 4 | — | 0120-giac-3.js |
| insertResult | 7959 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7997 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8006 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8008 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8014 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8015 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8023 | 1 | — | 0120-giac-3.js |
| renderHistory | 8031 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8070 | 4 | — | 0120-giac-3.js |
| drawOlder | 8074 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8089 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8093 | 12 | — | 0120-giac-3.js |
| historyItem | 8106 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8169 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8195 | 16 | — | 0120-giac-3.js |
| oneItems | 8217 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8218 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8219 | 11 | — | 0120-giac-3.js |
| oneLines | 8230 | 14 | — | 0120-giac-3.js |
| edgeFade | 8246 | 6 | — | 0120-giac-3.js |
| fadeSel | 8256 | 1 | — | 0120-giac-3.js |
| fadesIn | 8257 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8270 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8279 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8305 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8356 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8357 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8365 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8399 | 92 | — | 0120-giac-3.js |
| functionOfX | 8494 | 8 | — | 0120-giac-3.js |
| outerParens | 8503 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8522 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8581 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8591 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8601 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8614 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8618 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8630 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8643 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8646 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8666 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8672 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8673 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8680 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8709 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8710 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8714 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8734 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8847 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8894 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9083 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9148 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9180 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9201 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10313 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10325 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10348 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10351 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10355 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10372 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10376 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10377 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10389 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10400 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10462 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10501 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10630 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10672 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10679 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10680 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10693 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10694 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10695 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10701 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10727 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10735 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10801 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10843 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10852 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10861 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10870 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10880 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10894 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10910 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10915 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10927 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10928 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10930 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10932 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10935 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10942 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10954 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10955 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10957 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10966 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10969 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10980 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10981 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10998 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11014 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11029 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11043 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11044 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11046 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11093 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11111 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11119 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11140 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11141 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11152 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11165 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11199 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11213 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11367 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11376 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11394 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11403 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11424 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11430 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11451 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11457 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11467 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11482 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11514 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11519 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11558 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11587 | 17 | — | 0150-a-line-of-the.js |
| panel | 11606 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11651 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11718 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11726 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11747 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11752 | 14 | — | 0160-examples.js |
| runStarter | 11766 | 6 | nextOpts | 0160-examples.js |
| useExample | 11916 | 5 | — | 0160-examples.js |
| openExamples | 11921 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11955 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11990 | 7 | — | 0170-catalogs.js |
| catName | 12034 | 1 | — | 0170-catalogs.js |
| openCatalog | 12153 | 73 | — | 0170-catalogs.js |
| catalogRow | 12226 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12259 | 11 | — | 0170-catalogs.js |
| useItem | 12270 | 5 | — | 0170-catalogs.js |
| unitText | 12312 | 5 | — | 0170-catalogs.js |
| loadSugData | 12317 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12324 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12352 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12368 | 15 | — | 0170-catalogs.js |
| unitsIn | 12385 | 14 | — | 0170-catalogs.js |
| unitNote | 12399 | 1 | — | 0170-catalogs.js |
| conversionChips | 12401 | 13 | — | 0170-catalogs.js |
| nameChips | 12416 | 40 | — | 0170-catalogs.js |
| unitCategory | 12457 | 4 | — | 0170-catalogs.js |
| showSuggest | 12461 | 11 | — | 0170-catalogs.js |
| applySuggest | 12473 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12494 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12536 | 62 | — | 0170-catalogs.js |
| argContext | 12603 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12621 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12657 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12685 | 1 | — | 0180-plot.js |
| topParts | 12687 | 12 | — | 0180-plot.js |
| topEquals | 12700 | 9 | — | 0180-plot.js |
| lineItems | 12712 | 28 | — | 0180-plot.js |
| equal2dKey | 12744 | 1 | — | 0180-plot.js |
| equal2dFor | 12745 | 9 | — | 0180-plot.js |
| plotItems | 12754 | 7 | — | 0180-plot.js |
| itemDefines | 12764 | 1 | — | 0180-plot.js |
| boxKind | 12778 | 1 | — | 0180-plot.js |
| tRange | 12780 | 1 | — | 0180-plot.js |
| sampleCurve | 12782 | 27 | — | 0180-plot.js |
| marchCells | 12811 | 48 | — | 0180-plot.js |
| gridAxis | 12859 | 1 | — | 0180-plot.js |
| computeImplicit | 12861 | 50 | — | 0180-plot.js |
| implicitWindow | 12912 | 8 | — | 0180-plot.js |
| shownExpr | 12923 | 1 | — | 0180-plot.js |
| setItems | 12924 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12965 | 1 | — | 0190-sliders.js |
| sliderLetters | 12967 | 13 | — | 0190-sliders.js |
| withSliders | 12981 | 4 | — | 0190-sliders.js |
| sliderOf | 12988 | 9 | — | 0190-sliders.js |
| sliderSet | 12997 | 5 | — | 0190-sliders.js |
| sliderValues | 13002 | 5 | — | 0190-sliders.js |
| sliderShown | 13007 | 1 | — | 0190-sliders.js |
| sliderBox | 13010 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13136 | 22 | — | 0190-sliders.js |
| sliderGif | 13160 | 39 | — | 0190-sliders.js |
| frameWithBand | 13200 | 12 | — | 0190-sliders.js |
| closedCurve | 13214 | 6 | — | 0190-sliders.js |
| selfCrossings | 13226 | 35 | — | 0190-sliders.js |
| crossesItself | 13261 | 38 | — | 0190-sliders.js |
| overlapShare | 13302 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13338 | 1 | — | 0190-sliders.js |
| curveValue | 13339 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13355 | 23 | — | 0190-sliders.js |
| computeCurves | 13378 | 12 | — | 0190-sliders.js |
| curvesBox | 13391 | 8 | — | 0190-sliders.js |
| drawCurves | 13399 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13419 | 10 | — | 0190-sliders.js |
| openPlot | 13429 | 200 | — | 0190-sliders.js |
| openPlotWith | 13637 | 30 | — | 0190-sliders.js |
| askEngine | 13673 | 4 | — | 0190-sliders.js |
| numValue | 13681 | 4 | — | 0190-sliders.js |
| exactText | 13686 | 4 | — | 0190-sliders.js |
| applyPending | 13691 | 45 | — | 0190-sliders.js |
| compute | 13736 | 93 | — | 0190-sliders.js |
| autoView | 13829 | 50 | — | 0190-sliders.js |
| ctlRoom | 13880 | 4 | — | 0190-sliders.js |
| withoutRoom | 13885 | 5 | — | 0190-sliders.js |
| gifRoom | 13891 | 5 | — | 0190-sliders.js |
| niceStep | 13896 | 6 | — | 0190-sliders.js |
| engineNum | 13903 | 3 | — | 0190-sliders.js |
| fmt | 13907 | 7 | — | 0190-sliders.js |
| gridValues | 13916 | 8 | — | 0190-sliders.js |
| viewOk | 13925 | 4 | — | 0190-sliders.js |
| draw | 13929 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14040 | 27 | — | 0190-sliders.js |
| shortValue | 14069 | 10 | — | 0190-sliders.js |
| zoom | 14079 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14110 | 134 | — | 0190-sliders.js |
| showPoint | 14244 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14270 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14319 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14320 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14325 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14341 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14345 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14346 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14361 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14390 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14400 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14421 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14473 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14478 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14480 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14489 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14500 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14511 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14522 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14547 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14562 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14583 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14590 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14597 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14616 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14636 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14649 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14678 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14683 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14704 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14706 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14725 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14748 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14754 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14762 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14781 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14812 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14824 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14837 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14839 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14844 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14850 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14851 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14853 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14854 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14861 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14879 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14906 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14974 | 56 | — | 0230-area.js |
| syncAreaBox | 15031 | 8 | — | 0230-area.js |
| setAreaOpen | 15041 | 11 | — | 0230-area.js |
| revToggled | 15054 | 11 | — | 0230-area.js |
| revFailed | 15073 | 6 | — | 0230-area.js |
| revLit | 15079 | 1 | — | 0230-area.js |
| revTo3d | 15080 | 25 | — | 0230-area.js |
| revHint | 15107 | 13 | — | 0230-area.js |
| revReady | 15122 | 7 | — | 0230-area.js |
| buildShapes | 15133 | 27 | — | 0230-area.js |
| buildShapes2d | 15160 | 1 | — | 0230-area.js |
| drawShape2d | 15163 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15174 | 19 | — | 0230-area.js |
| areaG | 15193 | 1 | — | 0230-area.js |
| areaTyped | 15197 | 1 | — | 0230-area.js |
| areaPairChanged | 15198 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15268 | 16 | — | 0230-area.js |
| findCrossings | 15288 | 34 | — | 0230-area.js |
| crossingsOver | 15325 | 12 | — | 0230-area.js |
| niceNumber | 15339 | 14 | — | 0230-area.js |
| short | 15353 | 1 | — | 0230-area.js |
| numberPart | 15355 | 4 | — | 0230-area.js |
| splitRoots | 15360 | 8 | — | 0230-area.js |
| computeArea | 15371 | 10 | — | 0230-area.js |
| areaKey | 15382 | 4 | — | 0230-area.js |
| showAreaMode | 15386 | 7 | — | 0230-area.js |
| setAreaMode | 15393 | 11 | — | 0230-area.js |
| revealArea | 15405 | 9 | — | 0230-area.js |
| computeAreaOnly | 15415 | 75 | — | 0230-area.js |
| seriesY | 15492 | 11 | — | 0230-area.js |
| drawArea | 15503 | 88 | — | 0230-area.js |
| fmtK | 15592 | 5 | — | 0230-area.js |
| revState | 15598 | 4 | — | 0230-area.js |
| revUndoable | 15602 | 12 | — | 0230-area.js |
| revRestore | 15614 | 7 | — | 0230-area.js |
| revOpen | 15622 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15641 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15642 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15649 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15661 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15664 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15678 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15712 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15719 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15727 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15747 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15757 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15761 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15816 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15818 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15956 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15983 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16064 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16208 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16240 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16253 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16269 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16270 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16272 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16284 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16297 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16304 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16308 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16319 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16525 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16542 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16708 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16726 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16729 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16753 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16773 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16780 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16805 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16818 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16884 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16998 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17033 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17046 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17076 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17098 | 1 | — | 0260-volume.js |
| shapeTo3d | 17100 | 7 | — | 0260-volume.js |
| buildVolume3d | 17107 | 143 | — | 0260-volume.js |
| volumeAuto | 17252 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17264 | 6 | — | 0260-volume.js |
| drawSphere | 17272 | 25 | — | 0260-volume.js |
| clearVolume | 17298 | 8 | — | 0260-volume.js |
| setVolumeShade | 17308 | 15 | — | 0260-volume.js |
| solidNow | 17331 | 7 | — | 0260-volume.js |
| showSolidValues | 17338 | 17 | — | 0260-volume.js |
| solidRefresh | 17356 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17361 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17368 | 30 | — | 0260-volume.js |
| volumeSetup | 17399 | 10 | — | 0260-volume.js |
| realRegion | 17419 | 10 | — | 0260-volume.js |
| findRealRegion | 17429 | 58 | — | 0260-volume.js |
| signChanges | 17488 | 9 | — | 0260-volume.js |
| polar | 17497 | 1 | — | 0260-volume.js |
| regionExpr | 17500 | 6 | — | 0260-volume.js |
| regionNumeric | 17508 | 10 | — | 0260-volume.js |
| regionDigits | 17519 | 1 | — | 0260-volume.js |
| regionExact | 17525 | 1 | — | 0260-volume.js |
| regionIntegral | 17528 | 9 | — | 0260-volume.js |
| aboutValue | 17538 | 1 | — | 0260-volume.js |
| computeVolume | 17541 | 32 | — | 0260-volume.js |
| encOffer | 17576 | 9 | — | 0260-volume.js |
| computeSurface | 17587 | 64 | — | 0260-volume.js |
| encD | 17674 | 1 | — | 0260-volume.js |
| encGrid | 17676 | 5 | — | 0260-volume.js |
| encParts | 17682 | 22 | — | 0260-volume.js |
| encEdge | 17706 | 14 | — | 0260-volume.js |
| nearSimples | 17721 | 12 | — | 0260-volume.js |
| nearSimple | 17733 | 1 | — | 0260-volume.js |
| shiftSq | 17735 | 1 | — | 0260-volume.js |
| encValues | 17737 | 1 | — | 0260-volume.js |
| encRound | 17739 | 39 | — | 0260-volume.js |
| encRect | 17780 | 33 | — | 0260-volume.js |
| encSum | 17815 | 28 | — | 0260-volume.js |
| encNumeric | 17845 | 6 | — | 0260-volume.js |
| encText | 17852 | 12 | — | 0260-volume.js |
| encExpr | 17866 | 13 | — | 0260-volume.js |
| encIntegral | 17881 | 20 | — | 0260-volume.js |
| encRegion | 17904 | 34 | — | 0260-volume.js |
| computeEnclosed | 17939 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18029 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18030 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18043 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18055 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18076 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18078 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18177 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18249 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18266 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18266 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18268 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18275 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18290 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18298 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18304 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18338 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18348 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18360 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18444 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18450 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18459 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18532 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18534 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18543 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18568 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18599 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18665 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18685 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18698 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18709 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18710 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18716 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18766 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18767 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18773 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18797 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18806 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18837 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18844 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18847 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18854 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18872 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18876 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18900 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18907 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18912 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18913 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19097 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19110 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19160 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19168 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19184 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19218 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19236 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19237 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19244 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19250 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19262 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19267 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19282 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19301 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19322 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19372 | 10 | — | 0290-3d-plot-1.js |
| labText | 19383 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19386 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19387 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19398 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19413 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19418 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19437 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19452 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19481 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19483 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19485 | 1 | — | 0290-3d-plot-1.js |
| digits | 19487 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19497 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19501 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19508 | 29 | — | 0290-3d-plot-1.js |
| digText | 19538 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19547 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19549 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19551 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19555 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19567 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19647 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19656 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19672 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19679 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19848 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19875 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19904 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19925 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19937 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19950 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19963 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20023 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20026 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20055 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20133 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20164 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20206 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20252 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20259 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20265 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20274 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20279 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20285 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20286 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20287 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20291 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20292 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20293 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20301 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20353 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20377 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20434 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20464 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20495 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20519 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20526 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20581 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20588 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20799 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20818 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20861 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20864 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20865 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20867 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20871 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20877 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20992 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21041 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21061 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21196 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21209 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21266 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21387 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21552 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21595 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21795 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21816 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21818 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21829 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21848 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21879 | 1 | — | 0310-3d-plot-3.js |
| pp | 21881 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21884 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21891 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21901 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21908 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21946 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21986 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21994 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22001 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22031 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22033 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22040 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22057 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22071 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22146 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22261 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22331 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22360 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22413 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22438 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22497 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22509 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22761 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22765 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23548 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23561 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23582 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23613 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23836 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23846 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23848 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23852 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23858 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23869 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23870 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23883 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23916 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23930 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23950 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23973 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23997 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24018 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24033 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24053 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24078 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24088 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24111 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24124 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24150 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24680 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24686 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24688 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24707 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24765 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24769 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24775 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24783 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24795 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24998 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25001 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25004 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25005 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25006 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25032 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25039 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25051 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25060 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25080 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25103 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25109 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25113 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25132 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25170 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25214 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25248 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25250 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25251 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25257 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25259 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25271 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25284 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25296 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25307 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25326 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25339 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25361 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25368 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25380 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25385 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25430 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25458 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25473 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25510 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25578 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25791 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25816 | 14 | — | 0380-user-definitions.js |
| noteNames | 25831 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25847 | 26 | — | 0380-user-definitions.js |
| renameDef | 25877 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25886 | 1 | — | 0380-user-definitions.js |
| openDefs | 25887 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26034 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26042 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26061 | 9 | — | 0390-exchange-rates.js |
| openRates | 26070 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26104 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26114 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26115 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26124 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26135 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26145 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26189 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26210 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26222 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26235 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26248 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26249 | 28 | — | 0400-history-search-selection.js |
| selKey | 26282 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26283 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26307 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26332 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26340 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26368 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26376 | 12 | — | 0400-history-search-selection.js |
| selMore | 26388 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26461 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26466 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26478 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26479 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26495 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26504 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26529 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26554 | 12 | — | 0410-memory-keys.js |
| showMemory | 26566 | 6 | — | 0410-memory-keys.js |
| memOp | 26578 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26595 | 3 | — | 0410-memory-keys.js |
| memAdd | 26598 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26648 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26665 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26675 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26681 | 5 | — | 0420-what-is-new.js |
| closeNews | 26688 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26689 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26734 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26757 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26758 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26761 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26772 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26774 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26803 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26813 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26818 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26827 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26877 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26879 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26895 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26904 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26913 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26931 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26953 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26971 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26980 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26997 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27000 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27006 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27015 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27025 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27036 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27060 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27081 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27082 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27096 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27102 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27108 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27123 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27227 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27234 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27262 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27268 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27277 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27284 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27293 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27298 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27303 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27304 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27305 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27314 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27319 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27330 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27337 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27361 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27364 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27381 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27412 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27419 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27422 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27425 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27429 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27440 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27459 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27678 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27696 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27698 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27706 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27709 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27718 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27725 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27732 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27760 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27761 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27765 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27777 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27791 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27853 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27886 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27975 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27988 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28021 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28084 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28086 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28122 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28134 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28134 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28137 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28143 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28149 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28153 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28155 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28168 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28182 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28243 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28253 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28263 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28366 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28441 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28491 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28564 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28604 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28609 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28615 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28673 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28680 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28682 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28702 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28703 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28704 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28706 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28709 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28710 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28756 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28771 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28775 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28781 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28787 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28833 | 1 | — | 0450-conversion.js |
| fuelFrom | 28834 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28837 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28856 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28858 | 5 | — | 0460-statistics-1.js |
| statNum | 28864 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28879 | 5 | — | 0460-statistics-1.js |
| statVal | 28888 | 4 | — | 0460-statistics-1.js |
| statPlain | 28900 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28911 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28923 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28935 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28948 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28955 | 4 | — | 0460-statistics-1.js |
| statMedian | 28965 | 1 | — | 0460-statistics-1.js |
| statSum | 28969 | 5 | — | 0460-statistics-1.js |
| statOne | 28975 | 17 | — | 0460-statistics-1.js |
| allSame | 28995 | 1 | — | 0460-statistics-1.js |
| statLine | 28998 | 17 | — | 0460-statistics-1.js |
| statR2 | 29017 | 10 | — | 0460-statistics-1.js |
| statModels | 29028 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29147 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29157 | 14 | — | 0460-statistics-1.js |
| slipKey | 29199 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29201 | 155 | — | 0460-statistics-1.js |
| importDecode | 29371 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29388 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29409 | 7 | — | 0460-statistics-1.js |
| importParse | 29417 | 33 | — | 0460-statistics-1.js |
| importFailText | 29450 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29461 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29476 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29551 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29575 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29581 | 2 | — | 0460-statistics-1.js |
| noteWord | 29585 | 1 | — | 0460-statistics-1.js |
| noteUses | 29587 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29601 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30277 | 9 | — | 0460-statistics-1.js |
| DISTS | 30287 | 7 | — | 0460-statistics-1.js |
| distCheck | 30296 | 7 | — | 0460-statistics-1.js |
| distPdf | 30304 | 14 | — | 0460-statistics-1.js |
| distMoments | 30339 | 7 | — | 0470-statistics-2.js |
| distRange | 30346 | 8 | — | 0470-statistics-2.js |
| distExpr | 30360 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30377 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30420 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30448 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30464 | 8 | — | 0470-statistics-2.js |
| tickNum | 30472 | 1 | — | 0470-statistics-2.js |
| binStep | 30476 | 10 | — | 0470-statistics-2.js |
| statPoly | 30487 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30508 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30510 | 1 | — | 0470-statistics-2.js |
| statsNow | 30516 | 1 | — | 0470-statistics-2.js |
| statsWith | 30523 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30535 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30558 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30572 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31310 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31692 | 1 | — | 0480-tools-1.js |
| toolMatches | 31693 | 6 | — | 0480-tools-1.js |
| toolTexts | 31704 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31717 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31726 | 4 | — | 0480-tools-1.js |
| toolMoment | 31735 | 1 | — | 0480-tools-1.js |
| toolCopy | 31736 | 1 | — | 0480-tools-1.js |
| toolKeep | 31737 | 1 | — | 0480-tools-1.js |
| toolMemo | 31739 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31740 | 1 | — | 0480-tools-1.js |
| itApi | 31741 | 8 | — | 0480-tools-1.js |
| loadCAD | 31750 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31756 | 4 | — | 0480-tools-1.js |
| cadApi | 31760 | 12 | — | 0480-tools-1.js |
| openCAD | 31772 | 4 | — | 0480-tools-1.js |
| pickCad | 31778 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31803 | 8 | — | 0480-tools-1.js |
| cadArrived | 31811 | 26 | — | 0480-tools-1.js |
| loadAR | 31838 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31841 | 4 | — | 0480-tools-1.js |
| arApi | 31847 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31854 | 3 | — | 0480-tools-1.js |
| loadTech | 31860 | 4 | — | 0480-tools-1.js |
| jsonOf | 31864 | 1 | — | 0480-tools-1.js |
| techApi | 31865 | 23 | — | 0480-tools-1.js |
| openTech | 31888 | 3 | — | 0480-tools-1.js |
| addToolLine | 31893 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31907 | 1 | — | 0480-tools-1.js |
| itKindOf | 31912 | 15 | — | 0480-tools-1.js |
| itWork | 31927 | 4 | — | 0480-tools-1.js |
| itPreview | 31932 | 8 | — | 0480-tools-1.js |
| itCommit | 31941 | 8 | — | 0480-tools-1.js |
| updateItBand | 31952 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31968 | 3 | — | 0480-tools-1.js |
| useTool | 31971 | 11 | — | 0480-tools-1.js |
| toolRow | 31982 | 5 | — | 0480-tools-1.js |
| openTools | 31987 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32053 | 2 | — | 0480-tools-1.js |
| PV | 32056 | 23 | — | 0480-tools-1.js |
| PHYS | 32081 | 144 | — | 0480-tools-1.js |
| sigDigits | 32226 | 8 | — | 0480-tools-1.js |
| sigRound | 32236 | 13 | — | 0480-tools-1.js |
| unitShow | 32250 | 1 | — | 0480-tools-1.js |
| supNum | 32251 | 1 | — | 0480-tools-1.js |
| unitDim | 32254 | 8 | — | 0480-tools-1.js |
| physValue | 32264 | 11 | — | 0480-tools-1.js |
| physParse | 32276 | 6 | — | 0480-tools-1.js |
| physSolve | 32283 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32323 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32524 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32525 | 1 | — | 0480-tools-1.js |
| prRng | 32528 | 5 | — | 0480-tools-1.js |
| prGcd | 32533 | 1 | — | 0480-tools-1.js |
| prQ | 32534 | 1 | — | 0480-tools-1.js |
| prQtext | 32535 | 1 | — | 0480-tools-1.js |
| prPoly | 32538 | 9 | — | 0480-tools-1.js |
| prMake | 32548 | 75 | — | 0480-tools-1.js |
| prSteps | 32624 | 1 | — | 0480-tools-1.js |
| prAsk | 32625 | 6 | — | 0480-tools-1.js |
| prAnswer | 32632 | 8 | — | 0480-tools-1.js |
| prParts | 32641 | 7 | — | 0480-tools-1.js |
| prJudge | 32649 | 23 | — | 0480-tools-1.js |
| prHint | 32673 | 11 | — | 0480-tools-1.js |
| prRedo | 32684 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32685 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32686 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32690 | 2 | — | 0480-tools-1.js |
| prIsIT | 32692 | 1 | — | 0480-tools-1.js |
| prSub | 32693 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32694 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32695 | 76 | — | 0480-tools-1.js |
| prAskIT | 32771 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32797 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32809 | 18 | — | 0480-tools-1.js |
| prHintIT | 32828 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32856 | 32 | — | 0480-tools-1.js |
| itGoName | 33004 | 6 | — | 0490-tools-2.js |
| itGo | 33010 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33015 | 23 | — | 0490-tools-2.js |
| openITIndex | 33038 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33052 | 13 | — | 0490-tools-2.js |
| prPrint | 33065 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33075 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33185 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33269 | 1 | — | 0490-tools-2.js |
| cardOf | 33278 | 1 | — | 0490-tools-2.js |
| levelName | 33279 | 1 | — | 0490-tools-2.js |
| openLearn | 33280 | 30 | — | 0490-tools-2.js |
| cardGraph | 33311 | 34 | — | 0490-tools-2.js |
| cardExample | 33349 | 18 | — | 0490-tools-2.js |
| cardSection | 33367 | 1 | — | 0490-tools-2.js |
| symLearned | 33384 | 1 | — | 0490-tools-2.js |
| symDictInto | 33385 | 26 | — | 0490-tools-2.js |
| symExample | 33415 | 7 | — | 0490-tools-2.js |
| symSlider | 33423 | 25 | — | 0490-tools-2.js |
| openSymCard | 33449 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33476 | 33 | — | 0490-tools-2.js |
| openCard | 33510 | 34 | — | 0490-tools-2.js |
| autoArgs | 33545 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33555 | 27 | — | 0490-tools-2.js |
| keyWhere | 33586 | 8 | — | 0490-tools-2.js |
| howShown | 33594 | 1 | — | 0490-tools-2.js |
| howGo | 33595 | 1 | — | 0490-tools-2.js |
| howRow | 33596 | 9 | — | 0490-tools-2.js |
| cardForLine | 33606 | 24 | — | 0490-tools-2.js |
| cardKeys | 33631 | 1 | — | 0490-tools-2.js |
| cardHow | 33636 | 7 | — | 0490-tools-2.js |
| lsE | 33644 | 1 | — | 0490-tools-2.js |
| lsS | 33645 | 1 | — | 0490-tools-2.js |
| lessonFill | 33656 | 10 | — | 0490-tools-2.js |
| prHow | 33667 | 1 | — | 0490-tools-2.js |
| unitSheet | 33670 | 10 | — | 0490-tools-2.js |
| newestLine | 33683 | 1 | — | 0490-tools-2.js |
| openToolId | 33684 | 1 | — | 0490-tools-2.js |
| open3dTry | 33685 | 7 | — | 0490-tools-2.js |
| needLine | 33692 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33693 | 36 | — | 0490-tools-2.js |
| openAppCard | 33729 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33748 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33753 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33761 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33773 | 8 | — | 0500-lists.js |
| openLists | 33781 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33791 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33857 | 2 | — | 0510-result-actions.js |
| copyActs | 33859 | 1 | — | 0510-result-actions.js |
| valueSheet | 33860 | 6 | — | 0510-result-actions.js |
| resultSheet | 33874 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33887 | 7 | — | 0510-result-actions.js |
| keepResult | 33901 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34074 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34279 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34316 | 10 | — | 0520-settings.js |
| fitBar | 34332 | 8 | — | 0520-settings.js |
| fitEntry | 34350 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34366 | 10 | — | 0520-settings.js |
| precisionSheet | 34377 | 14 | — | 0520-settings.js |
| cycle | 34391 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34417 | 5 | — | 0530-about.js |
| shareApp | 34423 | 6 | — | 0530-about.js |
| sendFeedback | 34431 | 9 | — | 0530-about.js |
| openAbout | 34440 | 51 | — | 0530-about.js |
| loadLicenses | 34492 | 10 | — | 0530-about.js |
| openLicenses | 34502 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34532 | 1 | — | 0540-pro.js |
| proPrompt | 34538 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34575 | 5 | — | 0540-pro.js |
| openTerms | 34583 | 1 | — | 0540-pro.js |
| cautionLine | 34589 | 4 | — | 0540-pro.js |
| joinSentences | 34594 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34599 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34611 | 1 | — | 0540-pro.js |
| PRO_LINE | 34613 | 24 | — | 0540-pro.js |
| PRO_INFO | 34638 | 32 | — | 0540-pro.js |
| proFeatures | 34674 | 7 | — | 0540-pro.js |
| proIco | 34704 | 6 | — | 0540-pro.js |
| freeFeatures | 34711 | 6 | — | 0540-pro.js |
| openPro | 34717 | 7 | — | 0540-pro.js |
| proStrip | 34728 | 18 | — | 0540-pro.js |
| fillPro | 34746 | 78 | — | 0540-pro.js |
| buyPro | 34824 | 4 | — | 0540-pro.js |
| restorePro | 34828 | 5 | — | 0540-pro.js |
| proChanged | 34834 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34850 | 30 | — | 0550-export.js |
| plainNumber | 34885 | 4 | — | 0550-export.js |
| clearHistImport | 34897 | 4 | histImport | 0550-export.js |
| importHistory | 34901 | 6 | histImport | 0550-export.js |
| csvContext | 34922 | 6 | — | 0550-export.js |
| readContext | 34928 | 13 | — | 0550-export.js |
| mapSnapshot | 34941 | 1 | — | 0550-export.js |
| fitFormOk | 34946 | 1 | — | 0550-export.js |
| histArith | 34952 | 28 | — | 0550-export.js |
| histValueOk | 34980 | 1 | — | 0550-export.js |
| histDec | 34988 | 1 | — | 0550-export.js |
| histKindCell | 34996 | 1 | — | 0550-export.js |
| histValueCell | 35003 | 1 | — | 0550-export.js |
| histSolFits | 35006 | 9 | — | 0550-export.js |
| histValueFits | 35018 | 21 | — | 0550-export.js |
| histToolFromFile | 35043 | 15 | — | 0550-export.js |
| histKeyExpr | 35059 | 1 | — | 0550-export.js |
| histFromComma | 35061 | 7 | — | 0550-export.js |
| histFromFile | 35072 | 6 | — | 0550-export.js |
| histExprFromFile | 35081 | 4 | — | 0550-export.js |
| histMinute | 35087 | 1 | — | 0550-export.js |
| histFileSame | 35100 | 23 | — | 0550-export.js |
| histAnswerKey | 35126 | 6 | — | 0550-export.js |
| histSameLine | 35135 | 2 | — | 0550-export.js |
| renumberRead | 35141 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35156 | 6 | — | 0550-export.js |
| parseHistoryFile | 35163 | 91 | — | 0550-export.js |
| histCsvKey | 35279 | 1 | — | 0550-export.js |
| readHistoryFile | 35288 | 85 | histPinned | 0550-export.js |
| historyFileText | 35377 | 1 | — | 0550-export.js |
| exportHistory | 35380 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35411 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35416 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35424 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35434 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35440 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35449 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35467 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35497 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35520 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35527 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35562 | 7 | — | 0570-back-pause.js |
| resetKeys | 35573 | 5 | — | 0570-back-pause.js |
| resetSheet | 35578 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35603 | 12 | — | 0570-back-pause.js |
| undoReady | 35617 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35621 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35623 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35626 | 7 | — | 0570-back-pause.js |
| resetAll | 35633 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35663 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35672 | 23 | — | 0570-back-pause.js |
| defsOf | 35695 | 1 | — | 0570-back-pause.js |
| namesGone | 35697 | 10 | — | 0570-back-pause.js |
| putBackLater | 35710 | 7 | — | 0570-back-pause.js |
| lostSheet | 35719 | 10 | — | 0570-back-pause.js |
| resetUndo | 35729 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35790 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35799 | 4 | — | 0570-back-pause.js |
| plainObj | 35803 | 1 | — | 0570-back-pause.js |
| keptInner | 35805 | 1 | — | 0570-back-pause.js |
| nameOk | 35807 | 1 | — | 0570-back-pause.js |
| textOk | 35808 | 1 | — | 0570-back-pause.js |
| defVarOk | 35809 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35810 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35813 | 2 | — | 0570-back-pause.js |
| backupValue | 35816 | 56 | — | 0570-back-pause.js |
| backupCheck | 35875 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35924 | 4 | — | 0570-back-pause.js |
| utf8Size | 35949 | 10 | — | 0570-back-pause.js |
| megabytes | 35959 | 1 | — | 0570-back-pause.js |
| groupedInt | 35960 | 1 | — | 0570-back-pause.js |
| backupOver | 35962 | 35 | — | 0570-back-pause.js |
| backupData | 35998 | 24 | — | 0570-back-pause.js |
| backupExport | 36022 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36059 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36073 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36091 | 13 | — | 0570-back-pause.js |
| backupArrived | 36105 | 7 | — | 0570-back-pause.js |
| backupSheet | 36113 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36143 | 1 | — | 0570-back-pause.js |
| defineEach | 36145 | 12 | — | 0570-back-pause.js |
| backupApply | 36157 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36208 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36209 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36242 | 3 | — | 0580-boot.js |
| activeSkin | 36245 | 1 | — | 0580-boot.js |
| skinFace | 36247 | 6 | — | 0580-boot.js |
| openSettingAt | 36254 | 8 | — | 0580-boot.js |
| openThemes | 36263 | 5 | — | 0580-boot.js |
| closeSkinTip | 36273 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36274 | 21 | skinTip | 0580-boot.js |
| tellBars | 36298 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36308 | 7 | — | 0580-boot.js |
| addKeyHint | 36316 | 4 | — | 0580-boot.js |
| syncKeyHints | 36320 | 6 | — | 0580-boot.js |
| fitKeyHints | 36328 | 13 | — | 0580-boot.js |
| applyTheme | 36342 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36373 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36397 | 20 | — | 0580-boot.js |
| chooseLanguage | 36420 | 5 | — | 0580-boot.js |
| langAutoLabel | 36426 | 5 | — | 0580-boot.js |
| langAutoNote | 36431 | 1 | — | 0580-boot.js |
| setLanguage | 36432 | 25 | — | 0580-boot.js |
| boot | 36481 | 28 | — | 0580-boot.js |
| startupMark | 36514 | 8 | — | 0580-boot.js |
| startEngine | 36522 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
