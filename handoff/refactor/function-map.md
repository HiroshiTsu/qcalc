# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,548、ページの関数の一番上の関数 1,608、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22682 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30525 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29559 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24069 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 4998 | 260 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22426 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25505 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27435 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13307 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34041 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16236 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24721 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21512 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32286 | 193 | tools | 0480-tools-1.js |
| openWhole | 8714 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18830 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31263 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20505 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19596 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16459 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21304 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29159 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11052 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32039 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17022 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25845 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 15981 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4485 | 138 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15734 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14009 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11213 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1714 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2706 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27669 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1581 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10444 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1721 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2211 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2447 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26015 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7843 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2671 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26143 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29432 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1718 | 46 | 2 | keepLine, releaseKept |
| histSel | 1696 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1723 | 7 | 2 | liveCell, liveCellOff |
| page | 2005 | 7 | 2 | setPage, settingsChanged |
| sugData | 12129 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1698 | 5 | 2 | memAdd, memOp |
| backupTip | 36176 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1696 | 4 | 2 | closeNews, showNews |
| fromBand | 1724 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4973 | 4 | 2 | commit, commitWork |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 4973 | 3 | 2 | commit, commitWork |
| skinTip | 36241 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1696 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1723 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1794 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1722 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4973 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11586 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12129 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34862 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 44 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3268 | 11 | 1 | startEngine |
| ansNos | 1598 | 9 | 1 | setAnsNos |
| PRO | 1147 | 6 | 1 | proChanged |
| keysFolded | 2255 | 6 | 1 | foldKeys |
| dualKeys | 2211 | 5 | 1 | applyDualKeys |
| histTouching | 1737 | 4 | 1 | histTouchEnd |
| rpnKeys | 2164 | 4 | 1 | buildKeypad |
| digitsSeen | 26872 | 4 | 1 | digitsMark |
| histReveal | 1727 | 3 | 1 | revealHistLine |
| pinch | 1854 | 3 | 1 | bindPinch |
| engineName | 34375 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1722 | 2 | 1 | showPreview |
| progEl | 2383 | 2 | 1 | progBand |
| previewTimer | 3268 | 2 | 1 | exprChanged |
| busyTimer | 4973 | 2 | 1 | commitWork |
| flashTimer | 5279 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 775 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 4 | — | 0020-helpers.js |
| copyText | 390 | 4 | — | 0020-helpers.js |
| openUrl | 394 | 4 | — | 0020-helpers.js |
| manualLang | 408 | 1 | — | 0020-helpers.js |
| manualUrl | 409 | 1 | — | 0020-helpers.js |
| manualPdf | 410 | 1 | — | 0020-helpers.js |
| loadManual | 411 | 11 | — | 0020-helpers.js |
| openManualWeb | 423 | 4 | — | 0020-helpers.js |
| openManual | 428 | 13 | — | 0020-helpers.js |
| renderManual | 441 | 32 | — | 0020-helpers.js |
| manualGo | 473 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 573 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 753 | 1 | — | 0040-settings.js |
| clampText | 754 | 1 | — | 0040-settings.js |
| textFactor | 755 | 1 | — | 0040-settings.js |
| textScale | 756 | 1 | — | 0040-settings.js |
| histScale | 757 | 1 | — | 0040-settings.js |
| wrapMode | 765 | 1 | — | 0040-settings.js |
| wrapChars | 766 | 1 | — | 0040-settings.js |
| applyWrap | 767 | 5 | — | 0040-settings.js |
| applyTextSize | 776 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 792 | 5 | refitT | 0040-settings.js |
| setTextFactor | 799 | 8 | — | 0040-settings.js |
| saveSettings | 857 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 877 | 4 | — | 0050-number-format.js |
| localeFormat | 884 | 11 | — | 0050-number-format.js |
| groupLike | 902 | 14 | — | 0050-number-format.js |
| applyNumFmt | 917 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 949 | 14 | — | 0050-number-format.js |
| isDigit | 963 | 1 | — | 0050-number-format.js |
| ungroupDots | 969 | 5 | — | 0050-number-format.js |
| toInternal | 974 | 10 | — | 0050-number-format.js |
| basedPoint | 985 | 1 | — | 0050-number-format.js |
| toDisplay | 987 | 8 | — | 0050-number-format.js |
| mathSource | 1012 | 13 | — | 0050-number-format.js |
| commaMath | 1026 | 17 | — | 0050-number-format.js |
| decSign | 1044 | 1 | — | 0050-number-format.js |
| digitSpaces | 1056 | 23 | — | 0050-number-format.js |
| groupedRun | 1082 | 11 | — | 0050-number-format.js |
| barsProblem | 1096 | 5 | — | 0050-number-format.js |
| formatProblem | 1102 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1148 | 8 | — | 0060-pro.js |
| proOffered | 1156 | 1 | — | 0060-pro.js |
| hasPro | 1157 | 1 | — | 0060-pro.js |
| proGate | 1228 | 6 | — | 0060-pro.js |
| maxPrecision | 1234 | 1 | — | 0060-pro.js |
| try3dLeft | 1244 | 4 | — | 0060-pro.js |
| can3d | 1248 | 1 | — | 0060-pro.js |
| may3d | 1250 | 1 | — | 0060-pro.js |
| open3dOk | 1252 | 6 | — | 0060-pro.js |
| startTry3d | 1258 | 6 | — | 0060-pro.js |
| endTry3d | 1265 | 7 | — | 0060-pro.js |
| showTry3d | 1272 | 1 | — | 0060-pro.js |
| trycadLeft | 1277 | 1 | — | 0060-pro.js |
| trycadMark | 1281 | 1 | — | 0060-pro.js |
| trycadWasOn | 1282 | 1 | — | 0060-pro.js |
| cadOk | 1283 | 12 | — | 0060-pro.js |
| endTrycad | 1295 | 6 | — | 0060-pro.js |
| left3d | 1303 | 6 | — | 0060-pro.js |
| reviewApi | 1333 | 4 | — | 0060-pro.js |
| reviewRec | 1337 | 1 | — | 0060-pro.js |
| installTime | 1345 | 6 | — | 0060-pro.js |
| reviewWhy | 1352 | 22 | — | 0060-pro.js |
| reviewMoment | 1375 | 6 | — | 0060-pro.js |
| askReview | 1381 | 6 | — | 0060-pro.js |
| reviewNote | 1387 | 1 | — | 0060-pro.js |
| noteUse | 1393 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1398 | 9 | — | 0060-pro.js |
| reviewDone | 1408 | 7 | — | 0060-pro.js |
| decimalsOnly | 1422 | 1 | — | 0060-pro.js |
| optsFor | 1423 | 4 | — | 0060-pro.js |
| addNotes | 1430 | 4 | — | 0060-pro.js |
| exactBeside | 1437 | 4 | — | 0060-pro.js |
| plainerForms | 1441 | 17 | — | 0060-pro.js |
| engineOpts | 1458 | 7 | — | 0060-pro.js |
| timeLimit | 1488 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1506 | 14 | — | 0070-history.js |
| histLineCheck | 1546 | 16 | — | 0070-history.js |
| validAnsNo | 1562 | 1 | — | 0070-history.js |
| histNoOf | 1580 | 1 | — | 0070-history.js |
| numberLines | 1583 | 6 | histNo | 0070-history.js |
| ansSkip | 1597 | 1 | — | 0070-history.js |
| setAnsNos | 1606 | 4 | ansNos | 0070-history.js |
| ansOf | 1612 | 13 | — | 0070-history.js |
| ansFollowHistory | 1627 | 12 | — | 0070-history.js |
| ansNowIndex | 1640 | 6 | — | 0070-history.js |
| ansNowAt | 1647 | 6 | — | 0070-history.js |
| toAsk | 1668 | 1 | — | 0070-history.js |
| askUses | 1669 | 16 | — | 0070-history.js |
| saveHistoryNow | 1686 | 1 | — | 0070-history.js |
| trimHistory | 1689 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1748 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1754 | 1 | — | 0080-elements-1.js |
| histUser | 1755 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1756 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1782 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1797 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1808 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1830 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1836 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1855 | 1 | — | 0080-elements-1.js |
| pinchApply | 1858 | 9 | — | 0080-elements-1.js |
| freezeLong | 1871 | 9 | — | 0080-elements-1.js |
| thawLong | 1880 | 1 | — | 0080-elements-1.js |
| bindPinch | 1881 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1991 | 1 | — | 0080-elements-1.js |
| makeKey | 2030 | 44 | — | 0080-elements-1.js |
| bindPress | 2077 | 26 | — | 0080-elements-1.js |
| openVarPop | 2106 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2120 | 1 | — | 0080-elements-1.js |
| symPage | 2124 | 23 | — | 0080-elements-1.js |
| symFields | 2148 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2165 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2213 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2236 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2237 | 12 | — | 0080-elements-1.js |
| foldKeys | 2256 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2272 | 35 | — | 0080-elements-1.js |
| setPage | 2307 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2320 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2333 | 9 | — | 0080-elements-1.js |
| progOn | 2353 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2354 | 4 | — | 0080-elements-1.js |
| progType | 2359 | 7 | — | 0080-elements-1.js |
| progInt | 2367 | 5 | — | 0080-elements-1.js |
| progParts | 2372 | 11 | — | 0080-elements-1.js |
| progBand | 2384 | 10 | progEl | 0080-elements-1.js |
| progSave | 2394 | 1 | — | 0080-elements-1.js |
| rpnClean | 2410 | 10 | — | 0080-elements-1.js |
| rpnItem | 2421 | 8 | — | 0080-elements-1.js |
| rpnLine | 2430 | 1 | — | 0080-elements-1.js |
| rpnFill | 2432 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2439 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2446 | 1 | — | 0080-elements-1.js |
| rpnSave | 2448 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2449 | 1 | — | 0080-elements-1.js |
| rpnKey | 2453 | 7 | — | 0080-elements-1.js |
| rpnArg | 2463 | 14 | — | 0080-elements-1.js |
| rpnWork | 2480 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2490 | 1 | — | 0080-elements-1.js |
| rpnTake | 2491 | 15 | — | 0080-elements-1.js |
| rpnOp | 2506 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2531 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2542 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2553 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2559 | 7 | — | 0080-elements-1.js |
| rpnShown | 2570 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2583 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2614 | 6 | — | 0080-elements-1.js |
| progRefresh | 2621 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2626 | 37 | — | 0080-elements-1.js |
| offerUndo | 2672 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2677 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2695 | 8 | — | 0080-elements-1.js |
| tgt | 2707 | 1 | — | 0080-elements-1.js |
| targetChanged | 2708 | 1 | — | 0080-elements-1.js |
| boxSelected | 2710 | 1 | — | 0080-elements-1.js |
| insert | 2711 | 32 | — | 0080-elements-1.js |
| naturalKey | 2748 | 17 | — | 0080-elements-1.js |
| naturalMove | 2767 | 11 | — | 0080-elements-1.js |
| mlOn | 2785 | 1 | — | 0080-elements-1.js |
| mlSetup | 2796 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2825 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2827 | 1 | — | 0080-elements-1.js |
| mlFromField | 2830 | 12 | — | 0080-elements-1.js |
| mlChanged | 2843 | 12 | — | 0080-elements-1.js |
| mlWords | 2856 | 5 | — | 0080-elements-1.js |
| mlTeX | 2866 | 15 | — | 0080-elements-1.js |
| mlInsert | 2882 | 11 | — | 0080-elements-1.js |
| mlAction | 2894 | 9 | — | 0080-elements-1.js |
| action | 2903 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2993 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3111 | 14 | — | 0080-elements-1.js |
| autosize | 3125 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3147 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3154 | 15 | — | 0080-elements-1.js |
| revealX | 3169 | 15 | — | 0080-elements-1.js |
| focusExpr | 3184 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3202 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3235 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3251 | 7 | — | 0090-elements-2.js |
| normalizeField | 3258 | 7 | — | 0090-elements-2.js |
| noteField | 3275 | 9 | — | 0090-elements-2.js |
| stepField | 3284 | 13 | — | 0090-elements-2.js |
| syncTyping | 3299 | 1 | — | 0090-elements-2.js |
| exprChanged | 3300 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3321 | 1 | — | 0090-elements-2.js |
| asRead | 3322 | 1 | — | 0090-elements-2.js |
| treeProblem | 3324 | 16 | — | 0090-elements-2.js |
| isOpen | 3341 | 1 | — | 0090-elements-2.js |
| updateMathView | 3345 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3375 | 8 | — | 0090-elements-2.js |
| mathMarks | 3386 | 9 | — | 0090-elements-2.js |
| naturalSource | 3398 | 8 | — | 0090-elements-2.js |
| revealAt | 3406 | 10 | — | 0090-elements-2.js |
| revealIn | 3417 | 5 | — | 0090-elements-2.js |
| inputNotes | 3454 | 74 | — | 0090-elements-2.js |
| withNotes | 3530 | 10 | — | 0090-elements-2.js |
| previewFor | 3542 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3567 | 9 | — | 0090-elements-2.js |
| previewRefs | 3579 | 9 | — | 0090-elements-2.js |
| runPreview | 3588 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3625 | 16 | — | 0090-elements-2.js |
| shownText | 3642 | 6 | — | 0090-elements-2.js |
| displayResult | 3648 | 6 | — | 0090-elements-2.js |
| copyResultText | 3656 | 5 | — | 0090-elements-2.js |
| latexOf | 3664 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3698 | 20 | — | 0090-elements-2.js |
| ungroupText | 3720 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3726 | 4 | — | 0090-elements-2.js |
| resultText | 3730 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3741 | 40 | — | 0090-elements-2.js |
| supText | 3794 | 1 | — | 0090-elements-2.js |
| topApprox | 3796 | 13 | — | 0090-elements-2.js |
| resultLines | 3810 | 7 | — | 0090-elements-2.js |
| hasUnits | 3818 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3824 | 7 | — | 0090-elements-2.js |
| numberNodes | 3834 | 41 | — | 0090-elements-2.js |
| plainInto | 3876 | 14 | — | 0090-elements-2.js |
| groupText | 3896 | 14 | — | 0090-elements-2.js |
| mathWords | 3914 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3978 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4009 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4046 | 7 | — | 0090-elements-2.js |
| showResult | 4053 | 20 | — | 0090-elements-2.js |
| showReply | 4073 | 1 | — | 0090-elements-2.js |
| fitLines | 4076 | 27 | — | 0090-elements-2.js |
| isMathWord | 4106 | 1 | — | 0090-elements-2.js |
| mathResult | 4109 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4249 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4250 | 6 | — | 0090-elements-2.js |
| localMessage | 4256 | 13 | — | 0090-elements-2.js |
| sayable | 4277 | 1 | — | 0090-elements-2.js |
| POLE | 4278 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4279 | 1 | — | 0090-elements-2.js |
| typedCall | 4281 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4285 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4296 | 1 | — | 0100-giac-1.js |
| casKind | 4300 | 4 | — | 0100-giac-1.js |
| lateReply | 4304 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4306 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4317 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4318 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4328 | 7 | — | 0100-giac-1.js |
| casHint | 4336 | 13 | — | 0100-giac-1.js |
| casLoad | 4352 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4356 | 9 | — | 0100-giac-1.js |
| casFailText | 4367 | 1 | — | 0100-giac-1.js |
| casPlain | 4374 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4375 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4380 | 6 | — | 0100-giac-1.js |
| casChecks | 4389 | 1 | — | 0100-giac-1.js |
| casSame | 4390 | 1 | — | 0100-giac-1.js |
| casClose | 4390 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4391 | 1 | — | 0100-giac-1.js |
| casCheck | 4391 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4398 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4428 | 21 | — | 0100-giac-1.js |
| casAngled | 4454 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4460 | 12 | — | 0100-giac-1.js |
| casSigned | 4475 | 9 | — | 0100-giac-1.js |
| casTry | 4485 | 138 | casUsed | 0100-giac-1.js |
| withGiac | 4629 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4652 | 64 | — | 0100-giac-1.js |
| whyNone | 4717 | 6 | — | 0100-giac-1.js |
| topArgs | 4724 | 10 | — | 0100-giac-1.js |
| orderNote | 4736 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4739 | 1 | — | 0100-giac-1.js |
| engineForm | 4740 | 1 | — | 0100-giac-1.js |
| exactAgain | 4751 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4762 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4800 | 15 | — | 0100-giac-1.js |
| quantityName | 4815 | 1 | — | 0100-giac-1.js |
| dimText | 4817 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4829 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4834 | 25 | — | 0100-giac-1.js |
| showPreview | 4867 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4879 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4880 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4881 | 36 | — | 0100-giac-1.js |
| inchHint | 4920 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4931 | 1 | — | 0100-giac-1.js |
| symbolNote | 4934 | 20 | — | 0100-giac-1.js |
| inchNote | 4954 | 11 | — | 0100-giac-1.js |
| cutMessage | 4966 | 6 | — | 0100-giac-1.js |
| commit | 4985 | 13 | committing, stopping | 0100-giac-1.js |
| commitWork | 4998 | 260 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5273 | 1 | — | 0100-giac-1.js |
| keptStale | 5274 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5276 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5280 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5287 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5331 | 19 | — | 0100-giac-1.js |
| releaseKept | 5352 | 31 | kept | 0100-giac-1.js |
| keptCut | 5389 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5437 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5461 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5471 | 16 | — | 0100-giac-1.js |
| definitionMade | 5487 | 24 | — | 0100-giac-1.js |
| setInput | 5511 | 11 | — | 0100-giac-1.js |
| hasAns | 5528 | 1 | — | 0110-giac-2.js |
| ansResolved | 5529 | 14 | — | 0110-giac-2.js |
| ansAgain | 5548 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5572 | 7 | — | 0110-giac-2.js |
| announce | 5604 | 7 | — | 0110-giac-2.js |
| formBoxes | 5637 | 1 | — | 0110-giac-2.js |
| cfRow | 5639 | 1 | — | 0110-giac-2.js |
| cfCol | 5640 | 1 | — | 0110-giac-2.js |
| cfOp | 5641 | 1 | — | 0110-giac-2.js |
| cfBig | 5642 | 1 | — | 0110-giac-2.js |
| cfT | 5643 | 1 | — | 0110-giac-2.js |
| cfLbl | 5644 | 1 | — | 0110-giac-2.js |
| textWidth | 5744 | 1 | — | 0110-giac-2.js |
| cfTeX | 5746 | 1 | — | 0110-giac-2.js |
| renderTeX | 5747 | 4 | — | 0110-giac-2.js |
| scanBox | 5755 | 11 | — | 0110-giac-2.js |
| boxText | 5767 | 5 | — | 0110-giac-2.js |
| isName | 5772 | 1 | — | 0110-giac-2.js |
| asUnknown | 5775 | 5 | — | 0110-giac-2.js |
| formUnknown | 5783 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5785 | 9 | — | 0110-giac-2.js |
| formVar | 5795 | 5 | — | 0110-giac-2.js |
| formValue | 5800 | 10 | — | 0110-giac-2.js |
| eqNames | 5811 | 4 | — | 0110-giac-2.js |
| countEq | 5815 | 1 | — | 0110-giac-2.js |
| formProblems | 5817 | 36 | — | 0110-giac-2.js |
| formMissing | 5854 | 9 | — | 0110-giac-2.js |
| openForm | 5864 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 5987 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6049 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6073 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6123 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6127 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6162 | 7 | — | 0110-giac-2.js |
| showCellPos | 6169 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6174 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6202 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6212 | 1 | — | 0110-giac-2.js |
| buildEquations | 6213 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6247 | 2 | — | 0110-giac-2.js |
| removeEquation | 6249 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6260 | 6 | — | 0110-giac-2.js |
| eqSide | 6267 | 5 | — | 0110-giac-2.js |
| solveExpr | 6272 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6286 | 4 | — | 0110-giac-2.js |
| closeForm | 6290 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6302 | 4 | — | 0110-giac-2.js |
| focusBox | 6309 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6318 | 11 | — | 0110-giac-2.js |
| formEnter | 6332 | 17 | — | 0110-giac-2.js |
| formChanged | 6349 | 68 | — | 0110-giac-2.js |
| revealResult | 6421 | 14 | — | 0110-giac-2.js |
| formInsert | 6436 | 17 | — | 0110-giac-2.js |
| formCalculate | 6453 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6486 | 8 | — | 0110-giac-2.js |
| formRestore | 6494 | 8 | — | 0110-giac-2.js |
| formRemember | 6503 | 19 | — | 0110-giac-2.js |
| keepDraft | 6525 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6530 | 5 | — | 0110-giac-2.js |
| formStep | 6536 | 14 | — | 0110-giac-2.js |
| formClear | 6550 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6561 | 23 | — | 0110-giac-2.js |
| matrixCells | 6585 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6595 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6608 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6625 | 11 | — | 0110-giac-2.js |
| pasteValue | 6638 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6646 | 10 | — | 0110-giac-2.js |
| pastedValues | 6657 | 12 | — | 0110-giac-2.js |
| pasteText | 6671 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6677 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6744 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6753 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6782 | 27 | — | 0110-giac-2.js |
| parseBlock | 6809 | 17 | — | 0110-giac-2.js |
| formPaste | 6826 | 42 | — | 0110-giac-2.js |
| splitTop | 6870 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6881 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6924 | 9 | — | 0110-giac-2.js |
| hasX | 6939 | 1 | — | 0110-giac-2.js |
| r6 | 6940 | 1 | — | 0110-giac-2.js |
| eqVars | 6941 | 4 | — | 0110-giac-2.js |
| formGraphable | 6945 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6965 | 12 | — | 0110-giac-2.js |
| around | 6977 | 1 | — | 0110-giac-2.js |
| pairText | 6978 | 1 | — | 0110-giac-2.js |
| formGraph | 6979 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7063 | 11 | — | 0120-giac-3.js |
| plotSystem | 7075 | 15 | — | 0120-giac-3.js |
| matrixRows | 7101 | 15 | — | 0120-giac-3.js |
| graphRoute | 7116 | 32 | — | 0120-giac-3.js |
| graphOf | 7148 | 23 | — | 0120-giac-3.js |
| graphLabel | 7172 | 2 | — | 0120-giac-3.js |
| plottable | 7179 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7188 | 1 | — | 0120-giac-3.js |
| beforeClose | 7190 | 4 | — | 0120-giac-3.js |
| selectBox | 7196 | 17 | — | 0120-giac-3.js |
| firstPart | 7215 | 1 | — | 0120-giac-3.js |
| referenceParts | 7229 | 1 | — | 0120-giac-3.js |
| referenceText | 7230 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7231 | 1 | — | 0120-giac-3.js |
| lineRefs | 7233 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7234 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7261 | 20 | — | 0120-giac-3.js |
| putAns | 7284 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7295 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7297 | 1 | — | 0120-giac-3.js |
| rowValue | 7328 | 8 | — | 0120-giac-3.js |
| insertText | 7339 | 1 | — | 0120-giac-3.js |
| wrapValue | 7340 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7343 | 7 | — | 0120-giac-3.js |
| roundHowText | 7351 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7357 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7363 | 1 | — | 0120-giac-3.js |
| sureZeros | 7368 | 5 | — | 0120-giac-3.js |
| farFrom | 7374 | 8 | — | 0120-giac-3.js |
| halfUlp | 7383 | 1 | — | 0120-giac-3.js |
| keptValue | 7391 | 7 | — | 0120-giac-3.js |
| applyUnc | 7400 | 1 | — | 0120-giac-3.js |
| settlePM | 7405 | 1 | — | 0120-giac-3.js |
| settleUnc | 7410 | 22 | — | 0120-giac-3.js |
| pmRight | 7449 | 1 | — | 0120-giac-3.js |
| lossKind | 7450 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7465 | 1 | — | 0120-giac-3.js |
| lossFound | 7468 | 18 | — | 0120-giac-3.js |
| settleLoss | 7488 | 34 | — | 0120-giac-3.js |
| lossPreview | 7524 | 6 | — | 0120-giac-3.js |
| decParts | 7532 | 1 | — | 0120-giac-3.js |
| sigDigits | 7534 | 1 | — | 0120-giac-3.js |
| roundSig | 7536 | 1 | — | 0120-giac-3.js |
| decAgree | 7538 | 1 | — | 0120-giac-3.js |
| curPrecision | 7540 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7544 | 1 | — | 0120-giac-3.js |
| ansBack | 7560 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7578 | 1 | — | 0120-giac-3.js |
| bigGet | 7584 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7587 | 1 | — | 0120-giac-3.js |
| bigTried | 7588 | 1 | — | 0120-giac-3.js |
| hpGet | 7589 | 1 | — | 0120-giac-3.js |
| selUnc | 7593 | 5 | — | 0120-giac-3.js |
| lineUsable | 7599 | 1 | — | 0120-giac-3.js |
| refApprox | 7601 | 6 | — | 0120-giac-3.js |
| refineRefs | 7611 | 36 | — | 0120-giac-3.js |
| askExact | 7653 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7661 | 10 | — | 0120-giac-3.js |
| knowSure | 7673 | 26 | — | 0120-giac-3.js |
| sureRefs | 7700 | 1 | — | 0120-giac-3.js |
| lineAgain | 7706 | 1 | — | 0120-giac-3.js |
| ungrouped | 7707 | 1 | — | 0120-giac-3.js |
| bigExact | 7708 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7749 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7761 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7767 | 4 | — | 0120-giac-3.js |
| insertResult | 7772 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7810 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7819 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7821 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7827 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7828 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7836 | 1 | — | 0120-giac-3.js |
| renderHistory | 7844 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7883 | 4 | — | 0120-giac-3.js |
| drawOlder | 7887 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7902 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7906 | 12 | — | 0120-giac-3.js |
| historyItem | 7919 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7982 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8008 | 16 | — | 0120-giac-3.js |
| oneItems | 8030 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8031 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8032 | 11 | — | 0120-giac-3.js |
| oneLines | 8043 | 14 | — | 0120-giac-3.js |
| edgeFade | 8059 | 6 | — | 0120-giac-3.js |
| fadeSel | 8069 | 1 | — | 0120-giac-3.js |
| fadesIn | 8070 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8083 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8092 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8118 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8169 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8170 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8178 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8212 | 93 | — | 0120-giac-3.js |
| functionOfX | 8308 | 8 | — | 0120-giac-3.js |
| outerParens | 8317 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8336 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8395 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8405 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8415 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8428 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8432 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8444 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8446 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8459 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8462 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8482 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8488 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8489 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8496 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8526 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8527 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8531 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8549 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8667 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8714 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8900 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8962 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8994 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9015 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10129 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10143 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10146 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10152 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10153 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10170 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10174 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10175 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10187 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10197 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10259 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10299 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10428 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10470 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10477 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10478 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10490 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10491 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10492 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10493 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10499 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10525 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10533 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10599 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10641 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10650 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10659 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10668 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10678 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10692 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10708 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10713 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10725 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10726 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10728 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10731 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10737 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10749 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10750 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10752 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10759 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10777 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10788 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10793 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10807 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10822 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10836 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10837 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10886 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10888 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10931 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10949 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10957 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10978 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10979 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 10991 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11004 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11038 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11052 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11205 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11214 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11232 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11241 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11262 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11268 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11289 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11295 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11305 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11320 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11352 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11357 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11396 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11425 | 17 | — | 0150-a-line-of-the.js |
| panel | 11444 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11489 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11558 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11566 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11587 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11592 | 14 | — | 0160-examples.js |
| runStarter | 11606 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11616 | 1 | — | 0160-examples.js |
| useExample | 11758 | 5 | — | 0160-examples.js |
| openExamples | 11763 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11797 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11832 | 7 | — | 0170-catalogs.js |
| catName | 11876 | 1 | — | 0170-catalogs.js |
| openCatalog | 11995 | 73 | — | 0170-catalogs.js |
| catalogRow | 12068 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12102 | 11 | — | 0170-catalogs.js |
| useItem | 12113 | 5 | — | 0170-catalogs.js |
| unitText | 12155 | 5 | — | 0170-catalogs.js |
| loadSugData | 12160 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12167 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12195 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12211 | 15 | — | 0170-catalogs.js |
| unitsIn | 12228 | 14 | — | 0170-catalogs.js |
| unitNote | 12242 | 1 | — | 0170-catalogs.js |
| conversionChips | 12277 | 13 | — | 0170-catalogs.js |
| nameChips | 12292 | 40 | — | 0170-catalogs.js |
| unitCategory | 12333 | 4 | — | 0170-catalogs.js |
| showSuggest | 12337 | 11 | — | 0170-catalogs.js |
| applySuggest | 12349 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12370 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12412 | 62 | — | 0170-catalogs.js |
| argContext | 12479 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12497 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12533 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12561 | 1 | — | 0180-plot.js |
| topParts | 12563 | 12 | — | 0180-plot.js |
| topEquals | 12576 | 9 | — | 0180-plot.js |
| lineItems | 12588 | 28 | — | 0180-plot.js |
| equal2dKey | 12620 | 1 | — | 0180-plot.js |
| equal2dFor | 12621 | 9 | — | 0180-plot.js |
| plotItems | 12630 | 7 | — | 0180-plot.js |
| itemDefines | 12640 | 1 | — | 0180-plot.js |
| boxKind | 12655 | 1 | — | 0180-plot.js |
| tRange | 12657 | 1 | — | 0180-plot.js |
| sampleCurve | 12659 | 27 | — | 0180-plot.js |
| marchCells | 12688 | 48 | — | 0180-plot.js |
| gridAxis | 12736 | 1 | — | 0180-plot.js |
| computeImplicit | 12738 | 50 | — | 0180-plot.js |
| implicitWindow | 12789 | 8 | — | 0180-plot.js |
| shownExpr | 12800 | 1 | — | 0180-plot.js |
| setItems | 12801 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12841 | 1 | — | 0190-sliders.js |
| sliderLetters | 12843 | 10 | — | 0190-sliders.js |
| withSliders | 12854 | 7 | — | 0190-sliders.js |
| sliderOf | 12864 | 9 | — | 0190-sliders.js |
| sliderSet | 12873 | 5 | — | 0190-sliders.js |
| sliderValues | 12878 | 5 | — | 0190-sliders.js |
| sliderShown | 12883 | 1 | — | 0190-sliders.js |
| sliderBox | 12886 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13014 | 22 | — | 0190-sliders.js |
| sliderGif | 13038 | 39 | — | 0190-sliders.js |
| frameWithBand | 13078 | 12 | — | 0190-sliders.js |
| closedCurve | 13092 | 6 | — | 0190-sliders.js |
| selfCrossings | 13104 | 35 | — | 0190-sliders.js |
| crossesItself | 13139 | 38 | — | 0190-sliders.js |
| overlapShare | 13180 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13216 | 1 | — | 0190-sliders.js |
| curveValue | 13217 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13233 | 23 | — | 0190-sliders.js |
| computeCurves | 13256 | 12 | — | 0190-sliders.js |
| curvesBox | 13269 | 8 | — | 0190-sliders.js |
| drawCurves | 13277 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13297 | 10 | — | 0190-sliders.js |
| openPlot | 13307 | 207 | — | 0190-sliders.js |
| openPlotWith | 13522 | 30 | — | 0190-sliders.js |
| askEngine | 13557 | 4 | — | 0190-sliders.js |
| askNumber | 13566 | 4 | — | 0190-sliders.js |
| askText | 13572 | 1 | — | 0190-sliders.js |
| withoutC | 13576 | 8 | — | 0190-sliders.js |
| applyPending | 13585 | 45 | — | 0190-sliders.js |
| compute | 13630 | 98 | — | 0190-sliders.js |
| autoView | 13728 | 50 | — | 0190-sliders.js |
| ctlRoom | 13779 | 4 | — | 0190-sliders.js |
| withoutRoom | 13784 | 5 | — | 0190-sliders.js |
| gifRoom | 13790 | 5 | — | 0190-sliders.js |
| niceStep | 13795 | 6 | — | 0190-sliders.js |
| engineNum | 13802 | 3 | — | 0190-sliders.js |
| fmt | 13806 | 7 | — | 0190-sliders.js |
| gridValues | 13815 | 8 | — | 0190-sliders.js |
| viewOk | 13824 | 4 | — | 0190-sliders.js |
| draw | 13828 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13939 | 27 | — | 0190-sliders.js |
| shortValue | 13968 | 10 | — | 0190-sliders.js |
| zoom | 13978 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14009 | 134 | — | 0190-sliders.js |
| showPoint | 14143 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14169 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14217 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14218 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14223 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14239 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14243 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14244 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14259 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14288 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14298 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14319 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14371 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14375 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14376 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14378 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14382 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14393 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14404 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14414 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14440 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14456 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14477 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14491 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14510 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14528 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14530 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14543 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14572 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14577 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14590 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14598 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14600 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14620 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14643 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14649 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14656 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14675 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14706 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14718 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14731 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14733 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14738 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14744 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14745 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14747 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14748 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14755 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14766 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14794 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14862 | 62 | — | 0230-area.js |
| syncAreaBox | 14925 | 8 | — | 0230-area.js |
| setAreaOpen | 14935 | 11 | — | 0230-area.js |
| revToggled | 14948 | 11 | — | 0230-area.js |
| revFailed | 14967 | 6 | — | 0230-area.js |
| revLit | 14973 | 1 | — | 0230-area.js |
| revTo3d | 14974 | 25 | — | 0230-area.js |
| revHint | 15001 | 13 | — | 0230-area.js |
| revReady | 15016 | 7 | — | 0230-area.js |
| buildShapes | 15027 | 27 | — | 0230-area.js |
| buildShapes2d | 15054 | 1 | — | 0230-area.js |
| drawShape2d | 15057 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15069 | 23 | — | 0230-area.js |
| areaG | 15092 | 1 | — | 0230-area.js |
| areaTyped | 15096 | 1 | — | 0230-area.js |
| areaPairChanged | 15097 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15169 | 16 | — | 0230-area.js |
| findCrossings | 15189 | 35 | — | 0230-area.js |
| crossingsOver | 15227 | 12 | — | 0230-area.js |
| niceNumber | 15241 | 14 | — | 0230-area.js |
| short | 15255 | 1 | — | 0230-area.js |
| numberPart | 15257 | 4 | — | 0230-area.js |
| splitRoots | 15262 | 8 | — | 0230-area.js |
| computeArea | 15273 | 11 | — | 0230-area.js |
| areaNotDrawn | 15285 | 10 | — | 0230-area.js |
| areaKey | 15296 | 4 | — | 0230-area.js |
| showAreaMode | 15300 | 7 | — | 0230-area.js |
| setAreaMode | 15307 | 11 | — | 0230-area.js |
| revealArea | 15319 | 9 | — | 0230-area.js |
| computeAreaOnly | 15329 | 75 | — | 0230-area.js |
| seriesY | 15406 | 11 | — | 0230-area.js |
| drawArea | 15417 | 88 | — | 0230-area.js |
| fmtK | 15506 | 5 | — | 0230-area.js |
| revState | 15512 | 4 | — | 0230-area.js |
| revUndoable | 15516 | 12 | — | 0230-area.js |
| revRestore | 15528 | 7 | — | 0230-area.js |
| revOpen | 15536 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15555 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15556 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15558 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15563 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15575 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15578 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15593 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15627 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15634 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15642 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15663 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15673 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15677 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15732 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15734 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15872 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15899 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15981 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16125 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16157 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16170 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16186 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16187 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16189 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16201 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16214 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16221 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16225 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16236 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16442 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16459 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16624 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16642 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16645 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16669 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16689 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16696 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16721 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16734 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16800 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16913 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16948 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16961 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16991 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17013 | 1 | — | 0260-volume.js |
| shapeTo3d | 17015 | 7 | — | 0260-volume.js |
| buildVolume3d | 17022 | 143 | — | 0260-volume.js |
| volumeAuto | 17167 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17179 | 6 | — | 0260-volume.js |
| drawSphere | 17187 | 26 | — | 0260-volume.js |
| clearVolume | 17214 | 8 | — | 0260-volume.js |
| setVolumeShade | 17224 | 15 | — | 0260-volume.js |
| solidNow | 17247 | 7 | — | 0260-volume.js |
| showSolidValues | 17254 | 17 | — | 0260-volume.js |
| solidRefresh | 17272 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17277 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17284 | 30 | — | 0260-volume.js |
| volumeSetup | 17315 | 10 | — | 0260-volume.js |
| realRegion | 17335 | 10 | — | 0260-volume.js |
| findRealRegion | 17345 | 58 | — | 0260-volume.js |
| signChanges | 17404 | 9 | — | 0260-volume.js |
| polar | 17413 | 1 | — | 0260-volume.js |
| regionExpr | 17416 | 6 | — | 0260-volume.js |
| regionNumeric | 17424 | 10 | — | 0260-volume.js |
| regionDigits | 17435 | 1 | — | 0260-volume.js |
| regionExact | 17441 | 1 | — | 0260-volume.js |
| regionIntegral | 17444 | 9 | — | 0260-volume.js |
| aboutValue | 17454 | 1 | — | 0260-volume.js |
| computeVolume | 17457 | 32 | — | 0260-volume.js |
| encOffer | 17492 | 9 | — | 0260-volume.js |
| computeSurface | 17503 | 64 | — | 0260-volume.js |
| encD | 17590 | 1 | — | 0260-volume.js |
| encGrid | 17592 | 5 | — | 0260-volume.js |
| encParts | 17598 | 22 | — | 0260-volume.js |
| encEdge | 17622 | 14 | — | 0260-volume.js |
| nearSimples | 17637 | 12 | — | 0260-volume.js |
| nearSimple | 17649 | 1 | — | 0260-volume.js |
| shiftSq | 17651 | 1 | — | 0260-volume.js |
| encValues | 17653 | 1 | — | 0260-volume.js |
| encRound | 17655 | 39 | — | 0260-volume.js |
| encRect | 17696 | 33 | — | 0260-volume.js |
| encSum | 17731 | 28 | — | 0260-volume.js |
| encNumeric | 17761 | 6 | — | 0260-volume.js |
| encText | 17768 | 12 | — | 0260-volume.js |
| encExpr | 17782 | 13 | — | 0260-volume.js |
| encIntegral | 17797 | 20 | — | 0260-volume.js |
| encRegion | 17820 | 34 | — | 0260-volume.js |
| computeEnclosed | 17855 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17945 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17946 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17959 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17971 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17992 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17994 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18094 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18167 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18184 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18184 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18186 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18193 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18208 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18216 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18222 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18256 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18266 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18278 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18362 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18368 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18377 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18449 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18451 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18460 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18485 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18516 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18582 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18602 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18615 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18626 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18627 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18633 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18683 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18684 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18690 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18714 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18723 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18754 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18761 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18764 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18771 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18789 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18793 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18817 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18824 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18829 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18830 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19014 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19027 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19077 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19085 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19101 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19135 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19153 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19154 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19161 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19167 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19179 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19184 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19199 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19218 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19239 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19289 | 10 | — | 0290-3d-plot-1.js |
| labText | 19300 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19303 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19304 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19315 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19330 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19335 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19354 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19369 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19398 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19400 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19402 | 1 | — | 0290-3d-plot-1.js |
| digits | 19404 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19414 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19418 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19425 | 29 | — | 0290-3d-plot-1.js |
| digText | 19455 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19464 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19466 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19468 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19472 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19484 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19564 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19573 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19589 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19596 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19769 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19796 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19825 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19846 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19858 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19871 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19884 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19942 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19945 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19974 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20052 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20083 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20124 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20169 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20176 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20182 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20191 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20196 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20202 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20203 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20204 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20208 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20209 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20210 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20218 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20270 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20294 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20351 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20381 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20412 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20436 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20443 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20498 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20505 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20716 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20735 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20778 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20781 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20782 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20784 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20788 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20794 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20909 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20958 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20978 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21113 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21126 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21183 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21304 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21469 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21512 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21712 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21733 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21735 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21746 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21765 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21796 | 1 | — | 0310-3d-plot-3.js |
| pp | 21798 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21801 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21808 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21818 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21825 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21863 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21903 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21911 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21918 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21948 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21950 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21957 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21974 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21988 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22063 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22178 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22248 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22277 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22330 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22355 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22414 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22426 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22678 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22682 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23465 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23478 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23499 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23530 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23750 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23751 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23753 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23762 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23763 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23765 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23768 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23769 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23775 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23786 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23787 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23800 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23833 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23847 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23867 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23890 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23914 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23935 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23950 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23970 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23996 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24006 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24030 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24043 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24069 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24606 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24612 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24614 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24633 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24691 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24695 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24701 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24709 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24721 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24925 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24928 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24931 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24932 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24933 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24959 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24966 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24978 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24987 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25007 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25030 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25036 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25040 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25059 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25097 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25141 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25175 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25177 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25178 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25184 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25186 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25198 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25211 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25223 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25234 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25253 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25266 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25288 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25295 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25307 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25312 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25357 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25385 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25400 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25437 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25505 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25725 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25750 | 14 | — | 0380-user-definitions.js |
| noteNames | 25765 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25781 | 27 | — | 0380-user-definitions.js |
| renameDef | 25812 | 9 | — | 0380-user-definitions.js |
| defsNow | 25822 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25828 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25844 | 1 | — | 0380-user-definitions.js |
| openDefs | 25845 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 25989 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25997 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26016 | 9 | — | 0390-exchange-rates.js |
| openRates | 26025 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26059 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26069 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26070 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26079 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26090 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26100 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26144 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26165 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26177 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26190 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26203 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26204 | 28 | — | 0400-history-search-selection.js |
| selKey | 26237 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26238 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26262 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26287 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26295 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26324 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26332 | 12 | — | 0400-history-search-selection.js |
| selMore | 26344 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26417 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26422 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26434 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26435 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26451 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26460 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26485 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26510 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26524 | 7 | — | 0410-memory-keys.js |
| showMemory | 26531 | 9 | — | 0410-memory-keys.js |
| memOp | 26546 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26563 | 3 | — | 0410-memory-keys.js |
| memAdd | 26566 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26617 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26634 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26644 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26650 | 5 | — | 0420-what-is-new.js |
| closeNews | 26657 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26658 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26703 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26726 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26727 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26730 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26741 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26743 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26772 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26782 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26787 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26796 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26846 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26848 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26864 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26873 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26882 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26900 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26922 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26940 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26949 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26966 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26969 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26975 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26984 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26994 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27005 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27029 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27050 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27051 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27065 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27071 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27077 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27092 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27196 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27203 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27231 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27237 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27246 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27253 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27261 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27263 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27269 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27274 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27279 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27280 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27281 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27290 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27295 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27306 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27313 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27337 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27340 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27357 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27388 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27395 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27398 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27401 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27405 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27416 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27435 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27654 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27672 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27674 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27682 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27685 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27694 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27701 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27708 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27736 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27737 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27741 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27753 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27767 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27829 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27862 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 27950 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27963 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27996 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28060 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28062 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28100 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28107 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28131 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28144 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28148 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28149 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28153 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28212 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28222 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28232 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28330 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28404 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28453 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28527 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28567 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28573 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28631 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28638 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28640 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28660 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28661 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28662 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28664 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28667 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28668 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28714 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28729 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28733 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28739 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28745 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28791 | 1 | — | 0450-conversion.js |
| fuelFrom | 28792 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28795 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28814 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28816 | 5 | — | 0460-statistics-1.js |
| statNum | 28822 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28837 | 5 | — | 0460-statistics-1.js |
| statVal | 28846 | 4 | — | 0460-statistics-1.js |
| statPlain | 28858 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28869 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28881 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28893 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28906 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28913 | 4 | — | 0460-statistics-1.js |
| statMedian | 28923 | 1 | — | 0460-statistics-1.js |
| statSum | 28927 | 5 | — | 0460-statistics-1.js |
| statOne | 28933 | 17 | — | 0460-statistics-1.js |
| allSame | 28953 | 1 | — | 0460-statistics-1.js |
| statLine | 28956 | 17 | — | 0460-statistics-1.js |
| statR2 | 28975 | 10 | — | 0460-statistics-1.js |
| statModels | 28986 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29105 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29115 | 14 | — | 0460-statistics-1.js |
| slipKey | 29157 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29159 | 155 | — | 0460-statistics-1.js |
| importDecode | 29329 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29346 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29367 | 7 | — | 0460-statistics-1.js |
| importParse | 29375 | 33 | — | 0460-statistics-1.js |
| importFailText | 29408 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29419 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29434 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29509 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29533 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29539 | 2 | — | 0460-statistics-1.js |
| noteWord | 29543 | 1 | — | 0460-statistics-1.js |
| noteUses | 29545 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29559 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30230 | 9 | — | 0460-statistics-1.js |
| DISTS | 30240 | 7 | — | 0460-statistics-1.js |
| distCheck | 30249 | 7 | — | 0460-statistics-1.js |
| distPdf | 30257 | 14 | — | 0460-statistics-1.js |
| distMoments | 30292 | 7 | — | 0470-statistics-2.js |
| distRange | 30299 | 8 | — | 0470-statistics-2.js |
| distExpr | 30313 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30330 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30373 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30401 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30417 | 8 | — | 0470-statistics-2.js |
| tickNum | 30425 | 1 | — | 0470-statistics-2.js |
| binStep | 30429 | 10 | — | 0470-statistics-2.js |
| statPoly | 30440 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30461 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30463 | 1 | — | 0470-statistics-2.js |
| statsNow | 30469 | 1 | — | 0470-statistics-2.js |
| statsWith | 30476 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30488 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30511 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30525 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31263 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31650 | 1 | — | 0480-tools-1.js |
| toolMatches | 31651 | 6 | — | 0480-tools-1.js |
| toolTexts | 31662 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31675 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31684 | 4 | — | 0480-tools-1.js |
| toolMoment | 31693 | 1 | — | 0480-tools-1.js |
| toolCopy | 31694 | 1 | — | 0480-tools-1.js |
| toolKeep | 31695 | 1 | — | 0480-tools-1.js |
| toolMemo | 31697 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31698 | 1 | — | 0480-tools-1.js |
| itApi | 31699 | 8 | — | 0480-tools-1.js |
| loadCAD | 31708 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31714 | 4 | — | 0480-tools-1.js |
| cadApi | 31718 | 12 | — | 0480-tools-1.js |
| openCAD | 31730 | 4 | — | 0480-tools-1.js |
| pickCad | 31736 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31761 | 8 | — | 0480-tools-1.js |
| cadArrived | 31769 | 26 | — | 0480-tools-1.js |
| loadAR | 31796 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31799 | 4 | — | 0480-tools-1.js |
| arApi | 31805 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31812 | 3 | — | 0480-tools-1.js |
| loadTech | 31818 | 4 | — | 0480-tools-1.js |
| jsonOf | 31822 | 1 | — | 0480-tools-1.js |
| techApi | 31823 | 23 | — | 0480-tools-1.js |
| openTech | 31846 | 3 | — | 0480-tools-1.js |
| addToolLine | 31851 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31865 | 1 | — | 0480-tools-1.js |
| itKindOf | 31870 | 15 | — | 0480-tools-1.js |
| itWork | 31885 | 4 | — | 0480-tools-1.js |
| itPreview | 31890 | 8 | — | 0480-tools-1.js |
| itCommit | 31899 | 8 | — | 0480-tools-1.js |
| updateItBand | 31910 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31926 | 3 | — | 0480-tools-1.js |
| useTool | 31929 | 11 | — | 0480-tools-1.js |
| toolRow | 31940 | 5 | — | 0480-tools-1.js |
| openTools | 31945 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32011 | 2 | — | 0480-tools-1.js |
| PV | 32014 | 23 | — | 0480-tools-1.js |
| PHYS | 32039 | 144 | — | 0480-tools-1.js |
| sigDigits | 32184 | 8 | — | 0480-tools-1.js |
| sigRound | 32194 | 13 | — | 0480-tools-1.js |
| unitShow | 32208 | 1 | — | 0480-tools-1.js |
| supNum | 32209 | 1 | — | 0480-tools-1.js |
| unitDim | 32212 | 8 | — | 0480-tools-1.js |
| physValue | 32222 | 15 | — | 0480-tools-1.js |
| physParse | 32238 | 6 | — | 0480-tools-1.js |
| physSolve | 32245 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32286 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32487 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32488 | 1 | — | 0480-tools-1.js |
| prRng | 32491 | 5 | — | 0480-tools-1.js |
| prGcd | 32496 | 1 | — | 0480-tools-1.js |
| prQ | 32497 | 1 | — | 0480-tools-1.js |
| prQtext | 32498 | 1 | — | 0480-tools-1.js |
| prPoly | 32501 | 9 | — | 0480-tools-1.js |
| prMake | 32511 | 75 | — | 0480-tools-1.js |
| prSteps | 32587 | 1 | — | 0480-tools-1.js |
| prAsk | 32588 | 6 | — | 0480-tools-1.js |
| prAnswer | 32595 | 8 | — | 0480-tools-1.js |
| prParts | 32604 | 7 | — | 0480-tools-1.js |
| prJudge | 32612 | 23 | — | 0480-tools-1.js |
| prHint | 32636 | 11 | — | 0480-tools-1.js |
| prRedo | 32647 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32648 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32649 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32653 | 2 | — | 0480-tools-1.js |
| prIsIT | 32655 | 1 | — | 0480-tools-1.js |
| prSub | 32656 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32657 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32658 | 76 | — | 0480-tools-1.js |
| prAskIT | 32734 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32760 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32772 | 18 | — | 0480-tools-1.js |
| prHintIT | 32791 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32819 | 32 | — | 0480-tools-1.js |
| itGoName | 32967 | 6 | — | 0490-tools-2.js |
| itGo | 32973 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32978 | 23 | — | 0490-tools-2.js |
| openITIndex | 33001 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33015 | 13 | — | 0490-tools-2.js |
| prPrint | 33028 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33038 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33148 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33232 | 1 | — | 0490-tools-2.js |
| cardOf | 33241 | 1 | — | 0490-tools-2.js |
| levelName | 33242 | 1 | — | 0490-tools-2.js |
| openLearn | 33243 | 30 | — | 0490-tools-2.js |
| cardGraph | 33274 | 34 | — | 0490-tools-2.js |
| cardExample | 33312 | 18 | — | 0490-tools-2.js |
| cardSection | 33330 | 1 | — | 0490-tools-2.js |
| symLearned | 33347 | 1 | — | 0490-tools-2.js |
| symDictInto | 33348 | 26 | — | 0490-tools-2.js |
| symExample | 33378 | 7 | — | 0490-tools-2.js |
| symSlider | 33386 | 25 | — | 0490-tools-2.js |
| openSymCard | 33412 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33439 | 33 | — | 0490-tools-2.js |
| openCard | 33473 | 34 | — | 0490-tools-2.js |
| autoArgs | 33508 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33518 | 27 | — | 0490-tools-2.js |
| keyWhere | 33549 | 8 | — | 0490-tools-2.js |
| howShown | 33557 | 1 | — | 0490-tools-2.js |
| howGo | 33558 | 1 | — | 0490-tools-2.js |
| howRow | 33559 | 9 | — | 0490-tools-2.js |
| cardForLine | 33569 | 24 | — | 0490-tools-2.js |
| cardKeys | 33594 | 1 | — | 0490-tools-2.js |
| cardHow | 33599 | 7 | — | 0490-tools-2.js |
| lsE | 33607 | 1 | — | 0490-tools-2.js |
| lsS | 33608 | 1 | — | 0490-tools-2.js |
| ownText | 33610 | 1 | — | 0490-tools-2.js |
| lessonFill | 33621 | 10 | — | 0490-tools-2.js |
| prHow | 33633 | 1 | — | 0490-tools-2.js |
| unitSheet | 33636 | 10 | — | 0490-tools-2.js |
| newestLine | 33649 | 1 | — | 0490-tools-2.js |
| openToolId | 33650 | 1 | — | 0490-tools-2.js |
| open3dTry | 33651 | 7 | — | 0490-tools-2.js |
| needLine | 33658 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33659 | 36 | — | 0490-tools-2.js |
| openAppCard | 33695 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33714 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33719 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33727 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33739 | 8 | — | 0500-lists.js |
| openLists | 33747 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33757 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33824 | 2 | — | 0510-result-actions.js |
| copyActs | 33826 | 1 | — | 0510-result-actions.js |
| valueSheet | 33827 | 6 | — | 0510-result-actions.js |
| resultSheet | 33841 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33854 | 7 | — | 0510-result-actions.js |
| keepResult | 33868 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34041 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34246 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34283 | 11 | — | 0520-settings.js |
| fitBar | 34300 | 8 | — | 0520-settings.js |
| fitEntry | 34318 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34334 | 10 | — | 0520-settings.js |
| precisionSheet | 34345 | 14 | — | 0520-settings.js |
| cycle | 34359 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34385 | 5 | — | 0530-about.js |
| shareApp | 34391 | 6 | — | 0530-about.js |
| sendFeedback | 34399 | 9 | — | 0530-about.js |
| openAbout | 34408 | 51 | — | 0530-about.js |
| loadLicenses | 34460 | 10 | — | 0530-about.js |
| openLicenses | 34470 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34500 | 1 | — | 0540-pro.js |
| proPrompt | 34506 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34543 | 5 | — | 0540-pro.js |
| openTerms | 34551 | 1 | — | 0540-pro.js |
| cautionLine | 34557 | 4 | — | 0540-pro.js |
| joinSentences | 34562 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34567 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34579 | 1 | — | 0540-pro.js |
| PRO_LINE | 34581 | 24 | — | 0540-pro.js |
| PRO_INFO | 34606 | 32 | — | 0540-pro.js |
| proFeatures | 34642 | 7 | — | 0540-pro.js |
| proIco | 34672 | 6 | — | 0540-pro.js |
| freeFeatures | 34679 | 6 | — | 0540-pro.js |
| openPro | 34685 | 7 | — | 0540-pro.js |
| proStrip | 34696 | 18 | — | 0540-pro.js |
| fillPro | 34714 | 78 | — | 0540-pro.js |
| buyPro | 34792 | 4 | — | 0540-pro.js |
| restorePro | 34796 | 5 | — | 0540-pro.js |
| proChanged | 34802 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34818 | 30 | — | 0550-export.js |
| plainNumber | 34853 | 4 | — | 0550-export.js |
| clearHistImport | 34865 | 4 | histImport | 0550-export.js |
| importHistory | 34869 | 6 | histImport | 0550-export.js |
| csvContext | 34890 | 6 | — | 0550-export.js |
| readContext | 34896 | 13 | — | 0550-export.js |
| mapSnapshot | 34909 | 1 | — | 0550-export.js |
| fitFormOk | 34914 | 1 | — | 0550-export.js |
| histArith | 34920 | 28 | — | 0550-export.js |
| histValueOk | 34948 | 1 | — | 0550-export.js |
| histDec | 34956 | 1 | — | 0550-export.js |
| histKindCell | 34964 | 1 | — | 0550-export.js |
| histValueCell | 34971 | 1 | — | 0550-export.js |
| histSolFits | 34974 | 9 | — | 0550-export.js |
| histValueFits | 34986 | 21 | — | 0550-export.js |
| histToolFromFile | 35011 | 15 | — | 0550-export.js |
| histKeyExpr | 35027 | 1 | — | 0550-export.js |
| histFromComma | 35029 | 7 | — | 0550-export.js |
| histFromFile | 35040 | 6 | — | 0550-export.js |
| histExprFromFile | 35049 | 4 | — | 0550-export.js |
| histMinute | 35055 | 1 | — | 0550-export.js |
| histFileSame | 35068 | 23 | — | 0550-export.js |
| histAnswerKey | 35094 | 6 | — | 0550-export.js |
| histSameLine | 35103 | 2 | — | 0550-export.js |
| renumberRead | 35109 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35124 | 6 | — | 0550-export.js |
| parseHistoryFile | 35131 | 91 | — | 0550-export.js |
| histCsvKey | 35247 | 1 | — | 0550-export.js |
| readHistoryFile | 35256 | 85 | histPinned | 0550-export.js |
| historyFileText | 35345 | 1 | — | 0550-export.js |
| exportHistory | 35348 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35379 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35384 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35392 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35402 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35408 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35417 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35435 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35465 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35488 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35495 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35530 | 7 | — | 0570-back-pause.js |
| resetKeys | 35541 | 5 | — | 0570-back-pause.js |
| resetSheet | 35546 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35571 | 12 | — | 0570-back-pause.js |
| undoReady | 35585 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35589 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35591 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35594 | 7 | — | 0570-back-pause.js |
| resetAll | 35601 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35631 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35640 | 23 | — | 0570-back-pause.js |
| defsOf | 35663 | 1 | — | 0570-back-pause.js |
| namesGone | 35665 | 10 | — | 0570-back-pause.js |
| putBackLater | 35678 | 7 | — | 0570-back-pause.js |
| lostSheet | 35687 | 10 | — | 0570-back-pause.js |
| resetUndo | 35697 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35758 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35767 | 4 | — | 0570-back-pause.js |
| plainObj | 35771 | 1 | — | 0570-back-pause.js |
| keptInner | 35773 | 1 | — | 0570-back-pause.js |
| nameOk | 35775 | 1 | — | 0570-back-pause.js |
| textOk | 35776 | 1 | — | 0570-back-pause.js |
| defVarOk | 35777 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35778 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35781 | 2 | — | 0570-back-pause.js |
| backupValue | 35784 | 57 | — | 0570-back-pause.js |
| backupCheck | 35844 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35893 | 4 | — | 0570-back-pause.js |
| utf8Size | 35918 | 10 | — | 0570-back-pause.js |
| megabytes | 35928 | 1 | — | 0570-back-pause.js |
| groupedInt | 35929 | 1 | — | 0570-back-pause.js |
| backupOver | 35931 | 35 | — | 0570-back-pause.js |
| backupData | 35967 | 24 | — | 0570-back-pause.js |
| backupExport | 35991 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36028 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36042 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36060 | 13 | — | 0570-back-pause.js |
| backupArrived | 36074 | 7 | — | 0570-back-pause.js |
| backupSheet | 36082 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36112 | 1 | — | 0570-back-pause.js |
| defineEach | 36114 | 12 | — | 0570-back-pause.js |
| backupApply | 36126 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36177 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36178 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36211 | 3 | — | 0580-boot.js |
| activeSkin | 36214 | 1 | — | 0580-boot.js |
| skinFace | 36216 | 6 | — | 0580-boot.js |
| openSettingAt | 36223 | 8 | — | 0580-boot.js |
| openThemes | 36232 | 5 | — | 0580-boot.js |
| closeSkinTip | 36242 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36243 | 21 | skinTip | 0580-boot.js |
| tellBars | 36267 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36277 | 7 | — | 0580-boot.js |
| addKeyHint | 36285 | 4 | — | 0580-boot.js |
| syncKeyHints | 36289 | 6 | — | 0580-boot.js |
| fitKeyHints | 36297 | 13 | — | 0580-boot.js |
| applyTheme | 36311 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36342 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36366 | 20 | — | 0580-boot.js |
| chooseLanguage | 36389 | 5 | — | 0580-boot.js |
| langAutoLabel | 36395 | 5 | — | 0580-boot.js |
| langAutoNote | 36400 | 1 | — | 0580-boot.js |
| setLanguage | 36401 | 25 | — | 0580-boot.js |
| boot | 36450 | 28 | — | 0580-boot.js |
| startupMark | 36483 | 8 | — | 0580-boot.js |
| startEngine | 36491 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
