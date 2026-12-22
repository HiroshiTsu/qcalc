# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,557、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22748 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30555 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29584 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24133 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22492 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5159 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27442 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25561 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34052 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16304 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13418 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24778 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21578 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32301 | 193 | tools | 0480-tools-1.js |
| openWhole | 8883 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18897 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20571 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31293 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19662 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16527 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21370 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29184 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11202 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25870 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32059 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17092 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16049 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15803 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14098 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21044 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11364 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27676 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10635 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26043 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8019 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26171 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29457 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12275 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36185 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5136 | 3 | 2 | commit, commitWork |
| stopping | 5136 | 3 | 2 | commit, commitWork |
| skinTip | 36250 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5136 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11735 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12275 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34872 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26886 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34385 | 3 | 1 | startEngine |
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
| usesName | 10919 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10921 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10924 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10931 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10943 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10944 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10946 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10955 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10958 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10969 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10970 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10987 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11003 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11018 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11032 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11033 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11035 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11082 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11100 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11108 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11129 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11130 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11141 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11154 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11188 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11202 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11356 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11365 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11383 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11392 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11413 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11419 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11440 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11446 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11456 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11471 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11503 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11508 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11547 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11576 | 17 | — | 0150-a-line-of-the.js |
| panel | 11595 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11640 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11707 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11715 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11736 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11741 | 14 | — | 0160-examples.js |
| runStarter | 11755 | 6 | nextOpts | 0160-examples.js |
| useExample | 11905 | 5 | — | 0160-examples.js |
| openExamples | 11910 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11944 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11979 | 7 | — | 0170-catalogs.js |
| catName | 12023 | 1 | — | 0170-catalogs.js |
| openCatalog | 12142 | 73 | — | 0170-catalogs.js |
| catalogRow | 12215 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12248 | 11 | — | 0170-catalogs.js |
| useItem | 12259 | 5 | — | 0170-catalogs.js |
| unitText | 12301 | 5 | — | 0170-catalogs.js |
| loadSugData | 12306 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12313 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12341 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12357 | 15 | — | 0170-catalogs.js |
| unitsIn | 12374 | 14 | — | 0170-catalogs.js |
| unitNote | 12388 | 1 | — | 0170-catalogs.js |
| conversionChips | 12390 | 13 | — | 0170-catalogs.js |
| nameChips | 12405 | 40 | — | 0170-catalogs.js |
| unitCategory | 12446 | 4 | — | 0170-catalogs.js |
| showSuggest | 12450 | 11 | — | 0170-catalogs.js |
| applySuggest | 12462 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12483 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12525 | 62 | — | 0170-catalogs.js |
| argContext | 12592 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12610 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12646 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12674 | 1 | — | 0180-plot.js |
| topParts | 12676 | 12 | — | 0180-plot.js |
| topEquals | 12689 | 9 | — | 0180-plot.js |
| lineItems | 12701 | 28 | — | 0180-plot.js |
| equal2dKey | 12733 | 1 | — | 0180-plot.js |
| equal2dFor | 12734 | 9 | — | 0180-plot.js |
| plotItems | 12743 | 7 | — | 0180-plot.js |
| itemDefines | 12753 | 1 | — | 0180-plot.js |
| boxKind | 12767 | 1 | — | 0180-plot.js |
| tRange | 12769 | 1 | — | 0180-plot.js |
| sampleCurve | 12771 | 27 | — | 0180-plot.js |
| marchCells | 12800 | 48 | — | 0180-plot.js |
| gridAxis | 12848 | 1 | — | 0180-plot.js |
| computeImplicit | 12850 | 50 | — | 0180-plot.js |
| implicitWindow | 12901 | 8 | — | 0180-plot.js |
| shownExpr | 12912 | 1 | — | 0180-plot.js |
| setItems | 12913 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12954 | 1 | — | 0190-sliders.js |
| sliderLetters | 12956 | 13 | — | 0190-sliders.js |
| withSliders | 12970 | 4 | — | 0190-sliders.js |
| sliderOf | 12977 | 9 | — | 0190-sliders.js |
| sliderSet | 12986 | 5 | — | 0190-sliders.js |
| sliderValues | 12991 | 5 | — | 0190-sliders.js |
| sliderShown | 12996 | 1 | — | 0190-sliders.js |
| sliderBox | 12999 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13125 | 22 | — | 0190-sliders.js |
| sliderGif | 13149 | 39 | — | 0190-sliders.js |
| frameWithBand | 13189 | 12 | — | 0190-sliders.js |
| closedCurve | 13203 | 6 | — | 0190-sliders.js |
| selfCrossings | 13215 | 35 | — | 0190-sliders.js |
| crossesItself | 13250 | 38 | — | 0190-sliders.js |
| overlapShare | 13291 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13327 | 1 | — | 0190-sliders.js |
| curveValue | 13328 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13344 | 23 | — | 0190-sliders.js |
| computeCurves | 13367 | 12 | — | 0190-sliders.js |
| curvesBox | 13380 | 8 | — | 0190-sliders.js |
| drawCurves | 13388 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13408 | 10 | — | 0190-sliders.js |
| openPlot | 13418 | 200 | — | 0190-sliders.js |
| openPlotWith | 13626 | 30 | — | 0190-sliders.js |
| askEngine | 13662 | 4 | — | 0190-sliders.js |
| numValue | 13670 | 4 | — | 0190-sliders.js |
| exactText | 13675 | 4 | — | 0190-sliders.js |
| applyPending | 13680 | 45 | — | 0190-sliders.js |
| compute | 13725 | 92 | — | 0190-sliders.js |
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
| areaPairChanged | 15186 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15253 | 16 | — | 0230-area.js |
| findCrossings | 15273 | 34 | — | 0230-area.js |
| crossingsOver | 15310 | 12 | — | 0230-area.js |
| niceNumber | 15324 | 14 | — | 0230-area.js |
| short | 15338 | 1 | — | 0230-area.js |
| numberPart | 15340 | 4 | — | 0230-area.js |
| splitRoots | 15345 | 8 | — | 0230-area.js |
| computeArea | 15356 | 10 | — | 0230-area.js |
| areaKey | 15367 | 4 | — | 0230-area.js |
| showAreaMode | 15371 | 7 | — | 0230-area.js |
| setAreaMode | 15378 | 11 | — | 0230-area.js |
| revealArea | 15390 | 9 | — | 0230-area.js |
| computeAreaOnly | 15400 | 75 | — | 0230-area.js |
| seriesY | 15477 | 11 | — | 0230-area.js |
| drawArea | 15488 | 88 | — | 0230-area.js |
| fmtK | 15577 | 5 | — | 0230-area.js |
| revState | 15583 | 4 | — | 0230-area.js |
| revUndoable | 15587 | 12 | — | 0230-area.js |
| revRestore | 15599 | 7 | — | 0230-area.js |
| revOpen | 15607 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15626 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15627 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15629 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15634 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15646 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15649 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15663 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15697 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15704 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15712 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15732 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15742 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15746 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15801 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15803 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15941 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15968 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16049 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16193 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16225 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16238 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16254 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16255 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16257 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16269 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16282 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16289 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16293 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16304 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16510 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16527 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16693 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16711 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16714 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16738 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16758 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16765 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16790 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16803 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16869 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16983 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17018 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17031 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17061 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17083 | 1 | — | 0260-volume.js |
| shapeTo3d | 17085 | 7 | — | 0260-volume.js |
| buildVolume3d | 17092 | 143 | — | 0260-volume.js |
| volumeAuto | 17237 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17249 | 6 | — | 0260-volume.js |
| drawSphere | 17257 | 25 | — | 0260-volume.js |
| clearVolume | 17283 | 8 | — | 0260-volume.js |
| setVolumeShade | 17293 | 15 | — | 0260-volume.js |
| solidNow | 17316 | 7 | — | 0260-volume.js |
| showSolidValues | 17323 | 17 | — | 0260-volume.js |
| solidRefresh | 17341 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17346 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17353 | 30 | — | 0260-volume.js |
| volumeSetup | 17384 | 10 | — | 0260-volume.js |
| realRegion | 17404 | 10 | — | 0260-volume.js |
| findRealRegion | 17414 | 58 | — | 0260-volume.js |
| signChanges | 17473 | 9 | — | 0260-volume.js |
| polar | 17482 | 1 | — | 0260-volume.js |
| regionExpr | 17485 | 6 | — | 0260-volume.js |
| regionNumeric | 17493 | 10 | — | 0260-volume.js |
| regionDigits | 17504 | 1 | — | 0260-volume.js |
| regionExact | 17510 | 1 | — | 0260-volume.js |
| regionIntegral | 17513 | 9 | — | 0260-volume.js |
| aboutValue | 17523 | 1 | — | 0260-volume.js |
| computeVolume | 17526 | 32 | — | 0260-volume.js |
| encOffer | 17561 | 9 | — | 0260-volume.js |
| computeSurface | 17572 | 64 | — | 0260-volume.js |
| encD | 17659 | 1 | — | 0260-volume.js |
| encGrid | 17661 | 5 | — | 0260-volume.js |
| encParts | 17667 | 22 | — | 0260-volume.js |
| encEdge | 17691 | 14 | — | 0260-volume.js |
| nearSimples | 17706 | 12 | — | 0260-volume.js |
| nearSimple | 17718 | 1 | — | 0260-volume.js |
| shiftSq | 17720 | 1 | — | 0260-volume.js |
| encValues | 17722 | 1 | — | 0260-volume.js |
| encRound | 17724 | 39 | — | 0260-volume.js |
| encRect | 17765 | 33 | — | 0260-volume.js |
| encSum | 17800 | 28 | — | 0260-volume.js |
| encNumeric | 17830 | 6 | — | 0260-volume.js |
| encText | 17837 | 12 | — | 0260-volume.js |
| encExpr | 17851 | 13 | — | 0260-volume.js |
| encIntegral | 17866 | 20 | — | 0260-volume.js |
| encRegion | 17889 | 34 | — | 0260-volume.js |
| computeEnclosed | 17924 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18014 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18015 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18028 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18040 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18061 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18063 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18162 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18234 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18251 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18251 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18253 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18260 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18275 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18283 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18289 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18323 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18333 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18345 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18429 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18435 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18444 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18517 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18519 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18528 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18553 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18584 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18650 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18670 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18683 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18694 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18695 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18701 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18751 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18752 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18758 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18782 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18791 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18822 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18829 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18832 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18839 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18857 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18861 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18884 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18891 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18896 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18897 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19080 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19093 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19143 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19151 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19167 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19201 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19219 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19220 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19227 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19233 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19245 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19250 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19265 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19284 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19305 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19355 | 10 | — | 0290-3d-plot-1.js |
| labText | 19366 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19369 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19370 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19381 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19396 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19401 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19420 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19435 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19464 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19466 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19468 | 1 | — | 0290-3d-plot-1.js |
| digits | 19470 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19480 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19484 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19491 | 29 | — | 0290-3d-plot-1.js |
| digText | 19521 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19530 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19532 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19534 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19538 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19550 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19630 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19639 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19655 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19662 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19831 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19858 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19887 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19908 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19920 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19933 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19946 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20006 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20009 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20038 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20116 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20147 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20189 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20235 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20242 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20248 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20257 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20262 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20268 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20269 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20270 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20274 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20275 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20276 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20284 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20336 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20360 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20417 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20447 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20478 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20502 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20509 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20564 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20571 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20782 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20801 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20844 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20847 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20848 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20850 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20854 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20860 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20975 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21024 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21044 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21179 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21192 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21249 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21370 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21535 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21578 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21778 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21799 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21801 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21812 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21831 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21862 | 1 | — | 0310-3d-plot-3.js |
| pp | 21864 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21867 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21874 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21884 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21891 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21929 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21969 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21977 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21984 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22014 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22016 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22023 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22040 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22054 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22129 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22244 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22314 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22343 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22396 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22421 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22480 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22492 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22744 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22748 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23531 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23544 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23565 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23596 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23816 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23817 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23819 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23828 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23829 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23831 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23835 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23841 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23852 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23853 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23866 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23899 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23913 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23933 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23956 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23980 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24001 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24016 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24036 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24061 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24071 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24094 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24107 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24133 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24663 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24669 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24671 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24690 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24748 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24752 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24758 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24766 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24778 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24981 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24984 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24987 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24988 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24989 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25015 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25022 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25034 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25043 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25063 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25086 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25092 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25096 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25115 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25153 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25197 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25231 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25233 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25234 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25240 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25242 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25254 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25267 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25279 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25290 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25309 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25322 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25344 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25351 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25363 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25368 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25413 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25441 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25456 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25493 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25561 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25774 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25799 | 14 | — | 0380-user-definitions.js |
| noteNames | 25814 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25830 | 26 | — | 0380-user-definitions.js |
| renameDef | 25860 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25869 | 1 | — | 0380-user-definitions.js |
| openDefs | 25870 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26017 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26025 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26044 | 9 | — | 0390-exchange-rates.js |
| openRates | 26053 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26087 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26097 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26098 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26107 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26118 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26128 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26172 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26193 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26205 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26218 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26231 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26232 | 28 | — | 0400-history-search-selection.js |
| selKey | 26265 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26266 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26290 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26315 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26323 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26351 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26359 | 12 | — | 0400-history-search-selection.js |
| selMore | 26371 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26444 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26449 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26461 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26462 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26478 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26487 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26512 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26537 | 12 | — | 0410-memory-keys.js |
| showMemory | 26549 | 6 | — | 0410-memory-keys.js |
| memOp | 26561 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26578 | 3 | — | 0410-memory-keys.js |
| memAdd | 26581 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26631 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26648 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26658 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26664 | 5 | — | 0420-what-is-new.js |
| closeNews | 26671 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26672 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26717 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26740 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26741 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26744 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26755 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26757 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26786 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26796 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26801 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26810 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26860 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26862 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26878 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26887 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26896 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26914 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26936 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26954 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26963 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26980 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26983 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26989 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26998 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27008 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27019 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27043 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27064 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27065 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27079 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27085 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27091 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27106 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27210 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27217 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27245 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27251 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27260 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27267 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27276 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27281 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27286 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27287 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27288 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27297 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27302 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27313 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27320 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27344 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27347 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27364 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27395 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27402 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27405 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27408 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27412 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27423 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27442 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27661 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27679 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27681 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27689 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27692 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27701 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27708 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27715 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27743 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27744 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27748 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27760 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27774 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27836 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27869 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27958 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27971 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28004 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28067 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28069 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28105 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28134 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28138 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28151 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28161 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28165 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28226 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28236 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28246 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28349 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28424 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28474 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28547 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28587 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28592 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28598 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28656 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28663 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28665 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28685 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28687 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28689 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28692 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28693 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28739 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28754 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28758 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28764 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28770 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28816 | 1 | — | 0450-conversion.js |
| fuelFrom | 28817 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28820 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28839 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28841 | 5 | — | 0460-statistics-1.js |
| statNum | 28847 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28862 | 5 | — | 0460-statistics-1.js |
| statVal | 28871 | 4 | — | 0460-statistics-1.js |
| statPlain | 28883 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28894 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28906 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28918 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28931 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28938 | 4 | — | 0460-statistics-1.js |
| statMedian | 28948 | 1 | — | 0460-statistics-1.js |
| statSum | 28952 | 5 | — | 0460-statistics-1.js |
| statOne | 28958 | 17 | — | 0460-statistics-1.js |
| allSame | 28978 | 1 | — | 0460-statistics-1.js |
| statLine | 28981 | 17 | — | 0460-statistics-1.js |
| statR2 | 29000 | 10 | — | 0460-statistics-1.js |
| statModels | 29011 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29130 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29140 | 14 | — | 0460-statistics-1.js |
| slipKey | 29182 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29184 | 155 | — | 0460-statistics-1.js |
| importDecode | 29354 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29371 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29392 | 7 | — | 0460-statistics-1.js |
| importParse | 29400 | 33 | — | 0460-statistics-1.js |
| importFailText | 29433 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29444 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29459 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29534 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29558 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29564 | 2 | — | 0460-statistics-1.js |
| noteWord | 29568 | 1 | — | 0460-statistics-1.js |
| noteUses | 29570 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29584 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30260 | 9 | — | 0460-statistics-1.js |
| DISTS | 30270 | 7 | — | 0460-statistics-1.js |
| distCheck | 30279 | 7 | — | 0460-statistics-1.js |
| distPdf | 30287 | 14 | — | 0460-statistics-1.js |
| distMoments | 30322 | 7 | — | 0470-statistics-2.js |
| distRange | 30329 | 8 | — | 0470-statistics-2.js |
| distExpr | 30343 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30360 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30403 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30431 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30447 | 8 | — | 0470-statistics-2.js |
| tickNum | 30455 | 1 | — | 0470-statistics-2.js |
| binStep | 30459 | 10 | — | 0470-statistics-2.js |
| statPoly | 30470 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30491 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30493 | 1 | — | 0470-statistics-2.js |
| statsNow | 30499 | 1 | — | 0470-statistics-2.js |
| statsWith | 30506 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30518 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30541 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30555 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31293 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31670 | 1 | — | 0480-tools-1.js |
| toolMatches | 31671 | 6 | — | 0480-tools-1.js |
| toolTexts | 31682 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31695 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31704 | 4 | — | 0480-tools-1.js |
| toolMoment | 31713 | 1 | — | 0480-tools-1.js |
| toolCopy | 31714 | 1 | — | 0480-tools-1.js |
| toolKeep | 31715 | 1 | — | 0480-tools-1.js |
| toolMemo | 31717 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31718 | 1 | — | 0480-tools-1.js |
| itApi | 31719 | 8 | — | 0480-tools-1.js |
| loadCAD | 31728 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31734 | 4 | — | 0480-tools-1.js |
| cadApi | 31738 | 12 | — | 0480-tools-1.js |
| openCAD | 31750 | 4 | — | 0480-tools-1.js |
| pickCad | 31756 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31781 | 8 | — | 0480-tools-1.js |
| cadArrived | 31789 | 26 | — | 0480-tools-1.js |
| loadAR | 31816 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31819 | 4 | — | 0480-tools-1.js |
| arApi | 31825 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31832 | 3 | — | 0480-tools-1.js |
| loadTech | 31838 | 4 | — | 0480-tools-1.js |
| jsonOf | 31842 | 1 | — | 0480-tools-1.js |
| techApi | 31843 | 23 | — | 0480-tools-1.js |
| openTech | 31866 | 3 | — | 0480-tools-1.js |
| addToolLine | 31871 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31885 | 1 | — | 0480-tools-1.js |
| itKindOf | 31890 | 15 | — | 0480-tools-1.js |
| itWork | 31905 | 4 | — | 0480-tools-1.js |
| itPreview | 31910 | 8 | — | 0480-tools-1.js |
| itCommit | 31919 | 8 | — | 0480-tools-1.js |
| updateItBand | 31930 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31946 | 3 | — | 0480-tools-1.js |
| useTool | 31949 | 11 | — | 0480-tools-1.js |
| toolRow | 31960 | 5 | — | 0480-tools-1.js |
| openTools | 31965 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32031 | 2 | — | 0480-tools-1.js |
| PV | 32034 | 23 | — | 0480-tools-1.js |
| PHYS | 32059 | 144 | — | 0480-tools-1.js |
| sigDigits | 32204 | 8 | — | 0480-tools-1.js |
| sigRound | 32214 | 13 | — | 0480-tools-1.js |
| unitShow | 32228 | 1 | — | 0480-tools-1.js |
| supNum | 32229 | 1 | — | 0480-tools-1.js |
| unitDim | 32232 | 8 | — | 0480-tools-1.js |
| physValue | 32242 | 11 | — | 0480-tools-1.js |
| physParse | 32254 | 6 | — | 0480-tools-1.js |
| physSolve | 32261 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32301 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32502 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32503 | 1 | — | 0480-tools-1.js |
| prRng | 32506 | 5 | — | 0480-tools-1.js |
| prGcd | 32511 | 1 | — | 0480-tools-1.js |
| prQ | 32512 | 1 | — | 0480-tools-1.js |
| prQtext | 32513 | 1 | — | 0480-tools-1.js |
| prPoly | 32516 | 9 | — | 0480-tools-1.js |
| prMake | 32526 | 75 | — | 0480-tools-1.js |
| prSteps | 32602 | 1 | — | 0480-tools-1.js |
| prAsk | 32603 | 6 | — | 0480-tools-1.js |
| prAnswer | 32610 | 8 | — | 0480-tools-1.js |
| prParts | 32619 | 7 | — | 0480-tools-1.js |
| prJudge | 32627 | 23 | — | 0480-tools-1.js |
| prHint | 32651 | 11 | — | 0480-tools-1.js |
| prRedo | 32662 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32663 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32664 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32668 | 2 | — | 0480-tools-1.js |
| prIsIT | 32670 | 1 | — | 0480-tools-1.js |
| prSub | 32671 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32672 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32673 | 76 | — | 0480-tools-1.js |
| prAskIT | 32749 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32775 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32787 | 18 | — | 0480-tools-1.js |
| prHintIT | 32806 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32834 | 32 | — | 0480-tools-1.js |
| itGoName | 32982 | 6 | — | 0490-tools-2.js |
| itGo | 32988 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32993 | 23 | — | 0490-tools-2.js |
| openITIndex | 33016 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33030 | 13 | — | 0490-tools-2.js |
| prPrint | 33043 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33053 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33163 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33247 | 1 | — | 0490-tools-2.js |
| cardOf | 33256 | 1 | — | 0490-tools-2.js |
| levelName | 33257 | 1 | — | 0490-tools-2.js |
| openLearn | 33258 | 30 | — | 0490-tools-2.js |
| cardGraph | 33289 | 34 | — | 0490-tools-2.js |
| cardExample | 33327 | 18 | — | 0490-tools-2.js |
| cardSection | 33345 | 1 | — | 0490-tools-2.js |
| symLearned | 33362 | 1 | — | 0490-tools-2.js |
| symDictInto | 33363 | 26 | — | 0490-tools-2.js |
| symExample | 33393 | 7 | — | 0490-tools-2.js |
| symSlider | 33401 | 25 | — | 0490-tools-2.js |
| openSymCard | 33427 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33454 | 33 | — | 0490-tools-2.js |
| openCard | 33488 | 34 | — | 0490-tools-2.js |
| autoArgs | 33523 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33533 | 27 | — | 0490-tools-2.js |
| keyWhere | 33564 | 8 | — | 0490-tools-2.js |
| howShown | 33572 | 1 | — | 0490-tools-2.js |
| howGo | 33573 | 1 | — | 0490-tools-2.js |
| howRow | 33574 | 9 | — | 0490-tools-2.js |
| cardForLine | 33584 | 24 | — | 0490-tools-2.js |
| cardKeys | 33609 | 1 | — | 0490-tools-2.js |
| cardHow | 33614 | 7 | — | 0490-tools-2.js |
| lsE | 33622 | 1 | — | 0490-tools-2.js |
| lsS | 33623 | 1 | — | 0490-tools-2.js |
| lessonFill | 33634 | 10 | — | 0490-tools-2.js |
| prHow | 33645 | 1 | — | 0490-tools-2.js |
| unitSheet | 33648 | 10 | — | 0490-tools-2.js |
| newestLine | 33661 | 1 | — | 0490-tools-2.js |
| openToolId | 33662 | 1 | — | 0490-tools-2.js |
| open3dTry | 33663 | 7 | — | 0490-tools-2.js |
| needLine | 33670 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33671 | 36 | — | 0490-tools-2.js |
| openAppCard | 33707 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33726 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33731 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33739 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33751 | 8 | — | 0500-lists.js |
| openLists | 33759 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33769 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33835 | 2 | — | 0510-result-actions.js |
| copyActs | 33837 | 1 | — | 0510-result-actions.js |
| valueSheet | 33838 | 6 | — | 0510-result-actions.js |
| resultSheet | 33852 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33865 | 7 | — | 0510-result-actions.js |
| keepResult | 33879 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34052 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34257 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34294 | 10 | — | 0520-settings.js |
| fitBar | 34310 | 8 | — | 0520-settings.js |
| fitEntry | 34328 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34344 | 10 | — | 0520-settings.js |
| precisionSheet | 34355 | 14 | — | 0520-settings.js |
| cycle | 34369 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34395 | 5 | — | 0530-about.js |
| shareApp | 34401 | 6 | — | 0530-about.js |
| sendFeedback | 34409 | 9 | — | 0530-about.js |
| openAbout | 34418 | 51 | — | 0530-about.js |
| loadLicenses | 34470 | 10 | — | 0530-about.js |
| openLicenses | 34480 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34510 | 1 | — | 0540-pro.js |
| proPrompt | 34516 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34553 | 5 | — | 0540-pro.js |
| openTerms | 34561 | 1 | — | 0540-pro.js |
| cautionLine | 34567 | 4 | — | 0540-pro.js |
| joinSentences | 34572 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34577 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34589 | 1 | — | 0540-pro.js |
| PRO_LINE | 34591 | 24 | — | 0540-pro.js |
| PRO_INFO | 34616 | 32 | — | 0540-pro.js |
| proFeatures | 34652 | 7 | — | 0540-pro.js |
| proIco | 34682 | 6 | — | 0540-pro.js |
| freeFeatures | 34689 | 6 | — | 0540-pro.js |
| openPro | 34695 | 7 | — | 0540-pro.js |
| proStrip | 34706 | 18 | — | 0540-pro.js |
| fillPro | 34724 | 78 | — | 0540-pro.js |
| buyPro | 34802 | 4 | — | 0540-pro.js |
| restorePro | 34806 | 5 | — | 0540-pro.js |
| proChanged | 34812 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34828 | 30 | — | 0550-export.js |
| plainNumber | 34863 | 4 | — | 0550-export.js |
| clearHistImport | 34875 | 4 | histImport | 0550-export.js |
| importHistory | 34879 | 6 | histImport | 0550-export.js |
| csvContext | 34900 | 6 | — | 0550-export.js |
| readContext | 34906 | 13 | — | 0550-export.js |
| mapSnapshot | 34919 | 1 | — | 0550-export.js |
| fitFormOk | 34924 | 1 | — | 0550-export.js |
| histArith | 34930 | 28 | — | 0550-export.js |
| histValueOk | 34958 | 1 | — | 0550-export.js |
| histDec | 34966 | 1 | — | 0550-export.js |
| histKindCell | 34974 | 1 | — | 0550-export.js |
| histValueCell | 34981 | 1 | — | 0550-export.js |
| histSolFits | 34984 | 9 | — | 0550-export.js |
| histValueFits | 34996 | 21 | — | 0550-export.js |
| histToolFromFile | 35021 | 15 | — | 0550-export.js |
| histKeyExpr | 35037 | 1 | — | 0550-export.js |
| histFromComma | 35039 | 7 | — | 0550-export.js |
| histFromFile | 35050 | 6 | — | 0550-export.js |
| histExprFromFile | 35059 | 4 | — | 0550-export.js |
| histMinute | 35065 | 1 | — | 0550-export.js |
| histFileSame | 35078 | 23 | — | 0550-export.js |
| histAnswerKey | 35104 | 6 | — | 0550-export.js |
| histSameLine | 35113 | 2 | — | 0550-export.js |
| renumberRead | 35119 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35134 | 6 | — | 0550-export.js |
| parseHistoryFile | 35141 | 91 | — | 0550-export.js |
| histCsvKey | 35257 | 1 | — | 0550-export.js |
| readHistoryFile | 35266 | 85 | histPinned | 0550-export.js |
| historyFileText | 35355 | 1 | — | 0550-export.js |
| exportHistory | 35358 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35389 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35394 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35402 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35412 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35418 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35427 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35445 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35475 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35498 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35505 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35540 | 7 | — | 0570-back-pause.js |
| resetKeys | 35551 | 5 | — | 0570-back-pause.js |
| resetSheet | 35556 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35581 | 12 | — | 0570-back-pause.js |
| undoReady | 35595 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35599 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35601 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35604 | 7 | — | 0570-back-pause.js |
| resetAll | 35611 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35641 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35650 | 23 | — | 0570-back-pause.js |
| defsOf | 35673 | 1 | — | 0570-back-pause.js |
| namesGone | 35675 | 10 | — | 0570-back-pause.js |
| putBackLater | 35688 | 7 | — | 0570-back-pause.js |
| lostSheet | 35697 | 10 | — | 0570-back-pause.js |
| resetUndo | 35707 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35768 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35777 | 4 | — | 0570-back-pause.js |
| plainObj | 35781 | 1 | — | 0570-back-pause.js |
| keptInner | 35783 | 1 | — | 0570-back-pause.js |
| nameOk | 35785 | 1 | — | 0570-back-pause.js |
| textOk | 35786 | 1 | — | 0570-back-pause.js |
| defVarOk | 35787 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35788 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35791 | 2 | — | 0570-back-pause.js |
| backupValue | 35794 | 56 | — | 0570-back-pause.js |
| backupCheck | 35853 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35902 | 4 | — | 0570-back-pause.js |
| utf8Size | 35927 | 10 | — | 0570-back-pause.js |
| megabytes | 35937 | 1 | — | 0570-back-pause.js |
| groupedInt | 35938 | 1 | — | 0570-back-pause.js |
| backupOver | 35940 | 35 | — | 0570-back-pause.js |
| backupData | 35976 | 24 | — | 0570-back-pause.js |
| backupExport | 36000 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36037 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36051 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36069 | 13 | — | 0570-back-pause.js |
| backupArrived | 36083 | 7 | — | 0570-back-pause.js |
| backupSheet | 36091 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36121 | 1 | — | 0570-back-pause.js |
| defineEach | 36123 | 12 | — | 0570-back-pause.js |
| backupApply | 36135 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36186 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36187 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36220 | 3 | — | 0580-boot.js |
| activeSkin | 36223 | 1 | — | 0580-boot.js |
| skinFace | 36225 | 6 | — | 0580-boot.js |
| openSettingAt | 36232 | 8 | — | 0580-boot.js |
| openThemes | 36241 | 5 | — | 0580-boot.js |
| closeSkinTip | 36251 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36252 | 21 | skinTip | 0580-boot.js |
| tellBars | 36276 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36286 | 7 | — | 0580-boot.js |
| addKeyHint | 36294 | 4 | — | 0580-boot.js |
| syncKeyHints | 36298 | 6 | — | 0580-boot.js |
| fitKeyHints | 36306 | 13 | — | 0580-boot.js |
| applyTheme | 36320 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36351 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36375 | 20 | — | 0580-boot.js |
| chooseLanguage | 36398 | 5 | — | 0580-boot.js |
| langAutoLabel | 36404 | 5 | — | 0580-boot.js |
| langAutoNote | 36409 | 1 | — | 0580-boot.js |
| setLanguage | 36410 | 25 | — | 0580-boot.js |
| boot | 36459 | 28 | — | 0580-boot.js |
| startupMark | 36492 | 8 | — | 0580-boot.js |
| startEngine | 36500 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
