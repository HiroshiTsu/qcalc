# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,543、ページの関数の一番上の関数 1,593、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22729 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30536 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29565 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24114 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22473 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5141 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27423 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25542 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34038 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16283 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13399 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24759 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21559 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32287 | 193 | tools | 0480-tools-1.js |
| openWhole | 8866 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18877 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20552 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31274 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19643 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16506 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21351 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29165 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11183 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25851 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32045 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17071 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16028 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15782 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14080 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21025 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11345 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27657 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10618 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26024 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8002 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26152 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29438 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12256 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36171 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5118 | 3 | 2 | commit, commitWork |
| stopping | 5118 | 3 | 2 | commit, commitWork |
| skinTip | 36236 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5118 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11716 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12256 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34858 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26867 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34371 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1609 | 2 | 1 | showPreview |
| progEl | 2270 | 2 | 1 | progBand |
| previewTimer | 3151 | 2 | 1 | exprChanged |
| busyTimer | 5118 | 2 | 1 | commitWork |
| flashTimer | 5412 | 2 | 1 | flashRecorded |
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
| engineFormOutside | 4837 | 49 | — | 0100-giac-1.js |
| exactAgain | 4897 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4908 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4945 | 15 | — | 0100-giac-1.js |
| quantityName | 4960 | 1 | — | 0100-giac-1.js |
| dimText | 4962 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4974 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4979 | 25 | — | 0100-giac-1.js |
| showPreview | 5012 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5024 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5025 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5026 | 36 | — | 0100-giac-1.js |
| inchHint | 5065 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5076 | 1 | — | 0100-giac-1.js |
| symbolNote | 5079 | 20 | — | 0100-giac-1.js |
| inchNote | 5099 | 11 | — | 0100-giac-1.js |
| cutMessage | 5111 | 6 | — | 0100-giac-1.js |
| commit | 5129 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5141 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5406 | 1 | — | 0100-giac-1.js |
| keptStale | 5407 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5409 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5413 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5420 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5464 | 19 | — | 0100-giac-1.js |
| releaseKept | 5485 | 31 | kept | 0100-giac-1.js |
| keptCut | 5522 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5570 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5594 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5604 | 16 | — | 0100-giac-1.js |
| definitionMade | 5620 | 27 | — | 0100-giac-1.js |
| setInput | 5647 | 8 | — | 0100-giac-1.js |
| hasAns | 5661 | 1 | — | 0110-giac-2.js |
| ansResolved | 5662 | 13 | — | 0110-giac-2.js |
| ansAgain | 5680 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5704 | 7 | — | 0110-giac-2.js |
| announce | 5735 | 7 | — | 0110-giac-2.js |
| formBoxes | 5768 | 1 | — | 0110-giac-2.js |
| cfRow | 5770 | 1 | — | 0110-giac-2.js |
| cfCol | 5771 | 1 | — | 0110-giac-2.js |
| cfOp | 5772 | 1 | — | 0110-giac-2.js |
| cfBig | 5773 | 1 | — | 0110-giac-2.js |
| cfT | 5774 | 1 | — | 0110-giac-2.js |
| cfLbl | 5775 | 1 | — | 0110-giac-2.js |
| textWidth | 5875 | 1 | — | 0110-giac-2.js |
| cfTeX | 5877 | 1 | — | 0110-giac-2.js |
| renderTeX | 5878 | 4 | — | 0110-giac-2.js |
| scanBox | 5886 | 11 | — | 0110-giac-2.js |
| boxText | 5898 | 5 | — | 0110-giac-2.js |
| isName | 5903 | 1 | — | 0110-giac-2.js |
| asUnknown | 5906 | 5 | — | 0110-giac-2.js |
| formUnknown | 5914 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5916 | 9 | — | 0110-giac-2.js |
| formVar | 5926 | 5 | — | 0110-giac-2.js |
| formValue | 5931 | 10 | — | 0110-giac-2.js |
| eqNames | 5942 | 4 | — | 0110-giac-2.js |
| countEq | 5946 | 1 | — | 0110-giac-2.js |
| formProblems | 5948 | 36 | — | 0110-giac-2.js |
| formMissing | 5985 | 9 | — | 0110-giac-2.js |
| openForm | 5995 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6118 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6180 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6204 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6254 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6258 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6293 | 7 | — | 0110-giac-2.js |
| showCellPos | 6300 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6305 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6333 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6343 | 1 | — | 0110-giac-2.js |
| buildEquations | 6344 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6378 | 2 | — | 0110-giac-2.js |
| removeEquation | 6380 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6391 | 6 | — | 0110-giac-2.js |
| eqSide | 6398 | 5 | — | 0110-giac-2.js |
| solveExpr | 6403 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6417 | 4 | — | 0110-giac-2.js |
| closeForm | 6421 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6433 | 4 | — | 0110-giac-2.js |
| focusBox | 6440 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6449 | 11 | — | 0110-giac-2.js |
| formEnter | 6463 | 17 | — | 0110-giac-2.js |
| formChanged | 6480 | 67 | — | 0110-giac-2.js |
| revealResult | 6551 | 14 | — | 0110-giac-2.js |
| formInsert | 6566 | 17 | — | 0110-giac-2.js |
| formCalculate | 6583 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6616 | 8 | — | 0110-giac-2.js |
| formRestore | 6624 | 8 | — | 0110-giac-2.js |
| formRemember | 6633 | 19 | — | 0110-giac-2.js |
| keepDraft | 6655 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6660 | 5 | — | 0110-giac-2.js |
| formStep | 6666 | 14 | — | 0110-giac-2.js |
| formClear | 6680 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6691 | 23 | — | 0110-giac-2.js |
| matrixCells | 6715 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6725 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6738 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6755 | 11 | — | 0110-giac-2.js |
| pasteValue | 6768 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6776 | 10 | — | 0110-giac-2.js |
| pastedValues | 6787 | 12 | — | 0110-giac-2.js |
| pasteText | 6801 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6807 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6874 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6883 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6912 | 27 | — | 0110-giac-2.js |
| parseBlock | 6939 | 17 | — | 0110-giac-2.js |
| formPaste | 6956 | 42 | — | 0110-giac-2.js |
| splitTop | 7000 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7011 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7054 | 8 | — | 0110-giac-2.js |
| hasX | 7068 | 1 | — | 0110-giac-2.js |
| r6 | 7069 | 1 | — | 0110-giac-2.js |
| eqVars | 7070 | 4 | — | 0110-giac-2.js |
| formGraphable | 7074 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7094 | 11 | — | 0110-giac-2.js |
| around | 7105 | 1 | — | 0110-giac-2.js |
| pairText | 7106 | 1 | — | 0110-giac-2.js |
| formGraph | 7107 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7191 | 11 | — | 0120-giac-3.js |
| plotSystem | 7203 | 15 | — | 0120-giac-3.js |
| matrixRows | 7229 | 15 | — | 0120-giac-3.js |
| graphRoute | 7244 | 32 | — | 0120-giac-3.js |
| graphOf | 7276 | 23 | — | 0120-giac-3.js |
| graphLabel | 7300 | 2 | — | 0120-giac-3.js |
| plottable | 7307 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7316 | 1 | — | 0120-giac-3.js |
| beforeClose | 7318 | 4 | — | 0120-giac-3.js |
| selectBox | 7324 | 17 | — | 0120-giac-3.js |
| firstPart | 7343 | 5 | — | 0120-giac-3.js |
| referenceParts | 7361 | 1 | — | 0120-giac-3.js |
| referenceText | 7362 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7363 | 1 | — | 0120-giac-3.js |
| lineRefs | 7365 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7366 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7388 | 16 | — | 0120-giac-3.js |
| rowValue | 7434 | 7 | — | 0120-giac-3.js |
| insertText | 7444 | 7 | — | 0120-giac-3.js |
| wrapValue | 7451 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7465 | 7 | — | 0120-giac-3.js |
| roundHowText | 7473 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7479 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7504 | 4 | — | 0120-giac-3.js |
| halfUlp | 7509 | 5 | — | 0120-giac-3.js |
| keptValue | 7521 | 7 | — | 0120-giac-3.js |
| applyUnc | 7530 | 10 | — | 0120-giac-3.js |
| settlePM | 7544 | 1 | — | 0120-giac-3.js |
| settleUnc | 7549 | 21 | — | 0120-giac-3.js |
| pmRight | 7588 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7589 | 1 | — | 0120-giac-3.js |
| lossKind | 7590 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7605 | 1 | — | 0120-giac-3.js |
| lossFound | 7608 | 17 | — | 0120-giac-3.js |
| settleLoss | 7627 | 31 | — | 0120-giac-3.js |
| lossPreview | 7660 | 6 | — | 0120-giac-3.js |
| decParts | 7668 | 6 | — | 0120-giac-3.js |
| sigDigits | 7675 | 1 | — | 0120-giac-3.js |
| roundSig | 7677 | 12 | — | 0120-giac-3.js |
| decAgree | 7690 | 7 | — | 0120-giac-3.js |
| curPrecision | 7698 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7702 | 1 | — | 0120-giac-3.js |
| ansBack | 7718 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7736 | 1 | — | 0120-giac-3.js |
| bigGet | 7742 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7745 | 1 | — | 0120-giac-3.js |
| bigTried | 7746 | 1 | — | 0120-giac-3.js |
| hpGet | 7747 | 1 | — | 0120-giac-3.js |
| selUnc | 7751 | 5 | — | 0120-giac-3.js |
| lineUsable | 7757 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7759 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7763 | 5 | — | 0120-giac-3.js |
| refApprox | 7769 | 12 | — | 0120-giac-3.js |
| refineRefs | 7785 | 31 | — | 0120-giac-3.js |
| askExact | 7822 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7829 | 10 | — | 0120-giac-3.js |
| knowSure | 7841 | 17 | — | 0120-giac-3.js |
| sureRefs | 7859 | 1 | — | 0120-giac-3.js |
| lineAgain | 7865 | 1 | — | 0120-giac-3.js |
| bigExact | 7866 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7908 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7920 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7926 | 4 | — | 0120-giac-3.js |
| insertResult | 7931 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7969 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7978 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7980 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7986 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7987 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7995 | 1 | — | 0120-giac-3.js |
| renderHistory | 8003 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8042 | 4 | — | 0120-giac-3.js |
| drawOlder | 8046 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8061 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8065 | 12 | — | 0120-giac-3.js |
| historyItem | 8078 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8141 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8167 | 16 | — | 0120-giac-3.js |
| oneItems | 8189 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8190 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8191 | 11 | — | 0120-giac-3.js |
| oneLines | 8202 | 14 | — | 0120-giac-3.js |
| edgeFade | 8218 | 6 | — | 0120-giac-3.js |
| fadeSel | 8228 | 1 | — | 0120-giac-3.js |
| fadesIn | 8229 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8242 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8251 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8277 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8328 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8329 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8337 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8371 | 92 | — | 0120-giac-3.js |
| functionOfX | 8466 | 8 | — | 0120-giac-3.js |
| outerParens | 8475 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8494 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8553 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8563 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8573 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8586 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8590 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8602 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8615 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8618 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8638 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8644 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8645 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8652 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8681 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8682 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8686 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8706 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8819 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8866 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9055 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9120 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9152 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9173 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10285 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10297 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10320 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10323 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10327 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10344 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10348 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10349 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10361 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10372 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10434 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10473 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10602 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10644 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10651 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10652 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10665 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10666 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10667 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10673 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10699 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10707 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10773 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10815 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10824 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10833 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10842 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10852 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10866 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10882 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10887 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10899 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10900 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10902 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10905 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10912 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10924 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10925 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10927 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10936 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10939 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10950 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10951 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10968 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10984 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10999 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11013 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11014 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11016 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11063 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11081 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11089 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11110 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11111 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11122 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11135 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11169 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11183 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11337 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11346 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11364 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11373 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11394 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11400 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11421 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11427 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11437 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11452 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11484 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11489 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11528 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11557 | 17 | — | 0150-a-line-of-the.js |
| panel | 11576 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11621 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11688 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11696 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11717 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11722 | 14 | — | 0160-examples.js |
| runStarter | 11736 | 6 | nextOpts | 0160-examples.js |
| useExample | 11886 | 5 | — | 0160-examples.js |
| openExamples | 11891 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11925 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11960 | 7 | — | 0170-catalogs.js |
| catName | 12004 | 1 | — | 0170-catalogs.js |
| openCatalog | 12123 | 73 | — | 0170-catalogs.js |
| catalogRow | 12196 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12229 | 11 | — | 0170-catalogs.js |
| useItem | 12240 | 5 | — | 0170-catalogs.js |
| unitText | 12282 | 5 | — | 0170-catalogs.js |
| loadSugData | 12287 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12294 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12322 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12338 | 15 | — | 0170-catalogs.js |
| unitsIn | 12355 | 14 | — | 0170-catalogs.js |
| unitNote | 12369 | 1 | — | 0170-catalogs.js |
| conversionChips | 12371 | 13 | — | 0170-catalogs.js |
| nameChips | 12386 | 40 | — | 0170-catalogs.js |
| unitCategory | 12427 | 4 | — | 0170-catalogs.js |
| showSuggest | 12431 | 11 | — | 0170-catalogs.js |
| applySuggest | 12443 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12464 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12506 | 62 | — | 0170-catalogs.js |
| argContext | 12573 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12591 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12627 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12655 | 1 | — | 0180-plot.js |
| topParts | 12657 | 12 | — | 0180-plot.js |
| topEquals | 12670 | 9 | — | 0180-plot.js |
| lineItems | 12682 | 28 | — | 0180-plot.js |
| equal2dKey | 12714 | 1 | — | 0180-plot.js |
| equal2dFor | 12715 | 9 | — | 0180-plot.js |
| plotItems | 12724 | 7 | — | 0180-plot.js |
| itemDefines | 12734 | 1 | — | 0180-plot.js |
| boxKind | 12748 | 1 | — | 0180-plot.js |
| tRange | 12750 | 1 | — | 0180-plot.js |
| sampleCurve | 12752 | 27 | — | 0180-plot.js |
| marchCells | 12781 | 48 | — | 0180-plot.js |
| gridAxis | 12829 | 1 | — | 0180-plot.js |
| computeImplicit | 12831 | 50 | — | 0180-plot.js |
| implicitWindow | 12882 | 8 | — | 0180-plot.js |
| shownExpr | 12893 | 1 | — | 0180-plot.js |
| setItems | 12894 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12935 | 1 | — | 0190-sliders.js |
| sliderLetters | 12937 | 13 | — | 0190-sliders.js |
| withSliders | 12951 | 4 | — | 0190-sliders.js |
| sliderOf | 12958 | 9 | — | 0190-sliders.js |
| sliderSet | 12967 | 5 | — | 0190-sliders.js |
| sliderValues | 12972 | 5 | — | 0190-sliders.js |
| sliderShown | 12977 | 1 | — | 0190-sliders.js |
| sliderBox | 12980 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13106 | 22 | — | 0190-sliders.js |
| sliderGif | 13130 | 39 | — | 0190-sliders.js |
| frameWithBand | 13170 | 12 | — | 0190-sliders.js |
| closedCurve | 13184 | 6 | — | 0190-sliders.js |
| selfCrossings | 13196 | 35 | — | 0190-sliders.js |
| crossesItself | 13231 | 38 | — | 0190-sliders.js |
| overlapShare | 13272 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13308 | 1 | — | 0190-sliders.js |
| curveValue | 13309 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13325 | 23 | — | 0190-sliders.js |
| computeCurves | 13348 | 12 | — | 0190-sliders.js |
| curvesBox | 13361 | 8 | — | 0190-sliders.js |
| drawCurves | 13369 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13389 | 10 | — | 0190-sliders.js |
| openPlot | 13399 | 200 | — | 0190-sliders.js |
| openPlotWith | 13607 | 30 | — | 0190-sliders.js |
| askEngine | 13643 | 4 | — | 0190-sliders.js |
| numValue | 13651 | 4 | — | 0190-sliders.js |
| exactText | 13656 | 4 | — | 0190-sliders.js |
| applyPending | 13661 | 45 | — | 0190-sliders.js |
| compute | 13706 | 93 | — | 0190-sliders.js |
| autoView | 13799 | 50 | — | 0190-sliders.js |
| ctlRoom | 13850 | 4 | — | 0190-sliders.js |
| withoutRoom | 13855 | 5 | — | 0190-sliders.js |
| gifRoom | 13861 | 5 | — | 0190-sliders.js |
| niceStep | 13866 | 6 | — | 0190-sliders.js |
| engineNum | 13873 | 3 | — | 0190-sliders.js |
| fmt | 13877 | 7 | — | 0190-sliders.js |
| gridValues | 13886 | 8 | — | 0190-sliders.js |
| viewOk | 13895 | 4 | — | 0190-sliders.js |
| draw | 13899 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14010 | 27 | — | 0190-sliders.js |
| shortValue | 14039 | 10 | — | 0190-sliders.js |
| zoom | 14049 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14080 | 134 | — | 0190-sliders.js |
| showPoint | 14214 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14240 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14288 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14289 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14294 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14310 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14314 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14315 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14330 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14359 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14369 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14390 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14442 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14446 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14447 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14449 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14453 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14464 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14475 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14486 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14511 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14526 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14547 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14554 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14561 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14580 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14598 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14600 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14613 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14640 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14642 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14647 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14660 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14668 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14670 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14689 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14712 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14718 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14726 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14745 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14776 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14788 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14801 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14803 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14808 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14814 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14815 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14817 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14818 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14825 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14843 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14870 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14938 | 56 | — | 0230-area.js |
| syncAreaBox | 14995 | 8 | — | 0230-area.js |
| setAreaOpen | 15005 | 11 | — | 0230-area.js |
| revToggled | 15018 | 11 | — | 0230-area.js |
| revFailed | 15037 | 6 | — | 0230-area.js |
| revLit | 15043 | 1 | — | 0230-area.js |
| revTo3d | 15044 | 25 | — | 0230-area.js |
| revHint | 15071 | 13 | — | 0230-area.js |
| revReady | 15086 | 7 | — | 0230-area.js |
| buildShapes | 15097 | 27 | — | 0230-area.js |
| buildShapes2d | 15124 | 1 | — | 0230-area.js |
| drawShape2d | 15127 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15138 | 19 | — | 0230-area.js |
| areaG | 15157 | 1 | — | 0230-area.js |
| areaTyped | 15161 | 1 | — | 0230-area.js |
| areaPairChanged | 15162 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15232 | 16 | — | 0230-area.js |
| findCrossings | 15252 | 34 | — | 0230-area.js |
| crossingsOver | 15289 | 12 | — | 0230-area.js |
| niceNumber | 15303 | 14 | — | 0230-area.js |
| short | 15317 | 1 | — | 0230-area.js |
| numberPart | 15319 | 4 | — | 0230-area.js |
| splitRoots | 15324 | 8 | — | 0230-area.js |
| computeArea | 15335 | 10 | — | 0230-area.js |
| areaKey | 15346 | 4 | — | 0230-area.js |
| showAreaMode | 15350 | 7 | — | 0230-area.js |
| setAreaMode | 15357 | 11 | — | 0230-area.js |
| revealArea | 15369 | 9 | — | 0230-area.js |
| computeAreaOnly | 15379 | 75 | — | 0230-area.js |
| seriesY | 15456 | 11 | — | 0230-area.js |
| drawArea | 15467 | 88 | — | 0230-area.js |
| fmtK | 15556 | 5 | — | 0230-area.js |
| revState | 15562 | 4 | — | 0230-area.js |
| revUndoable | 15566 | 12 | — | 0230-area.js |
| revRestore | 15578 | 7 | — | 0230-area.js |
| revOpen | 15586 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15605 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15606 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15608 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15613 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15625 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15628 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15642 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15676 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15683 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15691 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15711 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15721 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15725 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15780 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15782 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15920 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15947 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16028 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16172 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16204 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16217 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16233 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16234 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16236 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16248 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16261 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16268 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16272 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16283 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16489 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16506 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16672 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16690 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16693 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16717 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16737 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16744 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16769 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16782 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16848 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16962 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16997 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17010 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17040 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17062 | 1 | — | 0260-volume.js |
| shapeTo3d | 17064 | 7 | — | 0260-volume.js |
| buildVolume3d | 17071 | 143 | — | 0260-volume.js |
| volumeAuto | 17216 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17228 | 6 | — | 0260-volume.js |
| drawSphere | 17236 | 25 | — | 0260-volume.js |
| clearVolume | 17262 | 8 | — | 0260-volume.js |
| setVolumeShade | 17272 | 15 | — | 0260-volume.js |
| solidNow | 17295 | 7 | — | 0260-volume.js |
| showSolidValues | 17302 | 17 | — | 0260-volume.js |
| solidRefresh | 17320 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17325 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17332 | 30 | — | 0260-volume.js |
| volumeSetup | 17363 | 10 | — | 0260-volume.js |
| realRegion | 17383 | 10 | — | 0260-volume.js |
| findRealRegion | 17393 | 58 | — | 0260-volume.js |
| signChanges | 17452 | 9 | — | 0260-volume.js |
| polar | 17461 | 1 | — | 0260-volume.js |
| regionExpr | 17464 | 6 | — | 0260-volume.js |
| regionNumeric | 17472 | 10 | — | 0260-volume.js |
| regionDigits | 17483 | 1 | — | 0260-volume.js |
| regionExact | 17489 | 1 | — | 0260-volume.js |
| regionIntegral | 17492 | 9 | — | 0260-volume.js |
| aboutValue | 17502 | 1 | — | 0260-volume.js |
| computeVolume | 17505 | 32 | — | 0260-volume.js |
| encOffer | 17540 | 9 | — | 0260-volume.js |
| computeSurface | 17551 | 64 | — | 0260-volume.js |
| encD | 17638 | 1 | — | 0260-volume.js |
| encGrid | 17640 | 5 | — | 0260-volume.js |
| encParts | 17646 | 22 | — | 0260-volume.js |
| encEdge | 17670 | 14 | — | 0260-volume.js |
| nearSimples | 17685 | 12 | — | 0260-volume.js |
| nearSimple | 17697 | 1 | — | 0260-volume.js |
| shiftSq | 17699 | 1 | — | 0260-volume.js |
| encValues | 17701 | 1 | — | 0260-volume.js |
| encRound | 17703 | 39 | — | 0260-volume.js |
| encRect | 17744 | 33 | — | 0260-volume.js |
| encSum | 17779 | 28 | — | 0260-volume.js |
| encNumeric | 17809 | 6 | — | 0260-volume.js |
| encText | 17816 | 12 | — | 0260-volume.js |
| encExpr | 17830 | 13 | — | 0260-volume.js |
| encIntegral | 17845 | 20 | — | 0260-volume.js |
| encRegion | 17868 | 34 | — | 0260-volume.js |
| computeEnclosed | 17903 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17993 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17994 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18007 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18019 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18040 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18042 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18141 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18213 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18230 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18230 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18232 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18239 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18254 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18262 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18268 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18302 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18312 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18324 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18408 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18414 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18423 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18496 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18498 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18507 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18532 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18563 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18629 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18649 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18662 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18673 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18674 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18680 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18730 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18731 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18737 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18761 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18770 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18801 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18808 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18811 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18818 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18836 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18840 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18864 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18871 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18876 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18877 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19061 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19074 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19124 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19132 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19148 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19182 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19200 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19201 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19208 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19214 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19226 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19231 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19246 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19265 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19286 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19336 | 10 | — | 0290-3d-plot-1.js |
| labText | 19347 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19350 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19351 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19362 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19377 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19382 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19401 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19416 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19445 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19447 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19449 | 1 | — | 0290-3d-plot-1.js |
| digits | 19451 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19461 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19465 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19472 | 29 | — | 0290-3d-plot-1.js |
| digText | 19502 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19511 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19513 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19515 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19519 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19531 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19611 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19620 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19636 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19643 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19812 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19839 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19868 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19889 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19901 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19914 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19927 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19987 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19990 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20019 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20097 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20128 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20170 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20216 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20223 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20229 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20238 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20243 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20249 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20250 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20251 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20255 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20256 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20257 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20265 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20317 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20341 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20398 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20428 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20459 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20483 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20490 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20545 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20552 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20763 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20782 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20825 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20828 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20829 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20831 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20835 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20841 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20956 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21005 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21025 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21160 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21173 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21230 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21351 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21516 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21559 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21759 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21780 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21782 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21793 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21812 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21843 | 1 | — | 0310-3d-plot-3.js |
| pp | 21845 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21848 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21855 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21865 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21872 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21910 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21950 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21958 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21965 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21995 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21997 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22004 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22021 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22035 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22110 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22225 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22295 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22324 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22377 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22402 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22461 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22473 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22725 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22729 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23512 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23525 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23546 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23577 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23797 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23798 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23800 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23809 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23810 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23812 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23815 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23816 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23822 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23834 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23847 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23880 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23894 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23914 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23937 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23961 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23982 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23997 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24017 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24042 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24052 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24075 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24088 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24114 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24644 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24650 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24652 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24671 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24729 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24733 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24739 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24747 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24759 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24962 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24965 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24968 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24969 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24970 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24996 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25003 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25015 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25024 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25044 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25067 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25073 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25077 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25096 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25134 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25178 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25212 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25214 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25215 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25221 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25223 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25235 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25248 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25260 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25271 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25290 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25303 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25325 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25332 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25344 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25349 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25394 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25422 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25437 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25474 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25542 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25755 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25780 | 14 | — | 0380-user-definitions.js |
| noteNames | 25795 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25811 | 26 | — | 0380-user-definitions.js |
| renameDef | 25841 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25850 | 1 | — | 0380-user-definitions.js |
| openDefs | 25851 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25998 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26006 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26025 | 9 | — | 0390-exchange-rates.js |
| openRates | 26034 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26068 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26078 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26079 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26088 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26099 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26109 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26153 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26174 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26186 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26199 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26212 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26213 | 28 | — | 0400-history-search-selection.js |
| selKey | 26246 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26247 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26271 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26296 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26304 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26332 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26340 | 12 | — | 0400-history-search-selection.js |
| selMore | 26352 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26425 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26430 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26442 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26443 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26459 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26468 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26493 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26518 | 12 | — | 0410-memory-keys.js |
| showMemory | 26530 | 6 | — | 0410-memory-keys.js |
| memOp | 26542 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26559 | 3 | — | 0410-memory-keys.js |
| memAdd | 26562 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26612 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26629 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26639 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26645 | 5 | — | 0420-what-is-new.js |
| closeNews | 26652 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26653 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26698 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26721 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26722 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26725 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26736 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26738 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26767 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26777 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26782 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26791 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26841 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26843 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26859 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26868 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26877 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26895 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26917 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26935 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26944 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26961 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26964 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26970 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26979 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26989 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27000 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27024 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27045 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27046 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27060 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27066 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27072 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27087 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27191 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27198 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27226 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27232 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27241 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27248 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27257 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27262 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27267 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27268 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27269 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27278 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27283 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27294 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27301 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27325 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27328 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27345 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27376 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27383 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27386 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27389 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27393 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27404 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27423 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27642 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27660 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27662 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27670 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27673 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27682 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27689 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27696 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27724 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27725 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27729 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27741 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27755 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27817 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27850 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27939 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27952 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27985 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28048 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28050 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28086 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28093 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28095 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28096 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28099 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28103 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28107 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28119 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28132 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28141 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28146 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28207 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28217 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28227 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28330 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28405 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28455 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28528 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28568 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28573 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28579 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28637 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28644 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28646 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28666 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28667 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28668 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28670 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28673 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28674 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28720 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28735 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28739 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28745 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28751 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28797 | 1 | — | 0450-conversion.js |
| fuelFrom | 28798 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28801 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28820 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28822 | 5 | — | 0460-statistics-1.js |
| statNum | 28828 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28843 | 5 | — | 0460-statistics-1.js |
| statVal | 28852 | 4 | — | 0460-statistics-1.js |
| statPlain | 28864 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28875 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28887 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28899 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28912 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28919 | 4 | — | 0460-statistics-1.js |
| statMedian | 28929 | 1 | — | 0460-statistics-1.js |
| statSum | 28933 | 5 | — | 0460-statistics-1.js |
| statOne | 28939 | 17 | — | 0460-statistics-1.js |
| allSame | 28959 | 1 | — | 0460-statistics-1.js |
| statLine | 28962 | 17 | — | 0460-statistics-1.js |
| statR2 | 28981 | 10 | — | 0460-statistics-1.js |
| statModels | 28992 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29111 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29121 | 14 | — | 0460-statistics-1.js |
| slipKey | 29163 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29165 | 155 | — | 0460-statistics-1.js |
| importDecode | 29335 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29352 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29373 | 7 | — | 0460-statistics-1.js |
| importParse | 29381 | 33 | — | 0460-statistics-1.js |
| importFailText | 29414 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29425 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29440 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29515 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29539 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29545 | 2 | — | 0460-statistics-1.js |
| noteWord | 29549 | 1 | — | 0460-statistics-1.js |
| noteUses | 29551 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29565 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30241 | 9 | — | 0460-statistics-1.js |
| DISTS | 30251 | 7 | — | 0460-statistics-1.js |
| distCheck | 30260 | 7 | — | 0460-statistics-1.js |
| distPdf | 30268 | 14 | — | 0460-statistics-1.js |
| distMoments | 30303 | 7 | — | 0470-statistics-2.js |
| distRange | 30310 | 8 | — | 0470-statistics-2.js |
| distExpr | 30324 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30341 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30384 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30412 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30428 | 8 | — | 0470-statistics-2.js |
| tickNum | 30436 | 1 | — | 0470-statistics-2.js |
| binStep | 30440 | 10 | — | 0470-statistics-2.js |
| statPoly | 30451 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30472 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30474 | 1 | — | 0470-statistics-2.js |
| statsNow | 30480 | 1 | — | 0470-statistics-2.js |
| statsWith | 30487 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30499 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30522 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30536 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31274 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31656 | 1 | — | 0480-tools-1.js |
| toolMatches | 31657 | 6 | — | 0480-tools-1.js |
| toolTexts | 31668 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31681 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31690 | 4 | — | 0480-tools-1.js |
| toolMoment | 31699 | 1 | — | 0480-tools-1.js |
| toolCopy | 31700 | 1 | — | 0480-tools-1.js |
| toolKeep | 31701 | 1 | — | 0480-tools-1.js |
| toolMemo | 31703 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31704 | 1 | — | 0480-tools-1.js |
| itApi | 31705 | 8 | — | 0480-tools-1.js |
| loadCAD | 31714 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31720 | 4 | — | 0480-tools-1.js |
| cadApi | 31724 | 12 | — | 0480-tools-1.js |
| openCAD | 31736 | 4 | — | 0480-tools-1.js |
| pickCad | 31742 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31767 | 8 | — | 0480-tools-1.js |
| cadArrived | 31775 | 26 | — | 0480-tools-1.js |
| loadAR | 31802 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31805 | 4 | — | 0480-tools-1.js |
| arApi | 31811 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31818 | 3 | — | 0480-tools-1.js |
| loadTech | 31824 | 4 | — | 0480-tools-1.js |
| jsonOf | 31828 | 1 | — | 0480-tools-1.js |
| techApi | 31829 | 23 | — | 0480-tools-1.js |
| openTech | 31852 | 3 | — | 0480-tools-1.js |
| addToolLine | 31857 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31871 | 1 | — | 0480-tools-1.js |
| itKindOf | 31876 | 15 | — | 0480-tools-1.js |
| itWork | 31891 | 4 | — | 0480-tools-1.js |
| itPreview | 31896 | 8 | — | 0480-tools-1.js |
| itCommit | 31905 | 8 | — | 0480-tools-1.js |
| updateItBand | 31916 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31932 | 3 | — | 0480-tools-1.js |
| useTool | 31935 | 11 | — | 0480-tools-1.js |
| toolRow | 31946 | 5 | — | 0480-tools-1.js |
| openTools | 31951 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32017 | 2 | — | 0480-tools-1.js |
| PV | 32020 | 23 | — | 0480-tools-1.js |
| PHYS | 32045 | 144 | — | 0480-tools-1.js |
| sigDigits | 32190 | 8 | — | 0480-tools-1.js |
| sigRound | 32200 | 13 | — | 0480-tools-1.js |
| unitShow | 32214 | 1 | — | 0480-tools-1.js |
| supNum | 32215 | 1 | — | 0480-tools-1.js |
| unitDim | 32218 | 8 | — | 0480-tools-1.js |
| physValue | 32228 | 11 | — | 0480-tools-1.js |
| physParse | 32240 | 6 | — | 0480-tools-1.js |
| physSolve | 32247 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32287 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32488 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32489 | 1 | — | 0480-tools-1.js |
| prRng | 32492 | 5 | — | 0480-tools-1.js |
| prGcd | 32497 | 1 | — | 0480-tools-1.js |
| prQ | 32498 | 1 | — | 0480-tools-1.js |
| prQtext | 32499 | 1 | — | 0480-tools-1.js |
| prPoly | 32502 | 9 | — | 0480-tools-1.js |
| prMake | 32512 | 75 | — | 0480-tools-1.js |
| prSteps | 32588 | 1 | — | 0480-tools-1.js |
| prAsk | 32589 | 6 | — | 0480-tools-1.js |
| prAnswer | 32596 | 8 | — | 0480-tools-1.js |
| prParts | 32605 | 7 | — | 0480-tools-1.js |
| prJudge | 32613 | 23 | — | 0480-tools-1.js |
| prHint | 32637 | 11 | — | 0480-tools-1.js |
| prRedo | 32648 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32649 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32650 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32654 | 2 | — | 0480-tools-1.js |
| prIsIT | 32656 | 1 | — | 0480-tools-1.js |
| prSub | 32657 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32658 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32659 | 76 | — | 0480-tools-1.js |
| prAskIT | 32735 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32761 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32773 | 18 | — | 0480-tools-1.js |
| prHintIT | 32792 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32820 | 32 | — | 0480-tools-1.js |
| itGoName | 32968 | 6 | — | 0490-tools-2.js |
| itGo | 32974 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32979 | 23 | — | 0490-tools-2.js |
| openITIndex | 33002 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33016 | 13 | — | 0490-tools-2.js |
| prPrint | 33029 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33039 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33149 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33233 | 1 | — | 0490-tools-2.js |
| cardOf | 33242 | 1 | — | 0490-tools-2.js |
| levelName | 33243 | 1 | — | 0490-tools-2.js |
| openLearn | 33244 | 30 | — | 0490-tools-2.js |
| cardGraph | 33275 | 34 | — | 0490-tools-2.js |
| cardExample | 33313 | 18 | — | 0490-tools-2.js |
| cardSection | 33331 | 1 | — | 0490-tools-2.js |
| symLearned | 33348 | 1 | — | 0490-tools-2.js |
| symDictInto | 33349 | 26 | — | 0490-tools-2.js |
| symExample | 33379 | 7 | — | 0490-tools-2.js |
| symSlider | 33387 | 25 | — | 0490-tools-2.js |
| openSymCard | 33413 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33440 | 33 | — | 0490-tools-2.js |
| openCard | 33474 | 34 | — | 0490-tools-2.js |
| autoArgs | 33509 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33519 | 27 | — | 0490-tools-2.js |
| keyWhere | 33550 | 8 | — | 0490-tools-2.js |
| howShown | 33558 | 1 | — | 0490-tools-2.js |
| howGo | 33559 | 1 | — | 0490-tools-2.js |
| howRow | 33560 | 9 | — | 0490-tools-2.js |
| cardForLine | 33570 | 24 | — | 0490-tools-2.js |
| cardKeys | 33595 | 1 | — | 0490-tools-2.js |
| cardHow | 33600 | 7 | — | 0490-tools-2.js |
| lsE | 33608 | 1 | — | 0490-tools-2.js |
| lsS | 33609 | 1 | — | 0490-tools-2.js |
| lessonFill | 33620 | 10 | — | 0490-tools-2.js |
| prHow | 33631 | 1 | — | 0490-tools-2.js |
| unitSheet | 33634 | 10 | — | 0490-tools-2.js |
| newestLine | 33647 | 1 | — | 0490-tools-2.js |
| openToolId | 33648 | 1 | — | 0490-tools-2.js |
| open3dTry | 33649 | 7 | — | 0490-tools-2.js |
| needLine | 33656 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33657 | 36 | — | 0490-tools-2.js |
| openAppCard | 33693 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33712 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33717 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33725 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33737 | 8 | — | 0500-lists.js |
| openLists | 33745 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33755 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33821 | 2 | — | 0510-result-actions.js |
| copyActs | 33823 | 1 | — | 0510-result-actions.js |
| valueSheet | 33824 | 6 | — | 0510-result-actions.js |
| resultSheet | 33838 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33851 | 7 | — | 0510-result-actions.js |
| keepResult | 33865 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34038 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34243 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34280 | 10 | — | 0520-settings.js |
| fitBar | 34296 | 8 | — | 0520-settings.js |
| fitEntry | 34314 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34330 | 10 | — | 0520-settings.js |
| precisionSheet | 34341 | 14 | — | 0520-settings.js |
| cycle | 34355 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34381 | 5 | — | 0530-about.js |
| shareApp | 34387 | 6 | — | 0530-about.js |
| sendFeedback | 34395 | 9 | — | 0530-about.js |
| openAbout | 34404 | 51 | — | 0530-about.js |
| loadLicenses | 34456 | 10 | — | 0530-about.js |
| openLicenses | 34466 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34496 | 1 | — | 0540-pro.js |
| proPrompt | 34502 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34539 | 5 | — | 0540-pro.js |
| openTerms | 34547 | 1 | — | 0540-pro.js |
| cautionLine | 34553 | 4 | — | 0540-pro.js |
| joinSentences | 34558 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34563 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34575 | 1 | — | 0540-pro.js |
| PRO_LINE | 34577 | 24 | — | 0540-pro.js |
| PRO_INFO | 34602 | 32 | — | 0540-pro.js |
| proFeatures | 34638 | 7 | — | 0540-pro.js |
| proIco | 34668 | 6 | — | 0540-pro.js |
| freeFeatures | 34675 | 6 | — | 0540-pro.js |
| openPro | 34681 | 7 | — | 0540-pro.js |
| proStrip | 34692 | 18 | — | 0540-pro.js |
| fillPro | 34710 | 78 | — | 0540-pro.js |
| buyPro | 34788 | 4 | — | 0540-pro.js |
| restorePro | 34792 | 5 | — | 0540-pro.js |
| proChanged | 34798 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34814 | 30 | — | 0550-export.js |
| plainNumber | 34849 | 4 | — | 0550-export.js |
| clearHistImport | 34861 | 4 | histImport | 0550-export.js |
| importHistory | 34865 | 6 | histImport | 0550-export.js |
| csvContext | 34886 | 6 | — | 0550-export.js |
| readContext | 34892 | 13 | — | 0550-export.js |
| mapSnapshot | 34905 | 1 | — | 0550-export.js |
| fitFormOk | 34910 | 1 | — | 0550-export.js |
| histArith | 34916 | 28 | — | 0550-export.js |
| histValueOk | 34944 | 1 | — | 0550-export.js |
| histDec | 34952 | 1 | — | 0550-export.js |
| histKindCell | 34960 | 1 | — | 0550-export.js |
| histValueCell | 34967 | 1 | — | 0550-export.js |
| histSolFits | 34970 | 9 | — | 0550-export.js |
| histValueFits | 34982 | 21 | — | 0550-export.js |
| histToolFromFile | 35007 | 15 | — | 0550-export.js |
| histKeyExpr | 35023 | 1 | — | 0550-export.js |
| histFromComma | 35025 | 7 | — | 0550-export.js |
| histFromFile | 35036 | 6 | — | 0550-export.js |
| histExprFromFile | 35045 | 4 | — | 0550-export.js |
| histMinute | 35051 | 1 | — | 0550-export.js |
| histFileSame | 35064 | 23 | — | 0550-export.js |
| histAnswerKey | 35090 | 6 | — | 0550-export.js |
| histSameLine | 35099 | 2 | — | 0550-export.js |
| renumberRead | 35105 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35120 | 6 | — | 0550-export.js |
| parseHistoryFile | 35127 | 91 | — | 0550-export.js |
| histCsvKey | 35243 | 1 | — | 0550-export.js |
| readHistoryFile | 35252 | 85 | histPinned | 0550-export.js |
| historyFileText | 35341 | 1 | — | 0550-export.js |
| exportHistory | 35344 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35375 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35380 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35388 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35398 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35404 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35413 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35431 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35461 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35484 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35491 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35526 | 7 | — | 0570-back-pause.js |
| resetKeys | 35537 | 5 | — | 0570-back-pause.js |
| resetSheet | 35542 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35567 | 12 | — | 0570-back-pause.js |
| undoReady | 35581 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35585 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35587 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35590 | 7 | — | 0570-back-pause.js |
| resetAll | 35597 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35627 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35636 | 23 | — | 0570-back-pause.js |
| defsOf | 35659 | 1 | — | 0570-back-pause.js |
| namesGone | 35661 | 10 | — | 0570-back-pause.js |
| putBackLater | 35674 | 7 | — | 0570-back-pause.js |
| lostSheet | 35683 | 10 | — | 0570-back-pause.js |
| resetUndo | 35693 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35754 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35763 | 4 | — | 0570-back-pause.js |
| plainObj | 35767 | 1 | — | 0570-back-pause.js |
| keptInner | 35769 | 1 | — | 0570-back-pause.js |
| nameOk | 35771 | 1 | — | 0570-back-pause.js |
| textOk | 35772 | 1 | — | 0570-back-pause.js |
| defVarOk | 35773 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35774 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35777 | 2 | — | 0570-back-pause.js |
| backupValue | 35780 | 56 | — | 0570-back-pause.js |
| backupCheck | 35839 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35888 | 4 | — | 0570-back-pause.js |
| utf8Size | 35913 | 10 | — | 0570-back-pause.js |
| megabytes | 35923 | 1 | — | 0570-back-pause.js |
| groupedInt | 35924 | 1 | — | 0570-back-pause.js |
| backupOver | 35926 | 35 | — | 0570-back-pause.js |
| backupData | 35962 | 24 | — | 0570-back-pause.js |
| backupExport | 35986 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36023 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36037 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36055 | 13 | — | 0570-back-pause.js |
| backupArrived | 36069 | 7 | — | 0570-back-pause.js |
| backupSheet | 36077 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36107 | 1 | — | 0570-back-pause.js |
| defineEach | 36109 | 12 | — | 0570-back-pause.js |
| backupApply | 36121 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36172 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36173 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36206 | 3 | — | 0580-boot.js |
| activeSkin | 36209 | 1 | — | 0580-boot.js |
| skinFace | 36211 | 6 | — | 0580-boot.js |
| openSettingAt | 36218 | 8 | — | 0580-boot.js |
| openThemes | 36227 | 5 | — | 0580-boot.js |
| closeSkinTip | 36237 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36238 | 21 | skinTip | 0580-boot.js |
| tellBars | 36262 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36272 | 7 | — | 0580-boot.js |
| addKeyHint | 36280 | 4 | — | 0580-boot.js |
| syncKeyHints | 36284 | 6 | — | 0580-boot.js |
| fitKeyHints | 36292 | 13 | — | 0580-boot.js |
| applyTheme | 36306 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36337 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36361 | 20 | — | 0580-boot.js |
| chooseLanguage | 36384 | 5 | — | 0580-boot.js |
| langAutoLabel | 36390 | 5 | — | 0580-boot.js |
| langAutoNote | 36395 | 1 | — | 0580-boot.js |
| setLanguage | 36396 | 25 | — | 0580-boot.js |
| boot | 36445 | 28 | — | 0580-boot.js |
| startupMark | 36478 | 8 | — | 0580-boot.js |
| startEngine | 36486 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
