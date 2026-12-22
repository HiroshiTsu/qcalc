# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,558、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22744 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30551 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29580 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24129 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22488 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5141 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27438 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25557 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34053 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16296 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13399 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24774 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21574 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32302 | 193 | tools | 0480-tools-1.js |
| openWhole | 8866 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18890 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20567 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31289 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19656 | 168 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16519 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21366 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29180 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11183 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25866 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32060 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17084 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16041 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15795 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14093 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21040 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11345 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1601 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2592 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27672 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1475 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10618 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1608 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2098 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2333 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26039 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8002 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2557 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26167 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29453 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1605 | 46 | 2 | keepLine, releaseKept |
| histSel | 1583 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1610 | 7 | 2 | liveCell, liveCellOff |
| page | 1892 | 7 | 2 | setPage, settingsChanged |
| sugData | 12256 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36186 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1583 | 4 | 2 | closeNews, showNews |
| memory | 1585 | 4 | 2 | memAdd, memOp |
| fromBand | 1611 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5118 | 3 | 2 | commit, commitWork |
| stopping | 5118 | 3 | 2 | commit, commitWork |
| skinTip | 36251 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1583 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1610 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1681 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1609 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5118 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11716 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12256 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34873 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26882 | 4 | 1 | digitsMark |
| histReveal | 1614 | 3 | 1 | revealHistLine |
| pinch | 1741 | 3 | 1 | bindPinch |
| engineName | 34386 | 3 | 1 | startEngine |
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
| withoutC | 13662 | 8 | — | 0190-sliders.js |
| applyPending | 13671 | 45 | — | 0190-sliders.js |
| compute | 13716 | 96 | — | 0190-sliders.js |
| autoView | 13812 | 50 | — | 0190-sliders.js |
| ctlRoom | 13863 | 4 | — | 0190-sliders.js |
| withoutRoom | 13868 | 5 | — | 0190-sliders.js |
| gifRoom | 13874 | 5 | — | 0190-sliders.js |
| niceStep | 13879 | 6 | — | 0190-sliders.js |
| engineNum | 13886 | 3 | — | 0190-sliders.js |
| fmt | 13890 | 7 | — | 0190-sliders.js |
| gridValues | 13899 | 8 | — | 0190-sliders.js |
| viewOk | 13908 | 4 | — | 0190-sliders.js |
| draw | 13912 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14023 | 27 | — | 0190-sliders.js |
| shortValue | 14052 | 10 | — | 0190-sliders.js |
| zoom | 14062 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14093 | 134 | — | 0190-sliders.js |
| showPoint | 14227 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14253 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14301 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14302 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14307 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14323 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14327 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14328 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14343 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14372 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14382 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14403 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14466 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14477 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14488 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14499 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14524 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14539 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14560 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14574 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14593 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14611 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14613 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14626 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14653 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14655 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14660 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14683 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14702 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14725 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14731 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14739 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14758 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14789 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14801 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14814 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14816 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14821 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14827 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14828 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14830 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14831 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14838 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14856 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14883 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14951 | 56 | — | 0230-area.js |
| syncAreaBox | 15008 | 8 | — | 0230-area.js |
| setAreaOpen | 15018 | 11 | — | 0230-area.js |
| revToggled | 15031 | 11 | — | 0230-area.js |
| revFailed | 15050 | 6 | — | 0230-area.js |
| revLit | 15056 | 1 | — | 0230-area.js |
| revTo3d | 15057 | 25 | — | 0230-area.js |
| revHint | 15084 | 13 | — | 0230-area.js |
| revReady | 15099 | 7 | — | 0230-area.js |
| buildShapes | 15110 | 27 | — | 0230-area.js |
| buildShapes2d | 15137 | 1 | — | 0230-area.js |
| drawShape2d | 15140 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15151 | 19 | — | 0230-area.js |
| areaG | 15170 | 1 | — | 0230-area.js |
| areaTyped | 15174 | 1 | — | 0230-area.js |
| areaPairChanged | 15175 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15245 | 16 | — | 0230-area.js |
| findCrossings | 15265 | 34 | — | 0230-area.js |
| crossingsOver | 15302 | 12 | — | 0230-area.js |
| niceNumber | 15316 | 14 | — | 0230-area.js |
| short | 15330 | 1 | — | 0230-area.js |
| numberPart | 15332 | 4 | — | 0230-area.js |
| splitRoots | 15337 | 8 | — | 0230-area.js |
| computeArea | 15348 | 10 | — | 0230-area.js |
| areaKey | 15359 | 4 | — | 0230-area.js |
| showAreaMode | 15363 | 7 | — | 0230-area.js |
| setAreaMode | 15370 | 11 | — | 0230-area.js |
| revealArea | 15382 | 9 | — | 0230-area.js |
| computeAreaOnly | 15392 | 75 | — | 0230-area.js |
| seriesY | 15469 | 11 | — | 0230-area.js |
| drawArea | 15480 | 88 | — | 0230-area.js |
| fmtK | 15569 | 5 | — | 0230-area.js |
| revState | 15575 | 4 | — | 0230-area.js |
| revUndoable | 15579 | 12 | — | 0230-area.js |
| revRestore | 15591 | 7 | — | 0230-area.js |
| revOpen | 15599 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15618 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15619 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15621 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15626 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15638 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15641 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15655 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15689 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15696 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15704 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15724 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15734 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15738 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15793 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15795 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15933 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15960 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16041 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16185 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16217 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16230 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16246 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16247 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16249 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16261 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16274 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16281 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16285 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16296 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16502 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16519 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16685 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16703 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16706 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16730 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16750 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16757 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16782 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16795 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16861 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16975 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17010 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17023 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17053 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17075 | 1 | — | 0260-volume.js |
| shapeTo3d | 17077 | 7 | — | 0260-volume.js |
| buildVolume3d | 17084 | 143 | — | 0260-volume.js |
| volumeAuto | 17229 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17241 | 6 | — | 0260-volume.js |
| drawSphere | 17249 | 25 | — | 0260-volume.js |
| clearVolume | 17275 | 8 | — | 0260-volume.js |
| setVolumeShade | 17285 | 15 | — | 0260-volume.js |
| solidNow | 17308 | 7 | — | 0260-volume.js |
| showSolidValues | 17315 | 17 | — | 0260-volume.js |
| solidRefresh | 17333 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17338 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17345 | 30 | — | 0260-volume.js |
| volumeSetup | 17376 | 10 | — | 0260-volume.js |
| realRegion | 17396 | 10 | — | 0260-volume.js |
| findRealRegion | 17406 | 58 | — | 0260-volume.js |
| signChanges | 17465 | 9 | — | 0260-volume.js |
| polar | 17474 | 1 | — | 0260-volume.js |
| regionExpr | 17477 | 6 | — | 0260-volume.js |
| regionNumeric | 17485 | 10 | — | 0260-volume.js |
| regionDigits | 17496 | 1 | — | 0260-volume.js |
| regionExact | 17502 | 1 | — | 0260-volume.js |
| regionIntegral | 17505 | 9 | — | 0260-volume.js |
| aboutValue | 17515 | 1 | — | 0260-volume.js |
| computeVolume | 17518 | 32 | — | 0260-volume.js |
| encOffer | 17553 | 9 | — | 0260-volume.js |
| computeSurface | 17564 | 64 | — | 0260-volume.js |
| encD | 17651 | 1 | — | 0260-volume.js |
| encGrid | 17653 | 5 | — | 0260-volume.js |
| encParts | 17659 | 22 | — | 0260-volume.js |
| encEdge | 17683 | 14 | — | 0260-volume.js |
| nearSimples | 17698 | 12 | — | 0260-volume.js |
| nearSimple | 17710 | 1 | — | 0260-volume.js |
| shiftSq | 17712 | 1 | — | 0260-volume.js |
| encValues | 17714 | 1 | — | 0260-volume.js |
| encRound | 17716 | 39 | — | 0260-volume.js |
| encRect | 17757 | 33 | — | 0260-volume.js |
| encSum | 17792 | 28 | — | 0260-volume.js |
| encNumeric | 17822 | 6 | — | 0260-volume.js |
| encText | 17829 | 12 | — | 0260-volume.js |
| encExpr | 17843 | 13 | — | 0260-volume.js |
| encIntegral | 17858 | 20 | — | 0260-volume.js |
| encRegion | 17881 | 34 | — | 0260-volume.js |
| computeEnclosed | 17916 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18006 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18007 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18020 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18032 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18053 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18055 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18154 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18226 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18243 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18243 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18245 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18252 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18267 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18275 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18281 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18315 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18325 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18337 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18421 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18427 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18436 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18509 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18511 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18520 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18545 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18576 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18642 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18662 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18675 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18686 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18687 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18693 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18743 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18744 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18750 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18774 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18783 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18814 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18821 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18824 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18831 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18849 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18853 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18877 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18884 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18889 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18890 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19074 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19087 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19137 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19145 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19161 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19195 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19213 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19214 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19221 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19227 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19239 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19244 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19259 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19278 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19299 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19349 | 10 | — | 0290-3d-plot-1.js |
| labText | 19360 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19363 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19364 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19375 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19390 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19395 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19414 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19429 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19458 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19460 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19462 | 1 | — | 0290-3d-plot-1.js |
| digits | 19464 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19474 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19478 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19485 | 29 | — | 0290-3d-plot-1.js |
| digText | 19515 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19524 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19526 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19528 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19532 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19544 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19624 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19633 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19649 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19656 | 168 | — | 0290-3d-plot-1.js |
| legend3d | 19827 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19854 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19883 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19904 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19916 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19929 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19942 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20002 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20005 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20034 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20112 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20143 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20185 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20231 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20238 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20244 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20253 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20258 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20264 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20265 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20266 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20270 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20271 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20272 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20280 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20332 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20356 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20413 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20443 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20474 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20498 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20505 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20560 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20567 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20778 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20797 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20840 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20843 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20844 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20846 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20850 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20856 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20971 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21020 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21040 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21175 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21188 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21245 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21366 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21531 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21574 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21774 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21795 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21797 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21808 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21827 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21858 | 1 | — | 0310-3d-plot-3.js |
| pp | 21860 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21863 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21870 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21880 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21887 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21925 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21965 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21973 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21980 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22010 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22012 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22019 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22036 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22050 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22125 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22240 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22310 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22339 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22392 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22417 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22476 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22488 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22740 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22744 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23527 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23540 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23561 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23592 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23812 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23813 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23815 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23824 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23827 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23830 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23831 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23837 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23848 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23849 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23862 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23895 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23909 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23929 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23952 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23976 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23997 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24012 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24032 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24057 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24067 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24090 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24103 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24129 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24659 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24665 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24667 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24686 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24744 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24748 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24754 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24762 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24774 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24977 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24980 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24983 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24984 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24985 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25011 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25018 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25030 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25039 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25059 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25082 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25088 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25092 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25111 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25149 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25193 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25227 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25229 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25230 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25236 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25238 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25250 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25263 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25275 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25286 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25305 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25318 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25340 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25347 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25359 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25364 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25409 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25437 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25452 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25489 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25557 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25770 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25795 | 14 | — | 0380-user-definitions.js |
| noteNames | 25810 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25826 | 26 | — | 0380-user-definitions.js |
| renameDef | 25856 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25865 | 1 | — | 0380-user-definitions.js |
| openDefs | 25866 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26013 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26021 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26040 | 9 | — | 0390-exchange-rates.js |
| openRates | 26049 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26083 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26093 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26094 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26103 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26114 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26124 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26168 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26189 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26201 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26214 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26227 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26228 | 28 | — | 0400-history-search-selection.js |
| selKey | 26261 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26262 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26286 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26311 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26319 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26347 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26355 | 12 | — | 0400-history-search-selection.js |
| selMore | 26367 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26440 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26445 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26457 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26458 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26474 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26483 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26508 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26533 | 12 | — | 0410-memory-keys.js |
| showMemory | 26545 | 6 | — | 0410-memory-keys.js |
| memOp | 26557 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26574 | 3 | — | 0410-memory-keys.js |
| memAdd | 26577 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26627 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26644 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26654 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26660 | 5 | — | 0420-what-is-new.js |
| closeNews | 26667 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26668 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26713 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26736 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26737 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26740 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26751 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26753 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26782 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26792 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26797 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26806 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26856 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26858 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26874 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26883 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26892 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26910 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26932 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26950 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26959 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26976 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26979 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26985 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26994 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27004 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27015 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27039 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27060 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27061 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27075 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27081 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27087 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27102 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27206 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27213 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27241 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27247 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27256 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27263 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27272 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27277 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27282 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27283 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27284 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27293 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27298 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27309 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27316 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27340 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27343 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27360 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27391 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27398 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27401 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27404 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27408 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27419 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27438 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27657 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27675 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27677 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27685 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27688 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27697 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27704 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27711 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27739 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27740 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27744 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27756 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27770 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27832 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27865 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27954 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27967 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28000 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28063 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28065 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28101 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28108 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28134 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28147 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28153 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28161 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28222 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28232 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28242 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28345 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28420 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28470 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28543 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28583 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28588 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28594 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28652 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28659 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28661 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28682 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28685 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28689 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28735 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28750 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28754 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28760 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28766 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28812 | 1 | — | 0450-conversion.js |
| fuelFrom | 28813 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28816 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28835 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28837 | 5 | — | 0460-statistics-1.js |
| statNum | 28843 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28858 | 5 | — | 0460-statistics-1.js |
| statVal | 28867 | 4 | — | 0460-statistics-1.js |
| statPlain | 28879 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28890 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28902 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28914 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28927 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28934 | 4 | — | 0460-statistics-1.js |
| statMedian | 28944 | 1 | — | 0460-statistics-1.js |
| statSum | 28948 | 5 | — | 0460-statistics-1.js |
| statOne | 28954 | 17 | — | 0460-statistics-1.js |
| allSame | 28974 | 1 | — | 0460-statistics-1.js |
| statLine | 28977 | 17 | — | 0460-statistics-1.js |
| statR2 | 28996 | 10 | — | 0460-statistics-1.js |
| statModels | 29007 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29126 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29136 | 14 | — | 0460-statistics-1.js |
| slipKey | 29178 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29180 | 155 | — | 0460-statistics-1.js |
| importDecode | 29350 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29367 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29388 | 7 | — | 0460-statistics-1.js |
| importParse | 29396 | 33 | — | 0460-statistics-1.js |
| importFailText | 29429 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29440 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29455 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29530 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29554 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29560 | 2 | — | 0460-statistics-1.js |
| noteWord | 29564 | 1 | — | 0460-statistics-1.js |
| noteUses | 29566 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29580 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30256 | 9 | — | 0460-statistics-1.js |
| DISTS | 30266 | 7 | — | 0460-statistics-1.js |
| distCheck | 30275 | 7 | — | 0460-statistics-1.js |
| distPdf | 30283 | 14 | — | 0460-statistics-1.js |
| distMoments | 30318 | 7 | — | 0470-statistics-2.js |
| distRange | 30325 | 8 | — | 0470-statistics-2.js |
| distExpr | 30339 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30356 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30399 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30427 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30443 | 8 | — | 0470-statistics-2.js |
| tickNum | 30451 | 1 | — | 0470-statistics-2.js |
| binStep | 30455 | 10 | — | 0470-statistics-2.js |
| statPoly | 30466 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30487 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30489 | 1 | — | 0470-statistics-2.js |
| statsNow | 30495 | 1 | — | 0470-statistics-2.js |
| statsWith | 30502 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30514 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30537 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30551 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31289 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31671 | 1 | — | 0480-tools-1.js |
| toolMatches | 31672 | 6 | — | 0480-tools-1.js |
| toolTexts | 31683 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31696 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31705 | 4 | — | 0480-tools-1.js |
| toolMoment | 31714 | 1 | — | 0480-tools-1.js |
| toolCopy | 31715 | 1 | — | 0480-tools-1.js |
| toolKeep | 31716 | 1 | — | 0480-tools-1.js |
| toolMemo | 31718 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31719 | 1 | — | 0480-tools-1.js |
| itApi | 31720 | 8 | — | 0480-tools-1.js |
| loadCAD | 31729 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31735 | 4 | — | 0480-tools-1.js |
| cadApi | 31739 | 12 | — | 0480-tools-1.js |
| openCAD | 31751 | 4 | — | 0480-tools-1.js |
| pickCad | 31757 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31782 | 8 | — | 0480-tools-1.js |
| cadArrived | 31790 | 26 | — | 0480-tools-1.js |
| loadAR | 31817 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31820 | 4 | — | 0480-tools-1.js |
| arApi | 31826 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31833 | 3 | — | 0480-tools-1.js |
| loadTech | 31839 | 4 | — | 0480-tools-1.js |
| jsonOf | 31843 | 1 | — | 0480-tools-1.js |
| techApi | 31844 | 23 | — | 0480-tools-1.js |
| openTech | 31867 | 3 | — | 0480-tools-1.js |
| addToolLine | 31872 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31886 | 1 | — | 0480-tools-1.js |
| itKindOf | 31891 | 15 | — | 0480-tools-1.js |
| itWork | 31906 | 4 | — | 0480-tools-1.js |
| itPreview | 31911 | 8 | — | 0480-tools-1.js |
| itCommit | 31920 | 8 | — | 0480-tools-1.js |
| updateItBand | 31931 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31947 | 3 | — | 0480-tools-1.js |
| useTool | 31950 | 11 | — | 0480-tools-1.js |
| toolRow | 31961 | 5 | — | 0480-tools-1.js |
| openTools | 31966 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32032 | 2 | — | 0480-tools-1.js |
| PV | 32035 | 23 | — | 0480-tools-1.js |
| PHYS | 32060 | 144 | — | 0480-tools-1.js |
| sigDigits | 32205 | 8 | — | 0480-tools-1.js |
| sigRound | 32215 | 13 | — | 0480-tools-1.js |
| unitShow | 32229 | 1 | — | 0480-tools-1.js |
| supNum | 32230 | 1 | — | 0480-tools-1.js |
| unitDim | 32233 | 8 | — | 0480-tools-1.js |
| physValue | 32243 | 11 | — | 0480-tools-1.js |
| physParse | 32255 | 6 | — | 0480-tools-1.js |
| physSolve | 32262 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32302 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32503 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32504 | 1 | — | 0480-tools-1.js |
| prRng | 32507 | 5 | — | 0480-tools-1.js |
| prGcd | 32512 | 1 | — | 0480-tools-1.js |
| prQ | 32513 | 1 | — | 0480-tools-1.js |
| prQtext | 32514 | 1 | — | 0480-tools-1.js |
| prPoly | 32517 | 9 | — | 0480-tools-1.js |
| prMake | 32527 | 75 | — | 0480-tools-1.js |
| prSteps | 32603 | 1 | — | 0480-tools-1.js |
| prAsk | 32604 | 6 | — | 0480-tools-1.js |
| prAnswer | 32611 | 8 | — | 0480-tools-1.js |
| prParts | 32620 | 7 | — | 0480-tools-1.js |
| prJudge | 32628 | 23 | — | 0480-tools-1.js |
| prHint | 32652 | 11 | — | 0480-tools-1.js |
| prRedo | 32663 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32664 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32665 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32669 | 2 | — | 0480-tools-1.js |
| prIsIT | 32671 | 1 | — | 0480-tools-1.js |
| prSub | 32672 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32673 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32674 | 76 | — | 0480-tools-1.js |
| prAskIT | 32750 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32776 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32788 | 18 | — | 0480-tools-1.js |
| prHintIT | 32807 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32835 | 32 | — | 0480-tools-1.js |
| itGoName | 32983 | 6 | — | 0490-tools-2.js |
| itGo | 32989 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32994 | 23 | — | 0490-tools-2.js |
| openITIndex | 33017 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33031 | 13 | — | 0490-tools-2.js |
| prPrint | 33044 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33054 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33164 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33248 | 1 | — | 0490-tools-2.js |
| cardOf | 33257 | 1 | — | 0490-tools-2.js |
| levelName | 33258 | 1 | — | 0490-tools-2.js |
| openLearn | 33259 | 30 | — | 0490-tools-2.js |
| cardGraph | 33290 | 34 | — | 0490-tools-2.js |
| cardExample | 33328 | 18 | — | 0490-tools-2.js |
| cardSection | 33346 | 1 | — | 0490-tools-2.js |
| symLearned | 33363 | 1 | — | 0490-tools-2.js |
| symDictInto | 33364 | 26 | — | 0490-tools-2.js |
| symExample | 33394 | 7 | — | 0490-tools-2.js |
| symSlider | 33402 | 25 | — | 0490-tools-2.js |
| openSymCard | 33428 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33455 | 33 | — | 0490-tools-2.js |
| openCard | 33489 | 34 | — | 0490-tools-2.js |
| autoArgs | 33524 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33534 | 27 | — | 0490-tools-2.js |
| keyWhere | 33565 | 8 | — | 0490-tools-2.js |
| howShown | 33573 | 1 | — | 0490-tools-2.js |
| howGo | 33574 | 1 | — | 0490-tools-2.js |
| howRow | 33575 | 9 | — | 0490-tools-2.js |
| cardForLine | 33585 | 24 | — | 0490-tools-2.js |
| cardKeys | 33610 | 1 | — | 0490-tools-2.js |
| cardHow | 33615 | 7 | — | 0490-tools-2.js |
| lsE | 33623 | 1 | — | 0490-tools-2.js |
| lsS | 33624 | 1 | — | 0490-tools-2.js |
| lessonFill | 33635 | 10 | — | 0490-tools-2.js |
| prHow | 33646 | 1 | — | 0490-tools-2.js |
| unitSheet | 33649 | 10 | — | 0490-tools-2.js |
| newestLine | 33662 | 1 | — | 0490-tools-2.js |
| openToolId | 33663 | 1 | — | 0490-tools-2.js |
| open3dTry | 33664 | 7 | — | 0490-tools-2.js |
| needLine | 33671 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33672 | 36 | — | 0490-tools-2.js |
| openAppCard | 33708 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33727 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33732 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33740 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33752 | 8 | — | 0500-lists.js |
| openLists | 33760 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33770 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33836 | 2 | — | 0510-result-actions.js |
| copyActs | 33838 | 1 | — | 0510-result-actions.js |
| valueSheet | 33839 | 6 | — | 0510-result-actions.js |
| resultSheet | 33853 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33866 | 7 | — | 0510-result-actions.js |
| keepResult | 33880 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34053 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34258 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34295 | 10 | — | 0520-settings.js |
| fitBar | 34311 | 8 | — | 0520-settings.js |
| fitEntry | 34329 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34345 | 10 | — | 0520-settings.js |
| precisionSheet | 34356 | 14 | — | 0520-settings.js |
| cycle | 34370 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34396 | 5 | — | 0530-about.js |
| shareApp | 34402 | 6 | — | 0530-about.js |
| sendFeedback | 34410 | 9 | — | 0530-about.js |
| openAbout | 34419 | 51 | — | 0530-about.js |
| loadLicenses | 34471 | 10 | — | 0530-about.js |
| openLicenses | 34481 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34511 | 1 | — | 0540-pro.js |
| proPrompt | 34517 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34554 | 5 | — | 0540-pro.js |
| openTerms | 34562 | 1 | — | 0540-pro.js |
| cautionLine | 34568 | 4 | — | 0540-pro.js |
| joinSentences | 34573 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34578 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34590 | 1 | — | 0540-pro.js |
| PRO_LINE | 34592 | 24 | — | 0540-pro.js |
| PRO_INFO | 34617 | 32 | — | 0540-pro.js |
| proFeatures | 34653 | 7 | — | 0540-pro.js |
| proIco | 34683 | 6 | — | 0540-pro.js |
| freeFeatures | 34690 | 6 | — | 0540-pro.js |
| openPro | 34696 | 7 | — | 0540-pro.js |
| proStrip | 34707 | 18 | — | 0540-pro.js |
| fillPro | 34725 | 78 | — | 0540-pro.js |
| buyPro | 34803 | 4 | — | 0540-pro.js |
| restorePro | 34807 | 5 | — | 0540-pro.js |
| proChanged | 34813 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34829 | 30 | — | 0550-export.js |
| plainNumber | 34864 | 4 | — | 0550-export.js |
| clearHistImport | 34876 | 4 | histImport | 0550-export.js |
| importHistory | 34880 | 6 | histImport | 0550-export.js |
| csvContext | 34901 | 6 | — | 0550-export.js |
| readContext | 34907 | 13 | — | 0550-export.js |
| mapSnapshot | 34920 | 1 | — | 0550-export.js |
| fitFormOk | 34925 | 1 | — | 0550-export.js |
| histArith | 34931 | 28 | — | 0550-export.js |
| histValueOk | 34959 | 1 | — | 0550-export.js |
| histDec | 34967 | 1 | — | 0550-export.js |
| histKindCell | 34975 | 1 | — | 0550-export.js |
| histValueCell | 34982 | 1 | — | 0550-export.js |
| histSolFits | 34985 | 9 | — | 0550-export.js |
| histValueFits | 34997 | 21 | — | 0550-export.js |
| histToolFromFile | 35022 | 15 | — | 0550-export.js |
| histKeyExpr | 35038 | 1 | — | 0550-export.js |
| histFromComma | 35040 | 7 | — | 0550-export.js |
| histFromFile | 35051 | 6 | — | 0550-export.js |
| histExprFromFile | 35060 | 4 | — | 0550-export.js |
| histMinute | 35066 | 1 | — | 0550-export.js |
| histFileSame | 35079 | 23 | — | 0550-export.js |
| histAnswerKey | 35105 | 6 | — | 0550-export.js |
| histSameLine | 35114 | 2 | — | 0550-export.js |
| renumberRead | 35120 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35135 | 6 | — | 0550-export.js |
| parseHistoryFile | 35142 | 91 | — | 0550-export.js |
| histCsvKey | 35258 | 1 | — | 0550-export.js |
| readHistoryFile | 35267 | 85 | histPinned | 0550-export.js |
| historyFileText | 35356 | 1 | — | 0550-export.js |
| exportHistory | 35359 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35390 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35395 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35403 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35413 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35419 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35428 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35446 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35476 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35499 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35506 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35541 | 7 | — | 0570-back-pause.js |
| resetKeys | 35552 | 5 | — | 0570-back-pause.js |
| resetSheet | 35557 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35582 | 12 | — | 0570-back-pause.js |
| undoReady | 35596 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35600 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35602 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35605 | 7 | — | 0570-back-pause.js |
| resetAll | 35612 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35642 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35651 | 23 | — | 0570-back-pause.js |
| defsOf | 35674 | 1 | — | 0570-back-pause.js |
| namesGone | 35676 | 10 | — | 0570-back-pause.js |
| putBackLater | 35689 | 7 | — | 0570-back-pause.js |
| lostSheet | 35698 | 10 | — | 0570-back-pause.js |
| resetUndo | 35708 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35769 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35778 | 4 | — | 0570-back-pause.js |
| plainObj | 35782 | 1 | — | 0570-back-pause.js |
| keptInner | 35784 | 1 | — | 0570-back-pause.js |
| nameOk | 35786 | 1 | — | 0570-back-pause.js |
| textOk | 35787 | 1 | — | 0570-back-pause.js |
| defVarOk | 35788 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35789 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35792 | 2 | — | 0570-back-pause.js |
| backupValue | 35795 | 56 | — | 0570-back-pause.js |
| backupCheck | 35854 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35903 | 4 | — | 0570-back-pause.js |
| utf8Size | 35928 | 10 | — | 0570-back-pause.js |
| megabytes | 35938 | 1 | — | 0570-back-pause.js |
| groupedInt | 35939 | 1 | — | 0570-back-pause.js |
| backupOver | 35941 | 35 | — | 0570-back-pause.js |
| backupData | 35977 | 24 | — | 0570-back-pause.js |
| backupExport | 36001 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36038 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36052 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36070 | 13 | — | 0570-back-pause.js |
| backupArrived | 36084 | 7 | — | 0570-back-pause.js |
| backupSheet | 36092 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36122 | 1 | — | 0570-back-pause.js |
| defineEach | 36124 | 12 | — | 0570-back-pause.js |
| backupApply | 36136 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36187 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36188 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36221 | 3 | — | 0580-boot.js |
| activeSkin | 36224 | 1 | — | 0580-boot.js |
| skinFace | 36226 | 6 | — | 0580-boot.js |
| openSettingAt | 36233 | 8 | — | 0580-boot.js |
| openThemes | 36242 | 5 | — | 0580-boot.js |
| closeSkinTip | 36252 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36253 | 21 | skinTip | 0580-boot.js |
| tellBars | 36277 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36287 | 7 | — | 0580-boot.js |
| addKeyHint | 36295 | 4 | — | 0580-boot.js |
| syncKeyHints | 36299 | 6 | — | 0580-boot.js |
| fitKeyHints | 36307 | 13 | — | 0580-boot.js |
| applyTheme | 36321 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36352 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36376 | 20 | — | 0580-boot.js |
| chooseLanguage | 36399 | 5 | — | 0580-boot.js |
| langAutoLabel | 36405 | 5 | — | 0580-boot.js |
| langAutoNote | 36410 | 1 | — | 0580-boot.js |
| setLanguage | 36411 | 25 | — | 0580-boot.js |
| boot | 36460 | 28 | — | 0580-boot.js |
| startupMark | 36493 | 8 | — | 0580-boot.js |
| startEngine | 36501 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
