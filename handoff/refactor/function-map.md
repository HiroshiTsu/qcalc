# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,559、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22745 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30552 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29581 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24130 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22489 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5141 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27439 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25558 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34054 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16297 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13399 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24775 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21575 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32303 | 193 | tools | 0480-tools-1.js |
| openWhole | 8866 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18891 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20568 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31290 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19657 | 168 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16520 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21367 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29181 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11183 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25867 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32061 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17085 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16042 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15796 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14094 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21041 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11345 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27673 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10618 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26040 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8002 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26168 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29454 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12256 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36187 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5118 | 3 | 2 | commit, commitWork |
| stopping | 5118 | 3 | 2 | commit, commitWork |
| skinTip | 36252 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5118 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11716 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12256 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34874 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26883 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34387 | 3 | 1 | startEngine |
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
| withoutC | 13663 | 8 | — | 0190-sliders.js |
| applyPending | 13672 | 45 | — | 0190-sliders.js |
| compute | 13717 | 96 | — | 0190-sliders.js |
| autoView | 13813 | 50 | — | 0190-sliders.js |
| ctlRoom | 13864 | 4 | — | 0190-sliders.js |
| withoutRoom | 13869 | 5 | — | 0190-sliders.js |
| gifRoom | 13875 | 5 | — | 0190-sliders.js |
| niceStep | 13880 | 6 | — | 0190-sliders.js |
| engineNum | 13887 | 3 | — | 0190-sliders.js |
| fmt | 13891 | 7 | — | 0190-sliders.js |
| gridValues | 13900 | 8 | — | 0190-sliders.js |
| viewOk | 13909 | 4 | — | 0190-sliders.js |
| draw | 13913 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14024 | 27 | — | 0190-sliders.js |
| shortValue | 14053 | 10 | — | 0190-sliders.js |
| zoom | 14063 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14094 | 134 | — | 0190-sliders.js |
| showPoint | 14228 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14254 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14302 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14303 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14308 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14324 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14328 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14329 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14344 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14373 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14383 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14404 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14456 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14467 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14478 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14489 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14500 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14525 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14540 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14561 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14575 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14594 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14614 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14627 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14656 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14661 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14684 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14703 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14726 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14732 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14740 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14759 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14790 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14802 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14815 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14817 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14822 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14828 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14829 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14831 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14832 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14839 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14857 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14884 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14952 | 56 | — | 0230-area.js |
| syncAreaBox | 15009 | 8 | — | 0230-area.js |
| setAreaOpen | 15019 | 11 | — | 0230-area.js |
| revToggled | 15032 | 11 | — | 0230-area.js |
| revFailed | 15051 | 6 | — | 0230-area.js |
| revLit | 15057 | 1 | — | 0230-area.js |
| revTo3d | 15058 | 25 | — | 0230-area.js |
| revHint | 15085 | 13 | — | 0230-area.js |
| revReady | 15100 | 7 | — | 0230-area.js |
| buildShapes | 15111 | 27 | — | 0230-area.js |
| buildShapes2d | 15138 | 1 | — | 0230-area.js |
| drawShape2d | 15141 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15152 | 19 | — | 0230-area.js |
| areaG | 15171 | 1 | — | 0230-area.js |
| areaTyped | 15175 | 1 | — | 0230-area.js |
| areaPairChanged | 15176 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15246 | 16 | — | 0230-area.js |
| findCrossings | 15266 | 34 | — | 0230-area.js |
| crossingsOver | 15303 | 12 | — | 0230-area.js |
| niceNumber | 15317 | 14 | — | 0230-area.js |
| short | 15331 | 1 | — | 0230-area.js |
| numberPart | 15333 | 4 | — | 0230-area.js |
| splitRoots | 15338 | 8 | — | 0230-area.js |
| computeArea | 15349 | 10 | — | 0230-area.js |
| areaKey | 15360 | 4 | — | 0230-area.js |
| showAreaMode | 15364 | 7 | — | 0230-area.js |
| setAreaMode | 15371 | 11 | — | 0230-area.js |
| revealArea | 15383 | 9 | — | 0230-area.js |
| computeAreaOnly | 15393 | 75 | — | 0230-area.js |
| seriesY | 15470 | 11 | — | 0230-area.js |
| drawArea | 15481 | 88 | — | 0230-area.js |
| fmtK | 15570 | 5 | — | 0230-area.js |
| revState | 15576 | 4 | — | 0230-area.js |
| revUndoable | 15580 | 12 | — | 0230-area.js |
| revRestore | 15592 | 7 | — | 0230-area.js |
| revOpen | 15600 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15619 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15620 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15622 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15627 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15639 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15642 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15656 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15690 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15697 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15705 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15725 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15735 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15739 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15794 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15796 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15934 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15961 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16042 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16186 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16218 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16231 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16247 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16248 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16250 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16262 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16275 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16282 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16286 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16297 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16503 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16520 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16686 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16704 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16707 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16731 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16751 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16758 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16783 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16796 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16862 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16976 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17011 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17024 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17054 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17076 | 1 | — | 0260-volume.js |
| shapeTo3d | 17078 | 7 | — | 0260-volume.js |
| buildVolume3d | 17085 | 143 | — | 0260-volume.js |
| volumeAuto | 17230 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17242 | 6 | — | 0260-volume.js |
| drawSphere | 17250 | 25 | — | 0260-volume.js |
| clearVolume | 17276 | 8 | — | 0260-volume.js |
| setVolumeShade | 17286 | 15 | — | 0260-volume.js |
| solidNow | 17309 | 7 | — | 0260-volume.js |
| showSolidValues | 17316 | 17 | — | 0260-volume.js |
| solidRefresh | 17334 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17339 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17346 | 30 | — | 0260-volume.js |
| volumeSetup | 17377 | 10 | — | 0260-volume.js |
| realRegion | 17397 | 10 | — | 0260-volume.js |
| findRealRegion | 17407 | 58 | — | 0260-volume.js |
| signChanges | 17466 | 9 | — | 0260-volume.js |
| polar | 17475 | 1 | — | 0260-volume.js |
| regionExpr | 17478 | 6 | — | 0260-volume.js |
| regionNumeric | 17486 | 10 | — | 0260-volume.js |
| regionDigits | 17497 | 1 | — | 0260-volume.js |
| regionExact | 17503 | 1 | — | 0260-volume.js |
| regionIntegral | 17506 | 9 | — | 0260-volume.js |
| aboutValue | 17516 | 1 | — | 0260-volume.js |
| computeVolume | 17519 | 32 | — | 0260-volume.js |
| encOffer | 17554 | 9 | — | 0260-volume.js |
| computeSurface | 17565 | 64 | — | 0260-volume.js |
| encD | 17652 | 1 | — | 0260-volume.js |
| encGrid | 17654 | 5 | — | 0260-volume.js |
| encParts | 17660 | 22 | — | 0260-volume.js |
| encEdge | 17684 | 14 | — | 0260-volume.js |
| nearSimples | 17699 | 12 | — | 0260-volume.js |
| nearSimple | 17711 | 1 | — | 0260-volume.js |
| shiftSq | 17713 | 1 | — | 0260-volume.js |
| encValues | 17715 | 1 | — | 0260-volume.js |
| encRound | 17717 | 39 | — | 0260-volume.js |
| encRect | 17758 | 33 | — | 0260-volume.js |
| encSum | 17793 | 28 | — | 0260-volume.js |
| encNumeric | 17823 | 6 | — | 0260-volume.js |
| encText | 17830 | 12 | — | 0260-volume.js |
| encExpr | 17844 | 13 | — | 0260-volume.js |
| encIntegral | 17859 | 20 | — | 0260-volume.js |
| encRegion | 17882 | 34 | — | 0260-volume.js |
| computeEnclosed | 17917 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18007 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18008 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18021 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18033 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18054 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18056 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18155 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18227 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18244 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18244 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18246 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18253 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18268 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18276 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18282 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18316 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18326 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18338 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18422 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18428 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18437 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18510 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18512 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18521 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18546 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18577 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18643 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18663 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18676 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18687 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18688 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18694 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18744 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18745 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18751 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18775 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18784 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18815 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18822 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18825 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18832 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18850 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18854 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18878 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18885 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18890 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18891 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19075 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19088 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19138 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19146 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19162 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19196 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19214 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19215 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19222 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19228 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19240 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19245 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19260 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19279 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19300 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19350 | 10 | — | 0290-3d-plot-1.js |
| labText | 19361 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19364 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19365 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19376 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19391 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19396 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19415 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19430 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19459 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19461 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19463 | 1 | — | 0290-3d-plot-1.js |
| digits | 19465 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19475 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19479 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19486 | 29 | — | 0290-3d-plot-1.js |
| digText | 19516 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19525 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19527 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19529 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19533 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19545 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19625 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19634 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19650 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19657 | 168 | — | 0290-3d-plot-1.js |
| legend3d | 19828 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19855 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19884 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19905 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19917 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19930 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19943 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20003 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20006 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20035 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20113 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20144 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20186 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20232 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20239 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20245 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20254 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20259 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20265 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20266 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20267 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20271 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20272 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20273 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20281 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20333 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20357 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20414 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20444 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20475 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20499 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20506 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20561 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20568 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20779 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20798 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20841 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20844 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20845 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20847 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20851 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20857 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20972 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21021 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21041 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21176 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21189 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21246 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21367 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21532 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21575 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21775 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21796 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21798 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21809 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21828 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21859 | 1 | — | 0310-3d-plot-3.js |
| pp | 21861 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21864 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21871 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21881 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21888 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21926 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21966 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21974 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21981 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22011 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22013 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22020 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22037 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22051 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22126 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22241 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22311 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22340 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22393 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22418 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22477 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22489 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22741 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22745 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23528 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23541 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23562 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23593 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23813 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23814 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23816 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23826 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23828 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23831 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23832 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23838 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23849 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23850 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23863 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23896 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23910 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23930 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23953 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23977 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23998 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24013 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24033 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24058 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24068 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24091 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24104 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24130 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24660 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24666 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24668 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24687 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24745 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24749 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24755 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24763 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24775 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24978 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24981 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24984 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24985 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24986 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25012 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25019 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25031 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25040 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25060 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25083 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25089 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25093 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25112 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25150 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25194 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25228 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25230 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25231 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25237 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25239 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25251 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25264 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25276 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25287 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25306 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25319 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25341 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25348 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25360 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25365 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25410 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25438 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25453 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25490 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25558 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25771 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25796 | 14 | — | 0380-user-definitions.js |
| noteNames | 25811 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25827 | 26 | — | 0380-user-definitions.js |
| renameDef | 25857 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25866 | 1 | — | 0380-user-definitions.js |
| openDefs | 25867 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26014 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26022 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26041 | 9 | — | 0390-exchange-rates.js |
| openRates | 26050 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26084 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26094 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26095 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26104 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26115 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26125 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26169 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26190 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26202 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26215 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26228 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26229 | 28 | — | 0400-history-search-selection.js |
| selKey | 26262 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26263 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26287 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26312 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26320 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26348 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26356 | 12 | — | 0400-history-search-selection.js |
| selMore | 26368 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26441 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26446 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26458 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26459 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26475 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26484 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26509 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26534 | 12 | — | 0410-memory-keys.js |
| showMemory | 26546 | 6 | — | 0410-memory-keys.js |
| memOp | 26558 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26575 | 3 | — | 0410-memory-keys.js |
| memAdd | 26578 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26628 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26645 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26655 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26661 | 5 | — | 0420-what-is-new.js |
| closeNews | 26668 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26669 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26714 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26737 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26738 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26741 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26752 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26754 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26783 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26793 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26798 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26807 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26857 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26859 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26875 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26884 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26893 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26911 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26933 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26951 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26960 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26977 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26980 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26986 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26995 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27005 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27016 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27040 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27061 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27062 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27076 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27082 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27088 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27103 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27207 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27214 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27242 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27248 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27257 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27264 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27273 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27278 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27283 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27284 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27285 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27294 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27299 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27310 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27317 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27341 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27344 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27361 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27392 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27399 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27402 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27405 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27409 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27420 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27439 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27658 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27676 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27678 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27686 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27689 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27698 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27705 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27712 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27740 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27741 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27745 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27757 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27771 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27833 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27866 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27955 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27968 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28001 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28064 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28066 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28102 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28135 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28148 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28162 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28223 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28233 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28243 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28346 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28421 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28471 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28544 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28584 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28589 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28595 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28653 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28660 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28662 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28682 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28684 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28689 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28690 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28736 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28751 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28755 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28761 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28767 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28813 | 1 | — | 0450-conversion.js |
| fuelFrom | 28814 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28817 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28836 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28838 | 5 | — | 0460-statistics-1.js |
| statNum | 28844 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28859 | 5 | — | 0460-statistics-1.js |
| statVal | 28868 | 4 | — | 0460-statistics-1.js |
| statPlain | 28880 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28891 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28903 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28915 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28928 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28935 | 4 | — | 0460-statistics-1.js |
| statMedian | 28945 | 1 | — | 0460-statistics-1.js |
| statSum | 28949 | 5 | — | 0460-statistics-1.js |
| statOne | 28955 | 17 | — | 0460-statistics-1.js |
| allSame | 28975 | 1 | — | 0460-statistics-1.js |
| statLine | 28978 | 17 | — | 0460-statistics-1.js |
| statR2 | 28997 | 10 | — | 0460-statistics-1.js |
| statModels | 29008 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29127 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29137 | 14 | — | 0460-statistics-1.js |
| slipKey | 29179 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29181 | 155 | — | 0460-statistics-1.js |
| importDecode | 29351 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29368 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29389 | 7 | — | 0460-statistics-1.js |
| importParse | 29397 | 33 | — | 0460-statistics-1.js |
| importFailText | 29430 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29441 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29456 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29531 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29555 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29561 | 2 | — | 0460-statistics-1.js |
| noteWord | 29565 | 1 | — | 0460-statistics-1.js |
| noteUses | 29567 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29581 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30257 | 9 | — | 0460-statistics-1.js |
| DISTS | 30267 | 7 | — | 0460-statistics-1.js |
| distCheck | 30276 | 7 | — | 0460-statistics-1.js |
| distPdf | 30284 | 14 | — | 0460-statistics-1.js |
| distMoments | 30319 | 7 | — | 0470-statistics-2.js |
| distRange | 30326 | 8 | — | 0470-statistics-2.js |
| distExpr | 30340 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30357 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30400 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30428 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30444 | 8 | — | 0470-statistics-2.js |
| tickNum | 30452 | 1 | — | 0470-statistics-2.js |
| binStep | 30456 | 10 | — | 0470-statistics-2.js |
| statPoly | 30467 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30488 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30490 | 1 | — | 0470-statistics-2.js |
| statsNow | 30496 | 1 | — | 0470-statistics-2.js |
| statsWith | 30503 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30515 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30538 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30552 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31290 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31672 | 1 | — | 0480-tools-1.js |
| toolMatches | 31673 | 6 | — | 0480-tools-1.js |
| toolTexts | 31684 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31697 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31706 | 4 | — | 0480-tools-1.js |
| toolMoment | 31715 | 1 | — | 0480-tools-1.js |
| toolCopy | 31716 | 1 | — | 0480-tools-1.js |
| toolKeep | 31717 | 1 | — | 0480-tools-1.js |
| toolMemo | 31719 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31720 | 1 | — | 0480-tools-1.js |
| itApi | 31721 | 8 | — | 0480-tools-1.js |
| loadCAD | 31730 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31736 | 4 | — | 0480-tools-1.js |
| cadApi | 31740 | 12 | — | 0480-tools-1.js |
| openCAD | 31752 | 4 | — | 0480-tools-1.js |
| pickCad | 31758 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31783 | 8 | — | 0480-tools-1.js |
| cadArrived | 31791 | 26 | — | 0480-tools-1.js |
| loadAR | 31818 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31821 | 4 | — | 0480-tools-1.js |
| arApi | 31827 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31834 | 3 | — | 0480-tools-1.js |
| loadTech | 31840 | 4 | — | 0480-tools-1.js |
| jsonOf | 31844 | 1 | — | 0480-tools-1.js |
| techApi | 31845 | 23 | — | 0480-tools-1.js |
| openTech | 31868 | 3 | — | 0480-tools-1.js |
| addToolLine | 31873 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31887 | 1 | — | 0480-tools-1.js |
| itKindOf | 31892 | 15 | — | 0480-tools-1.js |
| itWork | 31907 | 4 | — | 0480-tools-1.js |
| itPreview | 31912 | 8 | — | 0480-tools-1.js |
| itCommit | 31921 | 8 | — | 0480-tools-1.js |
| updateItBand | 31932 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31948 | 3 | — | 0480-tools-1.js |
| useTool | 31951 | 11 | — | 0480-tools-1.js |
| toolRow | 31962 | 5 | — | 0480-tools-1.js |
| openTools | 31967 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32033 | 2 | — | 0480-tools-1.js |
| PV | 32036 | 23 | — | 0480-tools-1.js |
| PHYS | 32061 | 144 | — | 0480-tools-1.js |
| sigDigits | 32206 | 8 | — | 0480-tools-1.js |
| sigRound | 32216 | 13 | — | 0480-tools-1.js |
| unitShow | 32230 | 1 | — | 0480-tools-1.js |
| supNum | 32231 | 1 | — | 0480-tools-1.js |
| unitDim | 32234 | 8 | — | 0480-tools-1.js |
| physValue | 32244 | 11 | — | 0480-tools-1.js |
| physParse | 32256 | 6 | — | 0480-tools-1.js |
| physSolve | 32263 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32303 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32504 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32505 | 1 | — | 0480-tools-1.js |
| prRng | 32508 | 5 | — | 0480-tools-1.js |
| prGcd | 32513 | 1 | — | 0480-tools-1.js |
| prQ | 32514 | 1 | — | 0480-tools-1.js |
| prQtext | 32515 | 1 | — | 0480-tools-1.js |
| prPoly | 32518 | 9 | — | 0480-tools-1.js |
| prMake | 32528 | 75 | — | 0480-tools-1.js |
| prSteps | 32604 | 1 | — | 0480-tools-1.js |
| prAsk | 32605 | 6 | — | 0480-tools-1.js |
| prAnswer | 32612 | 8 | — | 0480-tools-1.js |
| prParts | 32621 | 7 | — | 0480-tools-1.js |
| prJudge | 32629 | 23 | — | 0480-tools-1.js |
| prHint | 32653 | 11 | — | 0480-tools-1.js |
| prRedo | 32664 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32665 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32666 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32670 | 2 | — | 0480-tools-1.js |
| prIsIT | 32672 | 1 | — | 0480-tools-1.js |
| prSub | 32673 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32674 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32675 | 76 | — | 0480-tools-1.js |
| prAskIT | 32751 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32777 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32789 | 18 | — | 0480-tools-1.js |
| prHintIT | 32808 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32836 | 32 | — | 0480-tools-1.js |
| itGoName | 32984 | 6 | — | 0490-tools-2.js |
| itGo | 32990 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32995 | 23 | — | 0490-tools-2.js |
| openITIndex | 33018 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33032 | 13 | — | 0490-tools-2.js |
| prPrint | 33045 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33055 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33165 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33249 | 1 | — | 0490-tools-2.js |
| cardOf | 33258 | 1 | — | 0490-tools-2.js |
| levelName | 33259 | 1 | — | 0490-tools-2.js |
| openLearn | 33260 | 30 | — | 0490-tools-2.js |
| cardGraph | 33291 | 34 | — | 0490-tools-2.js |
| cardExample | 33329 | 18 | — | 0490-tools-2.js |
| cardSection | 33347 | 1 | — | 0490-tools-2.js |
| symLearned | 33364 | 1 | — | 0490-tools-2.js |
| symDictInto | 33365 | 26 | — | 0490-tools-2.js |
| symExample | 33395 | 7 | — | 0490-tools-2.js |
| symSlider | 33403 | 25 | — | 0490-tools-2.js |
| openSymCard | 33429 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33456 | 33 | — | 0490-tools-2.js |
| openCard | 33490 | 34 | — | 0490-tools-2.js |
| autoArgs | 33525 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33535 | 27 | — | 0490-tools-2.js |
| keyWhere | 33566 | 8 | — | 0490-tools-2.js |
| howShown | 33574 | 1 | — | 0490-tools-2.js |
| howGo | 33575 | 1 | — | 0490-tools-2.js |
| howRow | 33576 | 9 | — | 0490-tools-2.js |
| cardForLine | 33586 | 24 | — | 0490-tools-2.js |
| cardKeys | 33611 | 1 | — | 0490-tools-2.js |
| cardHow | 33616 | 7 | — | 0490-tools-2.js |
| lsE | 33624 | 1 | — | 0490-tools-2.js |
| lsS | 33625 | 1 | — | 0490-tools-2.js |
| lessonFill | 33636 | 10 | — | 0490-tools-2.js |
| prHow | 33647 | 1 | — | 0490-tools-2.js |
| unitSheet | 33650 | 10 | — | 0490-tools-2.js |
| newestLine | 33663 | 1 | — | 0490-tools-2.js |
| openToolId | 33664 | 1 | — | 0490-tools-2.js |
| open3dTry | 33665 | 7 | — | 0490-tools-2.js |
| needLine | 33672 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33673 | 36 | — | 0490-tools-2.js |
| openAppCard | 33709 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33728 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33733 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33741 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33753 | 8 | — | 0500-lists.js |
| openLists | 33761 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33771 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33837 | 2 | — | 0510-result-actions.js |
| copyActs | 33839 | 1 | — | 0510-result-actions.js |
| valueSheet | 33840 | 6 | — | 0510-result-actions.js |
| resultSheet | 33854 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33867 | 7 | — | 0510-result-actions.js |
| keepResult | 33881 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34054 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34259 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34296 | 10 | — | 0520-settings.js |
| fitBar | 34312 | 8 | — | 0520-settings.js |
| fitEntry | 34330 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34346 | 10 | — | 0520-settings.js |
| precisionSheet | 34357 | 14 | — | 0520-settings.js |
| cycle | 34371 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34397 | 5 | — | 0530-about.js |
| shareApp | 34403 | 6 | — | 0530-about.js |
| sendFeedback | 34411 | 9 | — | 0530-about.js |
| openAbout | 34420 | 51 | — | 0530-about.js |
| loadLicenses | 34472 | 10 | — | 0530-about.js |
| openLicenses | 34482 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34512 | 1 | — | 0540-pro.js |
| proPrompt | 34518 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34555 | 5 | — | 0540-pro.js |
| openTerms | 34563 | 1 | — | 0540-pro.js |
| cautionLine | 34569 | 4 | — | 0540-pro.js |
| joinSentences | 34574 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34579 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34591 | 1 | — | 0540-pro.js |
| PRO_LINE | 34593 | 24 | — | 0540-pro.js |
| PRO_INFO | 34618 | 32 | — | 0540-pro.js |
| proFeatures | 34654 | 7 | — | 0540-pro.js |
| proIco | 34684 | 6 | — | 0540-pro.js |
| freeFeatures | 34691 | 6 | — | 0540-pro.js |
| openPro | 34697 | 7 | — | 0540-pro.js |
| proStrip | 34708 | 18 | — | 0540-pro.js |
| fillPro | 34726 | 78 | — | 0540-pro.js |
| buyPro | 34804 | 4 | — | 0540-pro.js |
| restorePro | 34808 | 5 | — | 0540-pro.js |
| proChanged | 34814 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34830 | 30 | — | 0550-export.js |
| plainNumber | 34865 | 4 | — | 0550-export.js |
| clearHistImport | 34877 | 4 | histImport | 0550-export.js |
| importHistory | 34881 | 6 | histImport | 0550-export.js |
| csvContext | 34902 | 6 | — | 0550-export.js |
| readContext | 34908 | 13 | — | 0550-export.js |
| mapSnapshot | 34921 | 1 | — | 0550-export.js |
| fitFormOk | 34926 | 1 | — | 0550-export.js |
| histArith | 34932 | 28 | — | 0550-export.js |
| histValueOk | 34960 | 1 | — | 0550-export.js |
| histDec | 34968 | 1 | — | 0550-export.js |
| histKindCell | 34976 | 1 | — | 0550-export.js |
| histValueCell | 34983 | 1 | — | 0550-export.js |
| histSolFits | 34986 | 9 | — | 0550-export.js |
| histValueFits | 34998 | 21 | — | 0550-export.js |
| histToolFromFile | 35023 | 15 | — | 0550-export.js |
| histKeyExpr | 35039 | 1 | — | 0550-export.js |
| histFromComma | 35041 | 7 | — | 0550-export.js |
| histFromFile | 35052 | 6 | — | 0550-export.js |
| histExprFromFile | 35061 | 4 | — | 0550-export.js |
| histMinute | 35067 | 1 | — | 0550-export.js |
| histFileSame | 35080 | 23 | — | 0550-export.js |
| histAnswerKey | 35106 | 6 | — | 0550-export.js |
| histSameLine | 35115 | 2 | — | 0550-export.js |
| renumberRead | 35121 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35136 | 6 | — | 0550-export.js |
| parseHistoryFile | 35143 | 91 | — | 0550-export.js |
| histCsvKey | 35259 | 1 | — | 0550-export.js |
| readHistoryFile | 35268 | 85 | histPinned | 0550-export.js |
| historyFileText | 35357 | 1 | — | 0550-export.js |
| exportHistory | 35360 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35391 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35396 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35404 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35414 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35420 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35429 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35447 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35477 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35500 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35507 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35542 | 7 | — | 0570-back-pause.js |
| resetKeys | 35553 | 5 | — | 0570-back-pause.js |
| resetSheet | 35558 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35583 | 12 | — | 0570-back-pause.js |
| undoReady | 35597 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35601 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35603 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35606 | 7 | — | 0570-back-pause.js |
| resetAll | 35613 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35643 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35652 | 23 | — | 0570-back-pause.js |
| defsOf | 35675 | 1 | — | 0570-back-pause.js |
| namesGone | 35677 | 10 | — | 0570-back-pause.js |
| putBackLater | 35690 | 7 | — | 0570-back-pause.js |
| lostSheet | 35699 | 10 | — | 0570-back-pause.js |
| resetUndo | 35709 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35770 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35779 | 4 | — | 0570-back-pause.js |
| plainObj | 35783 | 1 | — | 0570-back-pause.js |
| keptInner | 35785 | 1 | — | 0570-back-pause.js |
| nameOk | 35787 | 1 | — | 0570-back-pause.js |
| textOk | 35788 | 1 | — | 0570-back-pause.js |
| defVarOk | 35789 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35790 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35793 | 2 | — | 0570-back-pause.js |
| backupValue | 35796 | 56 | — | 0570-back-pause.js |
| backupCheck | 35855 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35904 | 4 | — | 0570-back-pause.js |
| utf8Size | 35929 | 10 | — | 0570-back-pause.js |
| megabytes | 35939 | 1 | — | 0570-back-pause.js |
| groupedInt | 35940 | 1 | — | 0570-back-pause.js |
| backupOver | 35942 | 35 | — | 0570-back-pause.js |
| backupData | 35978 | 24 | — | 0570-back-pause.js |
| backupExport | 36002 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36039 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36053 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36071 | 13 | — | 0570-back-pause.js |
| backupArrived | 36085 | 7 | — | 0570-back-pause.js |
| backupSheet | 36093 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36123 | 1 | — | 0570-back-pause.js |
| defineEach | 36125 | 12 | — | 0570-back-pause.js |
| backupApply | 36137 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36188 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36189 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36222 | 3 | — | 0580-boot.js |
| activeSkin | 36225 | 1 | — | 0580-boot.js |
| skinFace | 36227 | 6 | — | 0580-boot.js |
| openSettingAt | 36234 | 8 | — | 0580-boot.js |
| openThemes | 36243 | 5 | — | 0580-boot.js |
| closeSkinTip | 36253 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36254 | 21 | skinTip | 0580-boot.js |
| tellBars | 36278 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36288 | 7 | — | 0580-boot.js |
| addKeyHint | 36296 | 4 | — | 0580-boot.js |
| syncKeyHints | 36300 | 6 | — | 0580-boot.js |
| fitKeyHints | 36308 | 13 | — | 0580-boot.js |
| applyTheme | 36322 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36353 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36377 | 20 | — | 0580-boot.js |
| chooseLanguage | 36400 | 5 | — | 0580-boot.js |
| langAutoLabel | 36406 | 5 | — | 0580-boot.js |
| langAutoNote | 36411 | 1 | — | 0580-boot.js |
| setLanguage | 36412 | 25 | — | 0580-boot.js |
| boot | 36461 | 28 | — | 0580-boot.js |
| startupMark | 36494 | 8 | — | 0580-boot.js |
| startEngine | 36502 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
