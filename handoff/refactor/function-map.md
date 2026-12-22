# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,620、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22798 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30606 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29635 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24184 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22542 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5168 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27493 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25612 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34115 | 205 | settings | 0520-settings.js |
| openPlot | 13444 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16352 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24829 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21628 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32364 | 193 | tools | 0480-tools-1.js |
| openWhole | 8894 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18946 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31344 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20621 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19712 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16575 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21420 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29235 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11225 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25921 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32118 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17140 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16097 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15851 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14130 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21094 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11387 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27727 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10646 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26094 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8030 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26222 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29508 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12301 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36248 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5145 | 3 | 2 | commit, commitWork |
| stopping | 5145 | 3 | 2 | commit, commitWork |
| skinTip | 36313 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5145 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11760 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12301 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34935 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26937 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34448 | 3 | 1 | startEngine |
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
| pinAnswer | 11663 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11732 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11740 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11761 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11766 | 14 | — | 0160-examples.js |
| runStarter | 11780 | 6 | nextOpts | 0160-examples.js |
| useExample | 11930 | 5 | — | 0160-examples.js |
| openExamples | 11935 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11969 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12004 | 7 | — | 0170-catalogs.js |
| catName | 12048 | 1 | — | 0170-catalogs.js |
| openCatalog | 12167 | 73 | — | 0170-catalogs.js |
| catalogRow | 12240 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12274 | 11 | — | 0170-catalogs.js |
| useItem | 12285 | 5 | — | 0170-catalogs.js |
| unitText | 12327 | 5 | — | 0170-catalogs.js |
| loadSugData | 12332 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12339 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12367 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12383 | 15 | — | 0170-catalogs.js |
| unitsIn | 12400 | 14 | — | 0170-catalogs.js |
| unitNote | 12414 | 1 | — | 0170-catalogs.js |
| conversionChips | 12416 | 13 | — | 0170-catalogs.js |
| nameChips | 12431 | 40 | — | 0170-catalogs.js |
| unitCategory | 12472 | 4 | — | 0170-catalogs.js |
| showSuggest | 12476 | 11 | — | 0170-catalogs.js |
| applySuggest | 12488 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12509 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12551 | 62 | — | 0170-catalogs.js |
| argContext | 12618 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12636 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12672 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12700 | 1 | — | 0180-plot.js |
| topParts | 12702 | 12 | — | 0180-plot.js |
| topEquals | 12715 | 9 | — | 0180-plot.js |
| lineItems | 12727 | 28 | — | 0180-plot.js |
| equal2dKey | 12759 | 1 | — | 0180-plot.js |
| equal2dFor | 12760 | 9 | — | 0180-plot.js |
| plotItems | 12769 | 7 | — | 0180-plot.js |
| itemDefines | 12779 | 1 | — | 0180-plot.js |
| boxKind | 12793 | 1 | — | 0180-plot.js |
| tRange | 12795 | 1 | — | 0180-plot.js |
| sampleCurve | 12797 | 27 | — | 0180-plot.js |
| marchCells | 12826 | 48 | — | 0180-plot.js |
| gridAxis | 12874 | 1 | — | 0180-plot.js |
| computeImplicit | 12876 | 50 | — | 0180-plot.js |
| implicitWindow | 12927 | 8 | — | 0180-plot.js |
| shownExpr | 12938 | 1 | — | 0180-plot.js |
| setItems | 12939 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12980 | 1 | — | 0190-sliders.js |
| sliderLetters | 12982 | 13 | — | 0190-sliders.js |
| withSliders | 12996 | 4 | — | 0190-sliders.js |
| sliderOf | 13003 | 9 | — | 0190-sliders.js |
| sliderSet | 13012 | 5 | — | 0190-sliders.js |
| sliderValues | 13017 | 5 | — | 0190-sliders.js |
| sliderShown | 13022 | 1 | — | 0190-sliders.js |
| sliderBox | 13025 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13151 | 22 | — | 0190-sliders.js |
| sliderGif | 13175 | 39 | — | 0190-sliders.js |
| frameWithBand | 13215 | 12 | — | 0190-sliders.js |
| closedCurve | 13229 | 6 | — | 0190-sliders.js |
| selfCrossings | 13241 | 35 | — | 0190-sliders.js |
| crossesItself | 13276 | 38 | — | 0190-sliders.js |
| overlapShare | 13317 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13353 | 1 | — | 0190-sliders.js |
| curveValue | 13354 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13370 | 23 | — | 0190-sliders.js |
| computeCurves | 13393 | 12 | — | 0190-sliders.js |
| curvesBox | 13406 | 8 | — | 0190-sliders.js |
| drawCurves | 13414 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13434 | 10 | — | 0190-sliders.js |
| openPlot | 13444 | 204 | — | 0190-sliders.js |
| openPlotWith | 13656 | 30 | — | 0190-sliders.js |
| askEngine | 13692 | 4 | — | 0190-sliders.js |
| numValue | 13700 | 5 | — | 0190-sliders.js |
| exactText | 13706 | 4 | — | 0190-sliders.js |
| applyPending | 13711 | 45 | — | 0190-sliders.js |
| compute | 13756 | 93 | — | 0190-sliders.js |
| autoView | 13849 | 50 | — | 0190-sliders.js |
| ctlRoom | 13900 | 4 | — | 0190-sliders.js |
| withoutRoom | 13905 | 5 | — | 0190-sliders.js |
| gifRoom | 13911 | 5 | — | 0190-sliders.js |
| niceStep | 13916 | 6 | — | 0190-sliders.js |
| engineNum | 13923 | 3 | — | 0190-sliders.js |
| fmt | 13927 | 7 | — | 0190-sliders.js |
| gridValues | 13936 | 8 | — | 0190-sliders.js |
| viewOk | 13945 | 4 | — | 0190-sliders.js |
| draw | 13949 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14060 | 27 | — | 0190-sliders.js |
| shortValue | 14089 | 10 | — | 0190-sliders.js |
| zoom | 14099 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14130 | 134 | — | 0190-sliders.js |
| showPoint | 14264 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14290 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14339 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14340 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14345 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14361 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14365 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14366 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14381 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14410 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14420 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14441 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14493 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14500 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14509 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14520 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14531 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14542 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14567 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14582 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14603 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14617 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14636 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14656 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14669 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14698 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14703 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14716 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14724 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14726 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14745 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14768 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14774 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14782 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14801 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14832 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14844 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14857 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14859 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14864 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14870 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14871 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14873 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14874 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14881 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14899 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14926 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14994 | 62 | — | 0230-area.js |
| syncAreaBox | 15057 | 8 | — | 0230-area.js |
| setAreaOpen | 15067 | 11 | — | 0230-area.js |
| revToggled | 15080 | 11 | — | 0230-area.js |
| revFailed | 15099 | 6 | — | 0230-area.js |
| revLit | 15105 | 1 | — | 0230-area.js |
| revTo3d | 15106 | 25 | — | 0230-area.js |
| revHint | 15133 | 13 | — | 0230-area.js |
| revReady | 15148 | 7 | — | 0230-area.js |
| buildShapes | 15159 | 27 | — | 0230-area.js |
| buildShapes2d | 15186 | 1 | — | 0230-area.js |
| drawShape2d | 15189 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15200 | 23 | — | 0230-area.js |
| areaG | 15223 | 1 | — | 0230-area.js |
| areaTyped | 15227 | 1 | — | 0230-area.js |
| areaPairChanged | 15228 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15300 | 16 | — | 0230-area.js |
| findCrossings | 15320 | 34 | — | 0230-area.js |
| crossingsOver | 15357 | 12 | — | 0230-area.js |
| niceNumber | 15371 | 14 | — | 0230-area.js |
| short | 15385 | 1 | — | 0230-area.js |
| numberPart | 15387 | 4 | — | 0230-area.js |
| splitRoots | 15392 | 8 | — | 0230-area.js |
| computeArea | 15403 | 11 | — | 0230-area.js |
| areaKey | 15415 | 4 | — | 0230-area.js |
| showAreaMode | 15419 | 7 | — | 0230-area.js |
| setAreaMode | 15426 | 11 | — | 0230-area.js |
| revealArea | 15438 | 9 | — | 0230-area.js |
| computeAreaOnly | 15448 | 75 | — | 0230-area.js |
| seriesY | 15525 | 11 | — | 0230-area.js |
| drawArea | 15536 | 88 | — | 0230-area.js |
| fmtK | 15625 | 5 | — | 0230-area.js |
| revState | 15631 | 4 | — | 0230-area.js |
| revUndoable | 15635 | 12 | — | 0230-area.js |
| revRestore | 15647 | 7 | — | 0230-area.js |
| revOpen | 15655 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15674 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15675 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15677 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15682 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15694 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15697 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15711 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15745 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15752 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15760 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15780 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15790 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15794 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15849 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15851 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15989 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16016 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16097 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16241 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16273 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16286 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16302 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16303 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16305 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16317 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16330 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16337 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16341 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16352 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16558 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16575 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16741 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16759 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16762 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16786 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16806 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16813 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16838 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16851 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16917 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17031 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17066 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17079 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17109 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17131 | 1 | — | 0260-volume.js |
| shapeTo3d | 17133 | 7 | — | 0260-volume.js |
| buildVolume3d | 17140 | 143 | — | 0260-volume.js |
| volumeAuto | 17285 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17297 | 6 | — | 0260-volume.js |
| drawSphere | 17305 | 25 | — | 0260-volume.js |
| clearVolume | 17331 | 8 | — | 0260-volume.js |
| setVolumeShade | 17341 | 15 | — | 0260-volume.js |
| solidNow | 17364 | 7 | — | 0260-volume.js |
| showSolidValues | 17371 | 17 | — | 0260-volume.js |
| solidRefresh | 17389 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17394 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17401 | 30 | — | 0260-volume.js |
| volumeSetup | 17432 | 10 | — | 0260-volume.js |
| realRegion | 17452 | 10 | — | 0260-volume.js |
| findRealRegion | 17462 | 58 | — | 0260-volume.js |
| signChanges | 17521 | 9 | — | 0260-volume.js |
| polar | 17530 | 1 | — | 0260-volume.js |
| regionExpr | 17533 | 6 | — | 0260-volume.js |
| regionNumeric | 17541 | 10 | — | 0260-volume.js |
| regionDigits | 17552 | 1 | — | 0260-volume.js |
| regionExact | 17558 | 1 | — | 0260-volume.js |
| regionIntegral | 17561 | 9 | — | 0260-volume.js |
| aboutValue | 17571 | 1 | — | 0260-volume.js |
| computeVolume | 17574 | 32 | — | 0260-volume.js |
| encOffer | 17609 | 9 | — | 0260-volume.js |
| computeSurface | 17620 | 64 | — | 0260-volume.js |
| encD | 17707 | 1 | — | 0260-volume.js |
| encGrid | 17709 | 5 | — | 0260-volume.js |
| encParts | 17715 | 22 | — | 0260-volume.js |
| encEdge | 17739 | 14 | — | 0260-volume.js |
| nearSimples | 17754 | 12 | — | 0260-volume.js |
| nearSimple | 17766 | 1 | — | 0260-volume.js |
| shiftSq | 17768 | 1 | — | 0260-volume.js |
| encValues | 17770 | 1 | — | 0260-volume.js |
| encRound | 17772 | 39 | — | 0260-volume.js |
| encRect | 17813 | 33 | — | 0260-volume.js |
| encSum | 17848 | 28 | — | 0260-volume.js |
| encNumeric | 17878 | 6 | — | 0260-volume.js |
| encText | 17885 | 12 | — | 0260-volume.js |
| encExpr | 17899 | 13 | — | 0260-volume.js |
| encIntegral | 17914 | 20 | — | 0260-volume.js |
| encRegion | 17937 | 34 | — | 0260-volume.js |
| computeEnclosed | 17972 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18062 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18063 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18076 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18088 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18109 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18111 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18210 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18282 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18299 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18299 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18301 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18308 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18323 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18331 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18337 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18371 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18381 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18393 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18477 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18483 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18492 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18565 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18567 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18576 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18601 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18632 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18698 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18718 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18731 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18742 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18743 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18749 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18799 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18800 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18806 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18830 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18839 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18870 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18877 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18880 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18887 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18905 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18909 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18933 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18940 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18945 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18946 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19130 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19143 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19193 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19201 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19217 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19251 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19269 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19270 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19277 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19283 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19295 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19300 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19315 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19334 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19355 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19405 | 10 | — | 0290-3d-plot-1.js |
| labText | 19416 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19419 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19420 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19431 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19446 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19451 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19470 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19485 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19514 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19516 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19518 | 1 | — | 0290-3d-plot-1.js |
| digits | 19520 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19530 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19534 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19541 | 29 | — | 0290-3d-plot-1.js |
| digText | 19571 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19580 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19582 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19584 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19588 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19600 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19680 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19689 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19705 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19712 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19881 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19908 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19937 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19958 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19970 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19983 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19996 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20056 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20059 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20088 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20166 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20197 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20239 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20285 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20292 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20298 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20307 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20312 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20318 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20319 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20320 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20324 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20325 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20326 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20334 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20386 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20410 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20467 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20497 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20528 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20552 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20559 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20614 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20621 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20832 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20851 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20894 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20897 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20898 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20900 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20904 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20910 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21025 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21074 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21094 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21229 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21242 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21299 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21420 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21585 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21628 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21828 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21849 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21851 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21862 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21881 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21912 | 1 | — | 0310-3d-plot-3.js |
| pp | 21914 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21917 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21924 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21934 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21941 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21979 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22019 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22027 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22034 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22064 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22066 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22073 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22090 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22104 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22179 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22294 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22364 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22393 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22446 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22471 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22530 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22542 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22794 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22798 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23581 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23594 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23615 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23646 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23866 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23867 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23869 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23878 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23879 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23881 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23884 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23885 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23891 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23902 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23903 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23916 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23949 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23963 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23983 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24006 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24030 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24051 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24066 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24086 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24112 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24122 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24145 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24158 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24184 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24714 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24720 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24722 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24741 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24799 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24803 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24809 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24817 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24829 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25032 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25035 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25038 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25039 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25040 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25066 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25073 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25085 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25094 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25114 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25137 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25143 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25147 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25166 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25204 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25248 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25282 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25284 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25285 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25291 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25293 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25305 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25318 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25330 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25341 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25360 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25373 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25395 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25402 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25414 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25419 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25464 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25492 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25507 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25544 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25612 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25825 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25850 | 14 | — | 0380-user-definitions.js |
| noteNames | 25865 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25881 | 26 | — | 0380-user-definitions.js |
| renameDef | 25911 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25920 | 1 | — | 0380-user-definitions.js |
| openDefs | 25921 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26068 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26076 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26095 | 9 | — | 0390-exchange-rates.js |
| openRates | 26104 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26138 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26148 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26149 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26158 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26169 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26179 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26223 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26244 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26256 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26269 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26282 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26283 | 28 | — | 0400-history-search-selection.js |
| selKey | 26316 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26317 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26341 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26366 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26374 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26402 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26410 | 12 | — | 0400-history-search-selection.js |
| selMore | 26422 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26495 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26500 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26512 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26513 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26529 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26538 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26563 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26588 | 12 | — | 0410-memory-keys.js |
| showMemory | 26600 | 6 | — | 0410-memory-keys.js |
| memOp | 26612 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26629 | 3 | — | 0410-memory-keys.js |
| memAdd | 26632 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26682 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26699 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26709 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26715 | 5 | — | 0420-what-is-new.js |
| closeNews | 26722 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26723 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26768 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26791 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26792 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26795 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26806 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26808 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26837 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26847 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26852 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26861 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26911 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26913 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26929 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26938 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26947 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26965 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26987 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27005 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27014 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27031 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27034 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27040 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27049 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27059 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27070 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27094 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27115 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27116 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27130 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27136 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27142 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27157 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27261 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27268 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27296 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27302 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27311 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27318 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27327 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27332 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27337 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27338 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27339 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27348 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27353 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27364 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27371 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27395 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27398 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27415 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27446 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27453 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27456 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27459 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27463 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27474 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27493 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27712 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27730 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27732 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27740 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27743 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27752 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27759 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27766 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27794 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27795 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27799 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27811 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27825 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27887 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27920 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28009 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28022 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28055 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28118 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28120 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28156 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28163 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28189 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28202 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28216 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28277 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28287 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28297 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28400 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28475 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28525 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28598 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28638 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28643 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28649 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28707 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28714 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28716 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28737 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28738 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28740 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28743 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28744 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28790 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28805 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28809 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28815 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28821 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28867 | 1 | — | 0450-conversion.js |
| fuelFrom | 28868 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28871 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28890 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28892 | 5 | — | 0460-statistics-1.js |
| statNum | 28898 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28913 | 5 | — | 0460-statistics-1.js |
| statVal | 28922 | 4 | — | 0460-statistics-1.js |
| statPlain | 28934 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28945 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28957 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28969 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28982 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28989 | 4 | — | 0460-statistics-1.js |
| statMedian | 28999 | 1 | — | 0460-statistics-1.js |
| statSum | 29003 | 5 | — | 0460-statistics-1.js |
| statOne | 29009 | 17 | — | 0460-statistics-1.js |
| allSame | 29029 | 1 | — | 0460-statistics-1.js |
| statLine | 29032 | 17 | — | 0460-statistics-1.js |
| statR2 | 29051 | 10 | — | 0460-statistics-1.js |
| statModels | 29062 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29181 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29191 | 14 | — | 0460-statistics-1.js |
| slipKey | 29233 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29235 | 155 | — | 0460-statistics-1.js |
| importDecode | 29405 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29422 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29443 | 7 | — | 0460-statistics-1.js |
| importParse | 29451 | 33 | — | 0460-statistics-1.js |
| importFailText | 29484 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29495 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29510 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29585 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29609 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29615 | 2 | — | 0460-statistics-1.js |
| noteWord | 29619 | 1 | — | 0460-statistics-1.js |
| noteUses | 29621 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29635 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30311 | 9 | — | 0460-statistics-1.js |
| DISTS | 30321 | 7 | — | 0460-statistics-1.js |
| distCheck | 30330 | 7 | — | 0460-statistics-1.js |
| distPdf | 30338 | 14 | — | 0460-statistics-1.js |
| distMoments | 30373 | 7 | — | 0470-statistics-2.js |
| distRange | 30380 | 8 | — | 0470-statistics-2.js |
| distExpr | 30394 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30411 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30454 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30482 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30498 | 8 | — | 0470-statistics-2.js |
| tickNum | 30506 | 1 | — | 0470-statistics-2.js |
| binStep | 30510 | 10 | — | 0470-statistics-2.js |
| statPoly | 30521 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30542 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30544 | 1 | — | 0470-statistics-2.js |
| statsNow | 30550 | 1 | — | 0470-statistics-2.js |
| statsWith | 30557 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30569 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30592 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30606 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31344 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31729 | 1 | — | 0480-tools-1.js |
| toolMatches | 31730 | 6 | — | 0480-tools-1.js |
| toolTexts | 31741 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31754 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31763 | 4 | — | 0480-tools-1.js |
| toolMoment | 31772 | 1 | — | 0480-tools-1.js |
| toolCopy | 31773 | 1 | — | 0480-tools-1.js |
| toolKeep | 31774 | 1 | — | 0480-tools-1.js |
| toolMemo | 31776 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31777 | 1 | — | 0480-tools-1.js |
| itApi | 31778 | 8 | — | 0480-tools-1.js |
| loadCAD | 31787 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31793 | 4 | — | 0480-tools-1.js |
| cadApi | 31797 | 12 | — | 0480-tools-1.js |
| openCAD | 31809 | 4 | — | 0480-tools-1.js |
| pickCad | 31815 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31840 | 8 | — | 0480-tools-1.js |
| cadArrived | 31848 | 26 | — | 0480-tools-1.js |
| loadAR | 31875 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31878 | 4 | — | 0480-tools-1.js |
| arApi | 31884 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31891 | 3 | — | 0480-tools-1.js |
| loadTech | 31897 | 4 | — | 0480-tools-1.js |
| jsonOf | 31901 | 1 | — | 0480-tools-1.js |
| techApi | 31902 | 23 | — | 0480-tools-1.js |
| openTech | 31925 | 3 | — | 0480-tools-1.js |
| addToolLine | 31930 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31944 | 1 | — | 0480-tools-1.js |
| itKindOf | 31949 | 15 | — | 0480-tools-1.js |
| itWork | 31964 | 4 | — | 0480-tools-1.js |
| itPreview | 31969 | 8 | — | 0480-tools-1.js |
| itCommit | 31978 | 8 | — | 0480-tools-1.js |
| updateItBand | 31989 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32005 | 3 | — | 0480-tools-1.js |
| useTool | 32008 | 11 | — | 0480-tools-1.js |
| toolRow | 32019 | 5 | — | 0480-tools-1.js |
| openTools | 32024 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32090 | 2 | — | 0480-tools-1.js |
| PV | 32093 | 23 | — | 0480-tools-1.js |
| PHYS | 32118 | 144 | — | 0480-tools-1.js |
| sigDigits | 32263 | 8 | — | 0480-tools-1.js |
| sigRound | 32273 | 13 | — | 0480-tools-1.js |
| unitShow | 32287 | 1 | — | 0480-tools-1.js |
| supNum | 32288 | 1 | — | 0480-tools-1.js |
| unitDim | 32291 | 8 | — | 0480-tools-1.js |
| physValue | 32301 | 14 | — | 0480-tools-1.js |
| physParse | 32316 | 6 | — | 0480-tools-1.js |
| physSolve | 32323 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32364 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32565 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32566 | 1 | — | 0480-tools-1.js |
| prRng | 32569 | 5 | — | 0480-tools-1.js |
| prGcd | 32574 | 1 | — | 0480-tools-1.js |
| prQ | 32575 | 1 | — | 0480-tools-1.js |
| prQtext | 32576 | 1 | — | 0480-tools-1.js |
| prPoly | 32579 | 9 | — | 0480-tools-1.js |
| prMake | 32589 | 75 | — | 0480-tools-1.js |
| prSteps | 32665 | 1 | — | 0480-tools-1.js |
| prAsk | 32666 | 6 | — | 0480-tools-1.js |
| prAnswer | 32673 | 8 | — | 0480-tools-1.js |
| prParts | 32682 | 7 | — | 0480-tools-1.js |
| prJudge | 32690 | 23 | — | 0480-tools-1.js |
| prHint | 32714 | 11 | — | 0480-tools-1.js |
| prRedo | 32725 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32726 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32727 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32731 | 2 | — | 0480-tools-1.js |
| prIsIT | 32733 | 1 | — | 0480-tools-1.js |
| prSub | 32734 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32735 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32736 | 76 | — | 0480-tools-1.js |
| prAskIT | 32812 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32838 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32850 | 18 | — | 0480-tools-1.js |
| prHintIT | 32869 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32897 | 32 | — | 0480-tools-1.js |
| itGoName | 33045 | 6 | — | 0490-tools-2.js |
| itGo | 33051 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33056 | 23 | — | 0490-tools-2.js |
| openITIndex | 33079 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33093 | 13 | — | 0490-tools-2.js |
| prPrint | 33106 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33116 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33226 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33310 | 1 | — | 0490-tools-2.js |
| cardOf | 33319 | 1 | — | 0490-tools-2.js |
| levelName | 33320 | 1 | — | 0490-tools-2.js |
| openLearn | 33321 | 30 | — | 0490-tools-2.js |
| cardGraph | 33352 | 34 | — | 0490-tools-2.js |
| cardExample | 33390 | 18 | — | 0490-tools-2.js |
| cardSection | 33408 | 1 | — | 0490-tools-2.js |
| symLearned | 33425 | 1 | — | 0490-tools-2.js |
| symDictInto | 33426 | 26 | — | 0490-tools-2.js |
| symExample | 33456 | 7 | — | 0490-tools-2.js |
| symSlider | 33464 | 25 | — | 0490-tools-2.js |
| openSymCard | 33490 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33517 | 33 | — | 0490-tools-2.js |
| openCard | 33551 | 34 | — | 0490-tools-2.js |
| autoArgs | 33586 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33596 | 27 | — | 0490-tools-2.js |
| keyWhere | 33627 | 8 | — | 0490-tools-2.js |
| howShown | 33635 | 1 | — | 0490-tools-2.js |
| howGo | 33636 | 1 | — | 0490-tools-2.js |
| howRow | 33637 | 9 | — | 0490-tools-2.js |
| cardForLine | 33647 | 24 | — | 0490-tools-2.js |
| cardKeys | 33672 | 1 | — | 0490-tools-2.js |
| cardHow | 33677 | 7 | — | 0490-tools-2.js |
| lsE | 33685 | 1 | — | 0490-tools-2.js |
| lsS | 33686 | 1 | — | 0490-tools-2.js |
| lessonFill | 33697 | 10 | — | 0490-tools-2.js |
| prHow | 33708 | 1 | — | 0490-tools-2.js |
| unitSheet | 33711 | 10 | — | 0490-tools-2.js |
| newestLine | 33724 | 1 | — | 0490-tools-2.js |
| openToolId | 33725 | 1 | — | 0490-tools-2.js |
| open3dTry | 33726 | 7 | — | 0490-tools-2.js |
| needLine | 33733 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33734 | 36 | — | 0490-tools-2.js |
| openAppCard | 33770 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33789 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33794 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33802 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33814 | 8 | — | 0500-lists.js |
| openLists | 33822 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33832 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33898 | 2 | — | 0510-result-actions.js |
| copyActs | 33900 | 1 | — | 0510-result-actions.js |
| valueSheet | 33901 | 6 | — | 0510-result-actions.js |
| resultSheet | 33915 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33928 | 7 | — | 0510-result-actions.js |
| keepResult | 33942 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34115 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34320 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34357 | 10 | — | 0520-settings.js |
| fitBar | 34373 | 8 | — | 0520-settings.js |
| fitEntry | 34391 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34407 | 10 | — | 0520-settings.js |
| precisionSheet | 34418 | 14 | — | 0520-settings.js |
| cycle | 34432 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34458 | 5 | — | 0530-about.js |
| shareApp | 34464 | 6 | — | 0530-about.js |
| sendFeedback | 34472 | 9 | — | 0530-about.js |
| openAbout | 34481 | 51 | — | 0530-about.js |
| loadLicenses | 34533 | 10 | — | 0530-about.js |
| openLicenses | 34543 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34573 | 1 | — | 0540-pro.js |
| proPrompt | 34579 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34616 | 5 | — | 0540-pro.js |
| openTerms | 34624 | 1 | — | 0540-pro.js |
| cautionLine | 34630 | 4 | — | 0540-pro.js |
| joinSentences | 34635 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34640 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34652 | 1 | — | 0540-pro.js |
| PRO_LINE | 34654 | 24 | — | 0540-pro.js |
| PRO_INFO | 34679 | 32 | — | 0540-pro.js |
| proFeatures | 34715 | 7 | — | 0540-pro.js |
| proIco | 34745 | 6 | — | 0540-pro.js |
| freeFeatures | 34752 | 6 | — | 0540-pro.js |
| openPro | 34758 | 7 | — | 0540-pro.js |
| proStrip | 34769 | 18 | — | 0540-pro.js |
| fillPro | 34787 | 78 | — | 0540-pro.js |
| buyPro | 34865 | 4 | — | 0540-pro.js |
| restorePro | 34869 | 5 | — | 0540-pro.js |
| proChanged | 34875 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34891 | 30 | — | 0550-export.js |
| plainNumber | 34926 | 4 | — | 0550-export.js |
| clearHistImport | 34938 | 4 | histImport | 0550-export.js |
| importHistory | 34942 | 6 | histImport | 0550-export.js |
| csvContext | 34963 | 6 | — | 0550-export.js |
| readContext | 34969 | 13 | — | 0550-export.js |
| mapSnapshot | 34982 | 1 | — | 0550-export.js |
| fitFormOk | 34987 | 1 | — | 0550-export.js |
| histArith | 34993 | 28 | — | 0550-export.js |
| histValueOk | 35021 | 1 | — | 0550-export.js |
| histDec | 35029 | 1 | — | 0550-export.js |
| histKindCell | 35037 | 1 | — | 0550-export.js |
| histValueCell | 35044 | 1 | — | 0550-export.js |
| histSolFits | 35047 | 9 | — | 0550-export.js |
| histValueFits | 35059 | 21 | — | 0550-export.js |
| histToolFromFile | 35084 | 15 | — | 0550-export.js |
| histKeyExpr | 35100 | 1 | — | 0550-export.js |
| histFromComma | 35102 | 7 | — | 0550-export.js |
| histFromFile | 35113 | 6 | — | 0550-export.js |
| histExprFromFile | 35122 | 4 | — | 0550-export.js |
| histMinute | 35128 | 1 | — | 0550-export.js |
| histFileSame | 35141 | 23 | — | 0550-export.js |
| histAnswerKey | 35167 | 6 | — | 0550-export.js |
| histSameLine | 35176 | 2 | — | 0550-export.js |
| renumberRead | 35182 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35197 | 6 | — | 0550-export.js |
| parseHistoryFile | 35204 | 91 | — | 0550-export.js |
| histCsvKey | 35320 | 1 | — | 0550-export.js |
| readHistoryFile | 35329 | 85 | histPinned | 0550-export.js |
| historyFileText | 35418 | 1 | — | 0550-export.js |
| exportHistory | 35421 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35452 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35457 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35465 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35475 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35481 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35490 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35508 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35538 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35561 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35568 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35603 | 7 | — | 0570-back-pause.js |
| resetKeys | 35614 | 5 | — | 0570-back-pause.js |
| resetSheet | 35619 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35644 | 12 | — | 0570-back-pause.js |
| undoReady | 35658 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35662 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35664 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35667 | 7 | — | 0570-back-pause.js |
| resetAll | 35674 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35704 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35713 | 23 | — | 0570-back-pause.js |
| defsOf | 35736 | 1 | — | 0570-back-pause.js |
| namesGone | 35738 | 10 | — | 0570-back-pause.js |
| putBackLater | 35751 | 7 | — | 0570-back-pause.js |
| lostSheet | 35760 | 10 | — | 0570-back-pause.js |
| resetUndo | 35770 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35831 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35840 | 4 | — | 0570-back-pause.js |
| plainObj | 35844 | 1 | — | 0570-back-pause.js |
| keptInner | 35846 | 1 | — | 0570-back-pause.js |
| nameOk | 35848 | 1 | — | 0570-back-pause.js |
| textOk | 35849 | 1 | — | 0570-back-pause.js |
| defVarOk | 35850 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35851 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35854 | 2 | — | 0570-back-pause.js |
| backupValue | 35857 | 56 | — | 0570-back-pause.js |
| backupCheck | 35916 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35965 | 4 | — | 0570-back-pause.js |
| utf8Size | 35990 | 10 | — | 0570-back-pause.js |
| megabytes | 36000 | 1 | — | 0570-back-pause.js |
| groupedInt | 36001 | 1 | — | 0570-back-pause.js |
| backupOver | 36003 | 35 | — | 0570-back-pause.js |
| backupData | 36039 | 24 | — | 0570-back-pause.js |
| backupExport | 36063 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36100 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36114 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36132 | 13 | — | 0570-back-pause.js |
| backupArrived | 36146 | 7 | — | 0570-back-pause.js |
| backupSheet | 36154 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36184 | 1 | — | 0570-back-pause.js |
| defineEach | 36186 | 12 | — | 0570-back-pause.js |
| backupApply | 36198 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36249 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36250 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36283 | 3 | — | 0580-boot.js |
| activeSkin | 36286 | 1 | — | 0580-boot.js |
| skinFace | 36288 | 6 | — | 0580-boot.js |
| openSettingAt | 36295 | 8 | — | 0580-boot.js |
| openThemes | 36304 | 5 | — | 0580-boot.js |
| closeSkinTip | 36314 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36315 | 21 | skinTip | 0580-boot.js |
| tellBars | 36339 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36349 | 7 | — | 0580-boot.js |
| addKeyHint | 36357 | 4 | — | 0580-boot.js |
| syncKeyHints | 36361 | 6 | — | 0580-boot.js |
| fitKeyHints | 36369 | 13 | — | 0580-boot.js |
| applyTheme | 36383 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36414 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36438 | 20 | — | 0580-boot.js |
| chooseLanguage | 36461 | 5 | — | 0580-boot.js |
| langAutoLabel | 36467 | 5 | — | 0580-boot.js |
| langAutoNote | 36472 | 1 | — | 0580-boot.js |
| setLanguage | 36473 | 25 | — | 0580-boot.js |
| boot | 36522 | 28 | — | 0580-boot.js |
| startupMark | 36555 | 8 | — | 0580-boot.js |
| startEngine | 36563 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
