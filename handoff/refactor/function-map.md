# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,617、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22796 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30603 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29632 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24181 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22540 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5168 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27490 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25609 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34112 | 205 | settings | 0520-settings.js |
| openPlot | 13442 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16350 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24826 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21626 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32361 | 193 | tools | 0480-tools-1.js |
| openWhole | 8894 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18944 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31341 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20619 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19710 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16573 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21418 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29232 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11225 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25918 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32115 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17138 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16095 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15849 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14128 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21092 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11387 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27724 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10646 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26091 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8030 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26219 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29505 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12299 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36245 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5145 | 3 | 2 | commit, commitWork |
| stopping | 5145 | 3 | 2 | commit, commitWork |
| skinTip | 36310 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5145 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11758 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12299 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34932 | 1 | 2 | clearHistImport, importHistory |
| S | 728 | 79 | 1 | openSettings |
| NF | 799 | 45 | 1 | applyNumFmt |
| commaMode | 799 | 35 | 1 | applyNumFmt |
| engineReady | 3152 | 11 | 1 | startEngine |
| ansNos | 1492 | 8 | 1 | setAnsNos |
| PRO | 1042 | 6 | 1 | proChanged |
| keysFolded | 2142 | 6 | 1 | foldKeys |
| dualKeys | 2098 | 5 | 1 | applyDualKeys |
| histTouching | 1624 | 4 | 1 | histTouchEnd |
| rpnKeys | 2051 | 4 | 1 | buildKeypad |
| digitsSeen | 26934 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34445 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1609 | 2 | 1 | showPreview |
| progEl | 2270 | 2 | 1 | progBand |
| previewTimer | 3152 | 2 | 1 | exprChanged |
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
| fitKeyTabs | 3086 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3119 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3135 | 7 | — | 0090-elements-2.js |
| normalizeField | 3142 | 7 | — | 0090-elements-2.js |
| noteField | 3159 | 9 | — | 0090-elements-2.js |
| stepField | 3168 | 13 | — | 0090-elements-2.js |
| syncTyping | 3183 | 1 | — | 0090-elements-2.js |
| exprChanged | 3184 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3205 | 1 | — | 0090-elements-2.js |
| updateMathView | 3209 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3239 | 8 | — | 0090-elements-2.js |
| mathMarks | 3250 | 9 | — | 0090-elements-2.js |
| naturalSource | 3262 | 8 | — | 0090-elements-2.js |
| revealAt | 3270 | 10 | — | 0090-elements-2.js |
| revealIn | 3281 | 5 | — | 0090-elements-2.js |
| inputNotes | 3321 | 92 | — | 0090-elements-2.js |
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
| ansGone | 10981 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10992 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10993 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11010 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11026 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11041 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11055 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11056 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11058 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11105 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11123 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11131 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11152 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11153 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11164 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11177 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11211 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11225 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11379 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11388 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11406 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11415 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11436 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11442 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11463 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11469 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11479 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11494 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11526 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11531 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11570 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11599 | 17 | — | 0150-a-line-of-the.js |
| panel | 11618 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11663 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11730 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11738 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11759 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11764 | 14 | — | 0160-examples.js |
| runStarter | 11778 | 6 | nextOpts | 0160-examples.js |
| useExample | 11928 | 5 | — | 0160-examples.js |
| openExamples | 11933 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11967 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12002 | 7 | — | 0170-catalogs.js |
| catName | 12046 | 1 | — | 0170-catalogs.js |
| openCatalog | 12165 | 73 | — | 0170-catalogs.js |
| catalogRow | 12238 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12272 | 11 | — | 0170-catalogs.js |
| useItem | 12283 | 5 | — | 0170-catalogs.js |
| unitText | 12325 | 5 | — | 0170-catalogs.js |
| loadSugData | 12330 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12337 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12365 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12381 | 15 | — | 0170-catalogs.js |
| unitsIn | 12398 | 14 | — | 0170-catalogs.js |
| unitNote | 12412 | 1 | — | 0170-catalogs.js |
| conversionChips | 12414 | 13 | — | 0170-catalogs.js |
| nameChips | 12429 | 40 | — | 0170-catalogs.js |
| unitCategory | 12470 | 4 | — | 0170-catalogs.js |
| showSuggest | 12474 | 11 | — | 0170-catalogs.js |
| applySuggest | 12486 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12507 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12549 | 62 | — | 0170-catalogs.js |
| argContext | 12616 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12634 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12670 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12698 | 1 | — | 0180-plot.js |
| topParts | 12700 | 12 | — | 0180-plot.js |
| topEquals | 12713 | 9 | — | 0180-plot.js |
| lineItems | 12725 | 28 | — | 0180-plot.js |
| equal2dKey | 12757 | 1 | — | 0180-plot.js |
| equal2dFor | 12758 | 9 | — | 0180-plot.js |
| plotItems | 12767 | 7 | — | 0180-plot.js |
| itemDefines | 12777 | 1 | — | 0180-plot.js |
| boxKind | 12791 | 1 | — | 0180-plot.js |
| tRange | 12793 | 1 | — | 0180-plot.js |
| sampleCurve | 12795 | 27 | — | 0180-plot.js |
| marchCells | 12824 | 48 | — | 0180-plot.js |
| gridAxis | 12872 | 1 | — | 0180-plot.js |
| computeImplicit | 12874 | 50 | — | 0180-plot.js |
| implicitWindow | 12925 | 8 | — | 0180-plot.js |
| shownExpr | 12936 | 1 | — | 0180-plot.js |
| setItems | 12937 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12978 | 1 | — | 0190-sliders.js |
| sliderLetters | 12980 | 13 | — | 0190-sliders.js |
| withSliders | 12994 | 4 | — | 0190-sliders.js |
| sliderOf | 13001 | 9 | — | 0190-sliders.js |
| sliderSet | 13010 | 5 | — | 0190-sliders.js |
| sliderValues | 13015 | 5 | — | 0190-sliders.js |
| sliderShown | 13020 | 1 | — | 0190-sliders.js |
| sliderBox | 13023 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13149 | 22 | — | 0190-sliders.js |
| sliderGif | 13173 | 39 | — | 0190-sliders.js |
| frameWithBand | 13213 | 12 | — | 0190-sliders.js |
| closedCurve | 13227 | 6 | — | 0190-sliders.js |
| selfCrossings | 13239 | 35 | — | 0190-sliders.js |
| crossesItself | 13274 | 38 | — | 0190-sliders.js |
| overlapShare | 13315 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13351 | 1 | — | 0190-sliders.js |
| curveValue | 13352 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13368 | 23 | — | 0190-sliders.js |
| computeCurves | 13391 | 12 | — | 0190-sliders.js |
| curvesBox | 13404 | 8 | — | 0190-sliders.js |
| drawCurves | 13412 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13432 | 10 | — | 0190-sliders.js |
| openPlot | 13442 | 204 | — | 0190-sliders.js |
| openPlotWith | 13654 | 30 | — | 0190-sliders.js |
| askEngine | 13690 | 4 | — | 0190-sliders.js |
| numValue | 13698 | 5 | — | 0190-sliders.js |
| exactText | 13704 | 4 | — | 0190-sliders.js |
| applyPending | 13709 | 45 | — | 0190-sliders.js |
| compute | 13754 | 93 | — | 0190-sliders.js |
| autoView | 13847 | 50 | — | 0190-sliders.js |
| ctlRoom | 13898 | 4 | — | 0190-sliders.js |
| withoutRoom | 13903 | 5 | — | 0190-sliders.js |
| gifRoom | 13909 | 5 | — | 0190-sliders.js |
| niceStep | 13914 | 6 | — | 0190-sliders.js |
| engineNum | 13921 | 3 | — | 0190-sliders.js |
| fmt | 13925 | 7 | — | 0190-sliders.js |
| gridValues | 13934 | 8 | — | 0190-sliders.js |
| viewOk | 13943 | 4 | — | 0190-sliders.js |
| draw | 13947 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14058 | 27 | — | 0190-sliders.js |
| shortValue | 14087 | 10 | — | 0190-sliders.js |
| zoom | 14097 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14128 | 134 | — | 0190-sliders.js |
| showPoint | 14262 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14288 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14337 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14338 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14343 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14359 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14363 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14364 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14379 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14408 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14418 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14439 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14496 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14498 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14507 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14518 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14529 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14540 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14565 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14580 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14601 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14615 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14634 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14654 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14667 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14694 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14696 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14701 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14722 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14724 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14743 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14766 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14772 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14780 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14799 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14830 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14842 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14855 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14857 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14862 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14868 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14869 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14871 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14872 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14879 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14897 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14924 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14992 | 62 | — | 0230-area.js |
| syncAreaBox | 15055 | 8 | — | 0230-area.js |
| setAreaOpen | 15065 | 11 | — | 0230-area.js |
| revToggled | 15078 | 11 | — | 0230-area.js |
| revFailed | 15097 | 6 | — | 0230-area.js |
| revLit | 15103 | 1 | — | 0230-area.js |
| revTo3d | 15104 | 25 | — | 0230-area.js |
| revHint | 15131 | 13 | — | 0230-area.js |
| revReady | 15146 | 7 | — | 0230-area.js |
| buildShapes | 15157 | 27 | — | 0230-area.js |
| buildShapes2d | 15184 | 1 | — | 0230-area.js |
| drawShape2d | 15187 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15198 | 23 | — | 0230-area.js |
| areaG | 15221 | 1 | — | 0230-area.js |
| areaTyped | 15225 | 1 | — | 0230-area.js |
| areaPairChanged | 15226 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15298 | 16 | — | 0230-area.js |
| findCrossings | 15318 | 34 | — | 0230-area.js |
| crossingsOver | 15355 | 12 | — | 0230-area.js |
| niceNumber | 15369 | 14 | — | 0230-area.js |
| short | 15383 | 1 | — | 0230-area.js |
| numberPart | 15385 | 4 | — | 0230-area.js |
| splitRoots | 15390 | 8 | — | 0230-area.js |
| computeArea | 15401 | 11 | — | 0230-area.js |
| areaKey | 15413 | 4 | — | 0230-area.js |
| showAreaMode | 15417 | 7 | — | 0230-area.js |
| setAreaMode | 15424 | 11 | — | 0230-area.js |
| revealArea | 15436 | 9 | — | 0230-area.js |
| computeAreaOnly | 15446 | 75 | — | 0230-area.js |
| seriesY | 15523 | 11 | — | 0230-area.js |
| drawArea | 15534 | 88 | — | 0230-area.js |
| fmtK | 15623 | 5 | — | 0230-area.js |
| revState | 15629 | 4 | — | 0230-area.js |
| revUndoable | 15633 | 12 | — | 0230-area.js |
| revRestore | 15645 | 7 | — | 0230-area.js |
| revOpen | 15653 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15672 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15673 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15675 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15680 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15692 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15695 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15709 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15743 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15750 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15758 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15778 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15788 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15792 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15847 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15849 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15987 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16014 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16095 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16239 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16271 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16284 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16300 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16301 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16303 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16315 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16328 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16335 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16339 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16350 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16556 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16573 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16739 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16757 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16760 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16784 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16804 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16811 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16836 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16849 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16915 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17029 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17064 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17077 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17107 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17129 | 1 | — | 0260-volume.js |
| shapeTo3d | 17131 | 7 | — | 0260-volume.js |
| buildVolume3d | 17138 | 143 | — | 0260-volume.js |
| volumeAuto | 17283 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17295 | 6 | — | 0260-volume.js |
| drawSphere | 17303 | 25 | — | 0260-volume.js |
| clearVolume | 17329 | 8 | — | 0260-volume.js |
| setVolumeShade | 17339 | 15 | — | 0260-volume.js |
| solidNow | 17362 | 7 | — | 0260-volume.js |
| showSolidValues | 17369 | 17 | — | 0260-volume.js |
| solidRefresh | 17387 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17392 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17399 | 30 | — | 0260-volume.js |
| volumeSetup | 17430 | 10 | — | 0260-volume.js |
| realRegion | 17450 | 10 | — | 0260-volume.js |
| findRealRegion | 17460 | 58 | — | 0260-volume.js |
| signChanges | 17519 | 9 | — | 0260-volume.js |
| polar | 17528 | 1 | — | 0260-volume.js |
| regionExpr | 17531 | 6 | — | 0260-volume.js |
| regionNumeric | 17539 | 10 | — | 0260-volume.js |
| regionDigits | 17550 | 1 | — | 0260-volume.js |
| regionExact | 17556 | 1 | — | 0260-volume.js |
| regionIntegral | 17559 | 9 | — | 0260-volume.js |
| aboutValue | 17569 | 1 | — | 0260-volume.js |
| computeVolume | 17572 | 32 | — | 0260-volume.js |
| encOffer | 17607 | 9 | — | 0260-volume.js |
| computeSurface | 17618 | 64 | — | 0260-volume.js |
| encD | 17705 | 1 | — | 0260-volume.js |
| encGrid | 17707 | 5 | — | 0260-volume.js |
| encParts | 17713 | 22 | — | 0260-volume.js |
| encEdge | 17737 | 14 | — | 0260-volume.js |
| nearSimples | 17752 | 12 | — | 0260-volume.js |
| nearSimple | 17764 | 1 | — | 0260-volume.js |
| shiftSq | 17766 | 1 | — | 0260-volume.js |
| encValues | 17768 | 1 | — | 0260-volume.js |
| encRound | 17770 | 39 | — | 0260-volume.js |
| encRect | 17811 | 33 | — | 0260-volume.js |
| encSum | 17846 | 28 | — | 0260-volume.js |
| encNumeric | 17876 | 6 | — | 0260-volume.js |
| encText | 17883 | 12 | — | 0260-volume.js |
| encExpr | 17897 | 13 | — | 0260-volume.js |
| encIntegral | 17912 | 20 | — | 0260-volume.js |
| encRegion | 17935 | 34 | — | 0260-volume.js |
| computeEnclosed | 17970 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18060 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18061 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18074 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18086 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18107 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18109 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18208 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18280 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18297 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18297 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18299 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18306 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18321 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18329 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18335 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18369 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18379 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18391 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18475 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18481 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18490 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18563 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18565 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18574 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18599 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18630 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18696 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18716 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18729 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18740 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18741 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18747 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18797 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18798 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18804 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18828 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18837 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18868 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18875 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18878 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18885 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18903 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18907 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18931 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18938 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18943 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18944 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19128 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19141 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19191 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19199 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19215 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19249 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19267 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19268 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19275 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19281 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19293 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19298 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19313 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19332 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19353 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19403 | 10 | — | 0290-3d-plot-1.js |
| labText | 19414 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19417 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19418 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19429 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19444 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19449 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19468 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19483 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19512 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19514 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19516 | 1 | — | 0290-3d-plot-1.js |
| digits | 19518 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19528 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19532 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19539 | 29 | — | 0290-3d-plot-1.js |
| digText | 19569 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19578 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19580 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19582 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19586 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19598 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19678 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19687 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19703 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19710 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19879 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19906 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19935 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19956 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19968 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19981 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19994 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20054 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20057 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20086 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20164 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20195 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20237 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20283 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20290 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20296 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20305 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20310 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20316 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20317 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20318 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20322 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20323 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20324 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20332 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20384 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20408 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20465 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20495 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20526 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20550 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20557 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20612 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20619 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20830 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20849 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20892 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20895 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20896 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20898 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20902 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20908 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21023 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21072 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21092 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21227 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21240 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21297 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21418 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21583 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21626 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21826 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21847 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21849 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21860 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21879 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21910 | 1 | — | 0310-3d-plot-3.js |
| pp | 21912 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21915 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21922 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21932 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21939 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21977 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22017 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22025 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22032 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22062 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22064 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22071 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22088 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22102 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22177 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22292 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22362 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22391 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22444 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22469 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22528 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22540 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22792 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22796 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23579 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23592 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23613 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23644 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23864 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23867 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23877 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23879 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23882 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23883 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23889 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23900 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23901 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23914 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23947 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23961 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23981 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24004 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24028 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24049 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24064 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24084 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24109 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24119 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24142 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24155 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24181 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24711 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24717 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24719 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24738 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24796 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24800 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24806 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24814 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24826 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25029 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25032 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25035 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25036 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25037 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25063 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25070 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25082 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25091 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25111 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25134 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25140 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25144 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25163 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25201 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25245 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25279 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25281 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25282 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25288 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25290 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25302 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25315 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25327 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25338 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25357 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25370 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25392 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25399 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25411 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25416 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25461 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25489 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25504 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25541 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25609 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25822 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25847 | 14 | — | 0380-user-definitions.js |
| noteNames | 25862 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25878 | 26 | — | 0380-user-definitions.js |
| renameDef | 25908 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25917 | 1 | — | 0380-user-definitions.js |
| openDefs | 25918 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26065 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26073 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26092 | 9 | — | 0390-exchange-rates.js |
| openRates | 26101 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26135 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26145 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26146 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26155 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26166 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26176 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26220 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26241 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26253 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26266 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26279 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26280 | 28 | — | 0400-history-search-selection.js |
| selKey | 26313 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26314 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26338 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26363 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26371 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26399 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26407 | 12 | — | 0400-history-search-selection.js |
| selMore | 26419 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26492 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26497 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26509 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26510 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26526 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26535 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26560 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26585 | 12 | — | 0410-memory-keys.js |
| showMemory | 26597 | 6 | — | 0410-memory-keys.js |
| memOp | 26609 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26626 | 3 | — | 0410-memory-keys.js |
| memAdd | 26629 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26679 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26696 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26706 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26712 | 5 | — | 0420-what-is-new.js |
| closeNews | 26719 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26720 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26765 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26788 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26789 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26792 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26803 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26805 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26834 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26844 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26849 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26858 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26908 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26910 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26926 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26935 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26944 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26962 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26984 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27002 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27011 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27028 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27031 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27037 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27046 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27056 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27067 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27091 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27112 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27113 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27127 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27133 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27139 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27154 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27258 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27265 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27293 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27299 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27308 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27315 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27324 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27329 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27334 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27335 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27336 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27345 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27350 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27361 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27368 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27392 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27395 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27412 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27443 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27450 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27453 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27456 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27460 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27471 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27490 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27709 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27727 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27729 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27737 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27740 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27749 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27756 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27763 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27791 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27792 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27796 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27808 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27822 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27884 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27917 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28006 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28019 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28052 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28115 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28117 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28153 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28163 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28186 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28199 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28213 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28274 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28284 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28294 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28397 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28472 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28522 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28595 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28635 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28640 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28646 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28704 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28711 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28713 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28733 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28735 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28737 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28740 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28741 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28787 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28802 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28806 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28812 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28818 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28864 | 1 | — | 0450-conversion.js |
| fuelFrom | 28865 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28868 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28887 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28889 | 5 | — | 0460-statistics-1.js |
| statNum | 28895 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28910 | 5 | — | 0460-statistics-1.js |
| statVal | 28919 | 4 | — | 0460-statistics-1.js |
| statPlain | 28931 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28942 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28954 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28966 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28979 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28986 | 4 | — | 0460-statistics-1.js |
| statMedian | 28996 | 1 | — | 0460-statistics-1.js |
| statSum | 29000 | 5 | — | 0460-statistics-1.js |
| statOne | 29006 | 17 | — | 0460-statistics-1.js |
| allSame | 29026 | 1 | — | 0460-statistics-1.js |
| statLine | 29029 | 17 | — | 0460-statistics-1.js |
| statR2 | 29048 | 10 | — | 0460-statistics-1.js |
| statModels | 29059 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29178 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29188 | 14 | — | 0460-statistics-1.js |
| slipKey | 29230 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29232 | 155 | — | 0460-statistics-1.js |
| importDecode | 29402 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29419 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29440 | 7 | — | 0460-statistics-1.js |
| importParse | 29448 | 33 | — | 0460-statistics-1.js |
| importFailText | 29481 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29492 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29507 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29582 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29606 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29612 | 2 | — | 0460-statistics-1.js |
| noteWord | 29616 | 1 | — | 0460-statistics-1.js |
| noteUses | 29618 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29632 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30308 | 9 | — | 0460-statistics-1.js |
| DISTS | 30318 | 7 | — | 0460-statistics-1.js |
| distCheck | 30327 | 7 | — | 0460-statistics-1.js |
| distPdf | 30335 | 14 | — | 0460-statistics-1.js |
| distMoments | 30370 | 7 | — | 0470-statistics-2.js |
| distRange | 30377 | 8 | — | 0470-statistics-2.js |
| distExpr | 30391 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30408 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30451 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30479 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30495 | 8 | — | 0470-statistics-2.js |
| tickNum | 30503 | 1 | — | 0470-statistics-2.js |
| binStep | 30507 | 10 | — | 0470-statistics-2.js |
| statPoly | 30518 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30539 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30541 | 1 | — | 0470-statistics-2.js |
| statsNow | 30547 | 1 | — | 0470-statistics-2.js |
| statsWith | 30554 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30566 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30589 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30603 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31341 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31726 | 1 | — | 0480-tools-1.js |
| toolMatches | 31727 | 6 | — | 0480-tools-1.js |
| toolTexts | 31738 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31751 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31760 | 4 | — | 0480-tools-1.js |
| toolMoment | 31769 | 1 | — | 0480-tools-1.js |
| toolCopy | 31770 | 1 | — | 0480-tools-1.js |
| toolKeep | 31771 | 1 | — | 0480-tools-1.js |
| toolMemo | 31773 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31774 | 1 | — | 0480-tools-1.js |
| itApi | 31775 | 8 | — | 0480-tools-1.js |
| loadCAD | 31784 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31790 | 4 | — | 0480-tools-1.js |
| cadApi | 31794 | 12 | — | 0480-tools-1.js |
| openCAD | 31806 | 4 | — | 0480-tools-1.js |
| pickCad | 31812 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31837 | 8 | — | 0480-tools-1.js |
| cadArrived | 31845 | 26 | — | 0480-tools-1.js |
| loadAR | 31872 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31875 | 4 | — | 0480-tools-1.js |
| arApi | 31881 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31888 | 3 | — | 0480-tools-1.js |
| loadTech | 31894 | 4 | — | 0480-tools-1.js |
| jsonOf | 31898 | 1 | — | 0480-tools-1.js |
| techApi | 31899 | 23 | — | 0480-tools-1.js |
| openTech | 31922 | 3 | — | 0480-tools-1.js |
| addToolLine | 31927 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31941 | 1 | — | 0480-tools-1.js |
| itKindOf | 31946 | 15 | — | 0480-tools-1.js |
| itWork | 31961 | 4 | — | 0480-tools-1.js |
| itPreview | 31966 | 8 | — | 0480-tools-1.js |
| itCommit | 31975 | 8 | — | 0480-tools-1.js |
| updateItBand | 31986 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32002 | 3 | — | 0480-tools-1.js |
| useTool | 32005 | 11 | — | 0480-tools-1.js |
| toolRow | 32016 | 5 | — | 0480-tools-1.js |
| openTools | 32021 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32087 | 2 | — | 0480-tools-1.js |
| PV | 32090 | 23 | — | 0480-tools-1.js |
| PHYS | 32115 | 144 | — | 0480-tools-1.js |
| sigDigits | 32260 | 8 | — | 0480-tools-1.js |
| sigRound | 32270 | 13 | — | 0480-tools-1.js |
| unitShow | 32284 | 1 | — | 0480-tools-1.js |
| supNum | 32285 | 1 | — | 0480-tools-1.js |
| unitDim | 32288 | 8 | — | 0480-tools-1.js |
| physValue | 32298 | 14 | — | 0480-tools-1.js |
| physParse | 32313 | 6 | — | 0480-tools-1.js |
| physSolve | 32320 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32361 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32562 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32563 | 1 | — | 0480-tools-1.js |
| prRng | 32566 | 5 | — | 0480-tools-1.js |
| prGcd | 32571 | 1 | — | 0480-tools-1.js |
| prQ | 32572 | 1 | — | 0480-tools-1.js |
| prQtext | 32573 | 1 | — | 0480-tools-1.js |
| prPoly | 32576 | 9 | — | 0480-tools-1.js |
| prMake | 32586 | 75 | — | 0480-tools-1.js |
| prSteps | 32662 | 1 | — | 0480-tools-1.js |
| prAsk | 32663 | 6 | — | 0480-tools-1.js |
| prAnswer | 32670 | 8 | — | 0480-tools-1.js |
| prParts | 32679 | 7 | — | 0480-tools-1.js |
| prJudge | 32687 | 23 | — | 0480-tools-1.js |
| prHint | 32711 | 11 | — | 0480-tools-1.js |
| prRedo | 32722 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32723 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32724 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32728 | 2 | — | 0480-tools-1.js |
| prIsIT | 32730 | 1 | — | 0480-tools-1.js |
| prSub | 32731 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32732 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32733 | 76 | — | 0480-tools-1.js |
| prAskIT | 32809 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32835 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32847 | 18 | — | 0480-tools-1.js |
| prHintIT | 32866 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32894 | 32 | — | 0480-tools-1.js |
| itGoName | 33042 | 6 | — | 0490-tools-2.js |
| itGo | 33048 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33053 | 23 | — | 0490-tools-2.js |
| openITIndex | 33076 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33090 | 13 | — | 0490-tools-2.js |
| prPrint | 33103 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33113 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33223 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33307 | 1 | — | 0490-tools-2.js |
| cardOf | 33316 | 1 | — | 0490-tools-2.js |
| levelName | 33317 | 1 | — | 0490-tools-2.js |
| openLearn | 33318 | 30 | — | 0490-tools-2.js |
| cardGraph | 33349 | 34 | — | 0490-tools-2.js |
| cardExample | 33387 | 18 | — | 0490-tools-2.js |
| cardSection | 33405 | 1 | — | 0490-tools-2.js |
| symLearned | 33422 | 1 | — | 0490-tools-2.js |
| symDictInto | 33423 | 26 | — | 0490-tools-2.js |
| symExample | 33453 | 7 | — | 0490-tools-2.js |
| symSlider | 33461 | 25 | — | 0490-tools-2.js |
| openSymCard | 33487 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33514 | 33 | — | 0490-tools-2.js |
| openCard | 33548 | 34 | — | 0490-tools-2.js |
| autoArgs | 33583 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33593 | 27 | — | 0490-tools-2.js |
| keyWhere | 33624 | 8 | — | 0490-tools-2.js |
| howShown | 33632 | 1 | — | 0490-tools-2.js |
| howGo | 33633 | 1 | — | 0490-tools-2.js |
| howRow | 33634 | 9 | — | 0490-tools-2.js |
| cardForLine | 33644 | 24 | — | 0490-tools-2.js |
| cardKeys | 33669 | 1 | — | 0490-tools-2.js |
| cardHow | 33674 | 7 | — | 0490-tools-2.js |
| lsE | 33682 | 1 | — | 0490-tools-2.js |
| lsS | 33683 | 1 | — | 0490-tools-2.js |
| lessonFill | 33694 | 10 | — | 0490-tools-2.js |
| prHow | 33705 | 1 | — | 0490-tools-2.js |
| unitSheet | 33708 | 10 | — | 0490-tools-2.js |
| newestLine | 33721 | 1 | — | 0490-tools-2.js |
| openToolId | 33722 | 1 | — | 0490-tools-2.js |
| open3dTry | 33723 | 7 | — | 0490-tools-2.js |
| needLine | 33730 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33731 | 36 | — | 0490-tools-2.js |
| openAppCard | 33767 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33786 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33791 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33799 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33811 | 8 | — | 0500-lists.js |
| openLists | 33819 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33829 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33895 | 2 | — | 0510-result-actions.js |
| copyActs | 33897 | 1 | — | 0510-result-actions.js |
| valueSheet | 33898 | 6 | — | 0510-result-actions.js |
| resultSheet | 33912 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33925 | 7 | — | 0510-result-actions.js |
| keepResult | 33939 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34112 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34317 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34354 | 10 | — | 0520-settings.js |
| fitBar | 34370 | 8 | — | 0520-settings.js |
| fitEntry | 34388 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34404 | 10 | — | 0520-settings.js |
| precisionSheet | 34415 | 14 | — | 0520-settings.js |
| cycle | 34429 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34455 | 5 | — | 0530-about.js |
| shareApp | 34461 | 6 | — | 0530-about.js |
| sendFeedback | 34469 | 9 | — | 0530-about.js |
| openAbout | 34478 | 51 | — | 0530-about.js |
| loadLicenses | 34530 | 10 | — | 0530-about.js |
| openLicenses | 34540 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34570 | 1 | — | 0540-pro.js |
| proPrompt | 34576 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34613 | 5 | — | 0540-pro.js |
| openTerms | 34621 | 1 | — | 0540-pro.js |
| cautionLine | 34627 | 4 | — | 0540-pro.js |
| joinSentences | 34632 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34637 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34649 | 1 | — | 0540-pro.js |
| PRO_LINE | 34651 | 24 | — | 0540-pro.js |
| PRO_INFO | 34676 | 32 | — | 0540-pro.js |
| proFeatures | 34712 | 7 | — | 0540-pro.js |
| proIco | 34742 | 6 | — | 0540-pro.js |
| freeFeatures | 34749 | 6 | — | 0540-pro.js |
| openPro | 34755 | 7 | — | 0540-pro.js |
| proStrip | 34766 | 18 | — | 0540-pro.js |
| fillPro | 34784 | 78 | — | 0540-pro.js |
| buyPro | 34862 | 4 | — | 0540-pro.js |
| restorePro | 34866 | 5 | — | 0540-pro.js |
| proChanged | 34872 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34888 | 30 | — | 0550-export.js |
| plainNumber | 34923 | 4 | — | 0550-export.js |
| clearHistImport | 34935 | 4 | histImport | 0550-export.js |
| importHistory | 34939 | 6 | histImport | 0550-export.js |
| csvContext | 34960 | 6 | — | 0550-export.js |
| readContext | 34966 | 13 | — | 0550-export.js |
| mapSnapshot | 34979 | 1 | — | 0550-export.js |
| fitFormOk | 34984 | 1 | — | 0550-export.js |
| histArith | 34990 | 28 | — | 0550-export.js |
| histValueOk | 35018 | 1 | — | 0550-export.js |
| histDec | 35026 | 1 | — | 0550-export.js |
| histKindCell | 35034 | 1 | — | 0550-export.js |
| histValueCell | 35041 | 1 | — | 0550-export.js |
| histSolFits | 35044 | 9 | — | 0550-export.js |
| histValueFits | 35056 | 21 | — | 0550-export.js |
| histToolFromFile | 35081 | 15 | — | 0550-export.js |
| histKeyExpr | 35097 | 1 | — | 0550-export.js |
| histFromComma | 35099 | 7 | — | 0550-export.js |
| histFromFile | 35110 | 6 | — | 0550-export.js |
| histExprFromFile | 35119 | 4 | — | 0550-export.js |
| histMinute | 35125 | 1 | — | 0550-export.js |
| histFileSame | 35138 | 23 | — | 0550-export.js |
| histAnswerKey | 35164 | 6 | — | 0550-export.js |
| histSameLine | 35173 | 2 | — | 0550-export.js |
| renumberRead | 35179 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35194 | 6 | — | 0550-export.js |
| parseHistoryFile | 35201 | 91 | — | 0550-export.js |
| histCsvKey | 35317 | 1 | — | 0550-export.js |
| readHistoryFile | 35326 | 85 | histPinned | 0550-export.js |
| historyFileText | 35415 | 1 | — | 0550-export.js |
| exportHistory | 35418 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35449 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35454 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35462 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35472 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35478 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35487 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35505 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35535 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35558 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35565 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35600 | 7 | — | 0570-back-pause.js |
| resetKeys | 35611 | 5 | — | 0570-back-pause.js |
| resetSheet | 35616 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35641 | 12 | — | 0570-back-pause.js |
| undoReady | 35655 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35659 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35661 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35664 | 7 | — | 0570-back-pause.js |
| resetAll | 35671 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35701 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35710 | 23 | — | 0570-back-pause.js |
| defsOf | 35733 | 1 | — | 0570-back-pause.js |
| namesGone | 35735 | 10 | — | 0570-back-pause.js |
| putBackLater | 35748 | 7 | — | 0570-back-pause.js |
| lostSheet | 35757 | 10 | — | 0570-back-pause.js |
| resetUndo | 35767 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35828 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35837 | 4 | — | 0570-back-pause.js |
| plainObj | 35841 | 1 | — | 0570-back-pause.js |
| keptInner | 35843 | 1 | — | 0570-back-pause.js |
| nameOk | 35845 | 1 | — | 0570-back-pause.js |
| textOk | 35846 | 1 | — | 0570-back-pause.js |
| defVarOk | 35847 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35848 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35851 | 2 | — | 0570-back-pause.js |
| backupValue | 35854 | 56 | — | 0570-back-pause.js |
| backupCheck | 35913 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35962 | 4 | — | 0570-back-pause.js |
| utf8Size | 35987 | 10 | — | 0570-back-pause.js |
| megabytes | 35997 | 1 | — | 0570-back-pause.js |
| groupedInt | 35998 | 1 | — | 0570-back-pause.js |
| backupOver | 36000 | 35 | — | 0570-back-pause.js |
| backupData | 36036 | 24 | — | 0570-back-pause.js |
| backupExport | 36060 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36097 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36111 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36129 | 13 | — | 0570-back-pause.js |
| backupArrived | 36143 | 7 | — | 0570-back-pause.js |
| backupSheet | 36151 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36181 | 1 | — | 0570-back-pause.js |
| defineEach | 36183 | 12 | — | 0570-back-pause.js |
| backupApply | 36195 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36246 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36247 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36280 | 3 | — | 0580-boot.js |
| activeSkin | 36283 | 1 | — | 0580-boot.js |
| skinFace | 36285 | 6 | — | 0580-boot.js |
| openSettingAt | 36292 | 8 | — | 0580-boot.js |
| openThemes | 36301 | 5 | — | 0580-boot.js |
| closeSkinTip | 36311 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36312 | 21 | skinTip | 0580-boot.js |
| tellBars | 36336 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36346 | 7 | — | 0580-boot.js |
| addKeyHint | 36354 | 4 | — | 0580-boot.js |
| syncKeyHints | 36358 | 6 | — | 0580-boot.js |
| fitKeyHints | 36366 | 13 | — | 0580-boot.js |
| applyTheme | 36380 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36411 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36435 | 20 | — | 0580-boot.js |
| chooseLanguage | 36458 | 5 | — | 0580-boot.js |
| langAutoLabel | 36464 | 5 | — | 0580-boot.js |
| langAutoNote | 36469 | 1 | — | 0580-boot.js |
| setLanguage | 36470 | 25 | — | 0580-boot.js |
| boot | 36519 | 28 | — | 0580-boot.js |
| startupMark | 36552 | 8 | — | 0580-boot.js |
| startEngine | 36560 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
