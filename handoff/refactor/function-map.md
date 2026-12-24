# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,579、ページの関数の一番上の関数 1,677、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23552 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31480 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30511 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24944 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5424 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23296 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26382 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32236 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28379 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14090 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35044 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17018 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25596 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22381 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9272 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19689 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33288 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21374 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20459 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17241 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22173 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11669 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30111 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26735 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 33037 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16761 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17804 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4897 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16513 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14793 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11837 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28613 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11011 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26907 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8389 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27035 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30384 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12824 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37207 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5388 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5388 | 3 | 2 | commit, commitWork |
| skinTip | 37272 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5388 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12222 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12824 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35911 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3516 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 27817 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35424 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3516 | 2 | 1 | exprChanged |
| busyTimer | 5388 | 2 | 1 | commitWork |
| flashTimer | 5711 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 787 | 1 | — | 0040-settings.js |
| clampText | 788 | 1 | — | 0040-settings.js |
| textFactor | 789 | 1 | — | 0040-settings.js |
| textScale | 790 | 1 | — | 0040-settings.js |
| histScale | 791 | 1 | — | 0040-settings.js |
| wrapMode | 799 | 1 | — | 0040-settings.js |
| wrapChars | 800 | 1 | — | 0040-settings.js |
| applyWrap | 801 | 5 | — | 0040-settings.js |
| applyTextSize | 810 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 826 | 5 | refitT | 0040-settings.js |
| setTextFactor | 833 | 8 | — | 0040-settings.js |
| saveSettings | 891 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 911 | 4 | — | 0050-number-format.js |
| localeFormat | 918 | 11 | — | 0050-number-format.js |
| groupLike | 936 | 14 | — | 0050-number-format.js |
| applyNumFmt | 951 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 983 | 14 | — | 0050-number-format.js |
| isDigit | 997 | 1 | — | 0050-number-format.js |
| ungroupDots | 1003 | 5 | — | 0050-number-format.js |
| unApart | 1011 | 1 | — | 0050-number-format.js |
| toInternal | 1012 | 12 | — | 0050-number-format.js |
| basedPoint | 1025 | 1 | — | 0050-number-format.js |
| toDisplay | 1030 | 1 | — | 0050-number-format.js |
| answerDisplay | 1032 | 1 | — | 0050-number-format.js |
| withSigns | 1033 | 7 | — | 0050-number-format.js |
| displayed | 1040 | 8 | — | 0050-number-format.js |
| mathSource | 1065 | 13 | — | 0050-number-format.js |
| commaMath | 1079 | 17 | — | 0050-number-format.js |
| decSign | 1097 | 1 | — | 0050-number-format.js |
| digitSpaces | 1109 | 27 | — | 0050-number-format.js |
| groupedRun | 1139 | 11 | — | 0050-number-format.js |
| barsProblem | 1153 | 5 | — | 0050-number-format.js |
| formatProblem | 1159 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1207 | 8 | — | 0060-pro.js |
| proOffered | 1215 | 1 | — | 0060-pro.js |
| hasPro | 1216 | 1 | — | 0060-pro.js |
| proGate | 1287 | 6 | — | 0060-pro.js |
| maxPrecision | 1293 | 1 | — | 0060-pro.js |
| try3dLeft | 1303 | 4 | — | 0060-pro.js |
| can3d | 1307 | 1 | — | 0060-pro.js |
| may3d | 1309 | 1 | — | 0060-pro.js |
| open3dOk | 1311 | 6 | — | 0060-pro.js |
| startTry3d | 1317 | 6 | — | 0060-pro.js |
| endTry3d | 1324 | 7 | — | 0060-pro.js |
| showTry3d | 1331 | 1 | — | 0060-pro.js |
| trycadLeft | 1336 | 1 | — | 0060-pro.js |
| trycadMark | 1340 | 1 | — | 0060-pro.js |
| trycadWasOn | 1341 | 1 | — | 0060-pro.js |
| cadOk | 1342 | 12 | — | 0060-pro.js |
| endTrycad | 1354 | 6 | — | 0060-pro.js |
| left3d | 1362 | 6 | — | 0060-pro.js |
| reviewApi | 1392 | 4 | — | 0060-pro.js |
| reviewRec | 1396 | 1 | — | 0060-pro.js |
| installTime | 1404 | 6 | — | 0060-pro.js |
| reviewWhy | 1411 | 22 | — | 0060-pro.js |
| reviewMoment | 1434 | 6 | — | 0060-pro.js |
| askReview | 1440 | 6 | — | 0060-pro.js |
| reviewNote | 1446 | 1 | — | 0060-pro.js |
| noteUse | 1452 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1457 | 9 | — | 0060-pro.js |
| reviewDone | 1467 | 7 | — | 0060-pro.js |
| decimalsOnly | 1481 | 1 | — | 0060-pro.js |
| optsFor | 1482 | 4 | — | 0060-pro.js |
| addNotes | 1489 | 4 | — | 0060-pro.js |
| exactBeside | 1496 | 4 | — | 0060-pro.js |
| plainerForms | 1500 | 17 | — | 0060-pro.js |
| engineOpts | 1517 | 7 | — | 0060-pro.js |
| timeLimit | 1547 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1565 | 14 | — | 0070-history.js |
| histLineCheck | 1607 | 16 | — | 0070-history.js |
| validAnsNo | 1623 | 1 | — | 0070-history.js |
| histNoOf | 1641 | 1 | — | 0070-history.js |
| numberLines | 1644 | 6 | histNo | 0070-history.js |
| ansSkip | 1659 | 1 | — | 0070-history.js |
| setAnsNos | 1668 | 4 | ansNos | 0070-history.js |
| ansOf | 1674 | 13 | — | 0070-history.js |
| ansFollowHistory | 1689 | 9 | — | 0070-history.js |
| ansOfNow | 1699 | 7 | — | 0070-history.js |
| keepAsAns | 1708 | 15 | — | 0070-history.js |
| ansAgain | 1723 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1746 | 6 | — | 0070-history.js |
| ansNowAt | 1753 | 6 | — | 0070-history.js |
| toAsk | 1774 | 1 | — | 0070-history.js |
| askUses | 1775 | 16 | — | 0070-history.js |
| saveHistoryNow | 1792 | 1 | — | 0070-history.js |
| trimHistory | 1795 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1854 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1860 | 1 | — | 0080-elements-1.js |
| histUser | 1861 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1862 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1888 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1903 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1914 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1936 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1942 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1961 | 1 | — | 0080-elements-1.js |
| pinchApply | 1964 | 9 | — | 0080-elements-1.js |
| freezeLong | 1977 | 9 | — | 0080-elements-1.js |
| thawLong | 1986 | 1 | — | 0080-elements-1.js |
| bindPinch | 1987 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2097 | 1 | — | 0080-elements-1.js |
| makeKey | 2136 | 45 | — | 0080-elements-1.js |
| bindPress | 2184 | 25 | — | 0080-elements-1.js |
| openVarPop | 2212 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2224 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2230 | 1 | — | 0080-elements-1.js |
| symPage | 2234 | 23 | — | 0080-elements-1.js |
| symFields | 2258 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2275 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2321 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2344 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2345 | 12 | — | 0080-elements-1.js |
| foldKeys | 2364 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2380 | 35 | — | 0080-elements-1.js |
| setPage | 2415 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2428 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2441 | 9 | — | 0080-elements-1.js |
| progOn | 2461 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2462 | 4 | — | 0080-elements-1.js |
| progType | 2467 | 7 | — | 0080-elements-1.js |
| progInt | 2475 | 5 | — | 0080-elements-1.js |
| progParts | 2480 | 11 | — | 0080-elements-1.js |
| progBand | 2492 | 10 | progEl | 0080-elements-1.js |
| progSave | 2502 | 1 | — | 0080-elements-1.js |
| rpnClean | 2518 | 10 | — | 0080-elements-1.js |
| rpnItem | 2529 | 8 | — | 0080-elements-1.js |
| rpnLine | 2538 | 1 | — | 0080-elements-1.js |
| rpnFill | 2540 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2547 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2554 | 1 | — | 0080-elements-1.js |
| rpnSave | 2556 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2557 | 1 | — | 0080-elements-1.js |
| rpnKey | 2561 | 7 | — | 0080-elements-1.js |
| rpnArg | 2571 | 14 | — | 0080-elements-1.js |
| rpnWork | 2588 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2598 | 1 | — | 0080-elements-1.js |
| rpnTake | 2599 | 15 | — | 0080-elements-1.js |
| rpnOp | 2614 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2639 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2650 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2661 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2667 | 7 | — | 0080-elements-1.js |
| rpnShown | 2678 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2691 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2720 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2723 | 6 | — | 0080-elements-1.js |
| progRefresh | 2730 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2735 | 37 | — | 0080-elements-1.js |
| offerUndo | 2781 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2786 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2804 | 8 | — | 0080-elements-1.js |
| nfOpts | 2816 | 1 | — | 0080-elements-1.js |
| tgt | 2820 | 1 | — | 0080-elements-1.js |
| boxed | 2820 | 1 | — | 0080-elements-1.js |
| targetChanged | 2821 | 1 | — | 0080-elements-1.js |
| boxSelected | 2823 | 1 | — | 0080-elements-1.js |
| insert | 2824 | 32 | — | 0080-elements-1.js |
| naturalKey | 2861 | 17 | — | 0080-elements-1.js |
| naturalMove | 2880 | 11 | — | 0080-elements-1.js |
| mlOn | 2899 | 1 | — | 0080-elements-1.js |
| mlSetup | 2910 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2941 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2943 | 1 | — | 0080-elements-1.js |
| mlFromField | 2947 | 22 | — | 0080-elements-1.js |
| mlPlain | 2969 | 5 | — | 0080-elements-1.js |
| mlChanged | 2976 | 9 | — | 0080-elements-1.js |
| mlText | 2985 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2986 | 2 | — | 0080-elements-1.js |
| mlWords | 2989 | 5 | — | 0080-elements-1.js |
| mlInsert | 2995 | 10 | — | 0080-elements-1.js |
| mlAction | 3006 | 8 | — | 0080-elements-1.js |
| action | 3014 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3107 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3226 | 14 | — | 0080-elements-1.js |
| autosize | 3240 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3262 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3269 | 15 | — | 0080-elements-1.js |
| revealX | 3284 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3307 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3342 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3343 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3377 | 1 | — | 0086-key-modes.js |
| kmParen | 3379 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3385 | 5 | — | 0086-key-modes.js |
| kmBuild | 3390 | 12 | — | 0086-key-modes.js |
| kmTitle | 3402 | 1 | — | 0086-key-modes.js |
| kmChoose | 3403 | 5 | — | 0086-key-modes.js |
| kmSet | 3408 | 4 | — | 0086-key-modes.js |
| kmSync | 3413 | 22 | — | 0086-key-modes.js |
| kmLeave | 3436 | 1 | — | 0086-key-modes.js |
| focusExpr | 3437 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3450 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3469 | 9 | — | 0090-elements-2.js |
| givenExpr | 3485 | 21 | — | 0090-elements-2.js |
| normalizeField | 3506 | 7 | — | 0090-elements-2.js |
| noteField | 3523 | 9 | — | 0090-elements-2.js |
| stepField | 3532 | 13 | — | 0090-elements-2.js |
| syncTyping | 3547 | 1 | — | 0090-elements-2.js |
| exprChanged | 3548 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3569 | 1 | — | 0090-elements-2.js |
| asRead | 3570 | 1 | — | 0090-elements-2.js |
| treeProblem | 3572 | 17 | — | 0090-elements-2.js |
| isOpen | 3590 | 1 | — | 0090-elements-2.js |
| updateMathView | 3594 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3624 | 9 | — | 0090-elements-2.js |
| mathMarks | 3636 | 9 | — | 0090-elements-2.js |
| naturalSource | 3649 | 8 | — | 0090-elements-2.js |
| revealAt | 3657 | 10 | — | 0090-elements-2.js |
| revealIn | 3668 | 5 | — | 0090-elements-2.js |
| inputNotes | 3705 | 75 | — | 0090-elements-2.js |
| withNotes | 3782 | 10 | — | 0090-elements-2.js |
| previewFor | 3794 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3819 | 9 | — | 0090-elements-2.js |
| previewRefs | 3831 | 9 | — | 0090-elements-2.js |
| runPreview | 3840 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3877 | 16 | — | 0090-elements-2.js |
| shownText | 3894 | 6 | — | 0090-elements-2.js |
| displayResult | 3900 | 6 | — | 0090-elements-2.js |
| copyResultText | 3908 | 5 | — | 0090-elements-2.js |
| latexOf | 3916 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3950 | 20 | — | 0090-elements-2.js |
| ungroupText | 3972 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3978 | 4 | — | 0090-elements-2.js |
| resultText | 3982 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3993 | 40 | — | 0090-elements-2.js |
| supText | 4046 | 1 | — | 0090-elements-2.js |
| topApprox | 4048 | 13 | — | 0090-elements-2.js |
| resultLines | 4062 | 7 | — | 0090-elements-2.js |
| hasUnits | 4070 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4076 | 7 | — | 0090-elements-2.js |
| numberNodes | 4086 | 41 | — | 0090-elements-2.js |
| plainInto | 4128 | 14 | — | 0090-elements-2.js |
| groupText | 4148 | 14 | — | 0090-elements-2.js |
| mathWords | 4166 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4230 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4261 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4298 | 7 | — | 0090-elements-2.js |
| showResult | 4305 | 20 | — | 0090-elements-2.js |
| showReply | 4325 | 1 | — | 0090-elements-2.js |
| fitLines | 4328 | 33 | — | 0090-elements-2.js |
| isMathWord | 4364 | 1 | — | 0090-elements-2.js |
| mathResult | 4367 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4578 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4579 | 6 | — | 0090-elements-2.js |
| argNames | 4649 | 7 | — | 0090-elements-2.js |
| kindText | 4656 | 7 | — | 0090-elements-2.js |
| localMessage | 4665 | 16 | — | 0090-elements-2.js |
| sayable | 4689 | 1 | — | 0090-elements-2.js |
| POLE | 4690 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4691 | 1 | — | 0090-elements-2.js |
| typedCall | 4693 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4697 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4708 | 1 | — | 0100-giac-1.js |
| casKind | 4712 | 4 | — | 0100-giac-1.js |
| lateReply | 4716 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4718 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4729 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4730 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4740 | 7 | — | 0100-giac-1.js |
| casHint | 4748 | 13 | — | 0100-giac-1.js |
| casLoad | 4764 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4768 | 9 | — | 0100-giac-1.js |
| casFailText | 4779 | 1 | — | 0100-giac-1.js |
| casPlain | 4786 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4787 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4792 | 6 | — | 0100-giac-1.js |
| casChecks | 4801 | 1 | — | 0100-giac-1.js |
| casSame | 4802 | 1 | — | 0100-giac-1.js |
| casClose | 4802 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4803 | 1 | — | 0100-giac-1.js |
| casCheck | 4803 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4810 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4840 | 21 | — | 0100-giac-1.js |
| casAngled | 4866 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4872 | 12 | — | 0100-giac-1.js |
| casSigned | 4887 | 9 | — | 0100-giac-1.js |
| casTry | 4897 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5043 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5066 | 64 | — | 0100-giac-1.js |
| whyNone | 5131 | 6 | — | 0100-giac-1.js |
| topArgs | 5138 | 10 | — | 0100-giac-1.js |
| orderNote | 5150 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5153 | 1 | — | 0100-giac-1.js |
| engineForm | 5154 | 1 | — | 0100-giac-1.js |
| exactAgain | 5165 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5176 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5214 | 15 | — | 0100-giac-1.js |
| quantityName | 5229 | 1 | — | 0100-giac-1.js |
| dimText | 5231 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5243 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5248 | 25 | — | 0100-giac-1.js |
| showPreview | 5281 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5293 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5294 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5295 | 36 | — | 0100-giac-1.js |
| inchHint | 5334 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5345 | 1 | — | 0100-giac-1.js |
| symbolNote | 5348 | 21 | — | 0100-giac-1.js |
| inchNote | 5369 | 11 | — | 0100-giac-1.js |
| cutMessage | 5381 | 6 | — | 0100-giac-1.js |
| commit | 5405 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5421 | 3 | — | 0100-giac-1.js |
| commitWork | 5424 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5705 | 1 | — | 0100-giac-1.js |
| keptStale | 5706 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5708 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5712 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5722 | 12 | — | 0100-giac-1.js |
| keepLine | 5734 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5775 | 20 | — | 0100-giac-1.js |
| releaseKept | 5797 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5829 | 1 | — | 0100-giac-1.js |
| keptCut | 5836 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5887 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5912 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5922 | 16 | — | 0100-giac-1.js |
| definitionMade | 5938 | 24 | — | 0100-giac-1.js |
| setInput | 5962 | 12 | — | 0100-giac-1.js |
| hasAns | 5980 | 1 | — | 0110-giac-2.js |
| ansResolved | 5981 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6002 | 7 | — | 0110-giac-2.js |
| announce | 6034 | 7 | — | 0110-giac-2.js |
| formBoxes | 6067 | 1 | — | 0110-giac-2.js |
| cfRow | 6069 | 1 | — | 0110-giac-2.js |
| cfCol | 6070 | 1 | — | 0110-giac-2.js |
| cfOp | 6071 | 1 | — | 0110-giac-2.js |
| cfBig | 6072 | 1 | — | 0110-giac-2.js |
| cfT | 6073 | 1 | — | 0110-giac-2.js |
| cfLbl | 6074 | 1 | — | 0110-giac-2.js |
| textWidth | 6174 | 1 | — | 0110-giac-2.js |
| cfTeX | 6176 | 1 | — | 0110-giac-2.js |
| renderTeX | 6177 | 4 | — | 0110-giac-2.js |
| scanBox | 6185 | 11 | — | 0110-giac-2.js |
| boxText | 6197 | 5 | — | 0110-giac-2.js |
| asUnknown | 6205 | 5 | — | 0110-giac-2.js |
| formUnknown | 6213 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6215 | 9 | — | 0110-giac-2.js |
| formVar | 6225 | 5 | — | 0110-giac-2.js |
| formValue | 6230 | 10 | — | 0110-giac-2.js |
| eqNames | 6241 | 4 | — | 0110-giac-2.js |
| countEq | 6245 | 1 | — | 0110-giac-2.js |
| formProblems | 6247 | 36 | — | 0110-giac-2.js |
| formMissing | 6284 | 9 | — | 0110-giac-2.js |
| openForm | 6294 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6417 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6479 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6503 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6553 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6557 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6592 | 7 | — | 0110-giac-2.js |
| showCellPos | 6599 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6604 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6633 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6643 | 1 | — | 0110-giac-2.js |
| buildEquations | 6644 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6678 | 2 | — | 0110-giac-2.js |
| removeEquation | 6680 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6691 | 6 | — | 0110-giac-2.js |
| eqSide | 6698 | 5 | — | 0110-giac-2.js |
| solveExpr | 6703 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6717 | 4 | — | 0110-giac-2.js |
| closeForm | 6721 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6733 | 4 | — | 0110-giac-2.js |
| focusBox | 6740 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6749 | 11 | — | 0110-giac-2.js |
| formEnter | 6763 | 17 | — | 0110-giac-2.js |
| formChanged | 6780 | 68 | — | 0110-giac-2.js |
| revealResult | 6852 | 14 | — | 0110-giac-2.js |
| formInsert | 6867 | 17 | — | 0110-giac-2.js |
| formCalculate | 6884 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6917 | 8 | — | 0110-giac-2.js |
| formRestore | 6925 | 8 | — | 0110-giac-2.js |
| formRemember | 6934 | 19 | — | 0110-giac-2.js |
| keepDraft | 6956 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6961 | 5 | — | 0110-giac-2.js |
| formStep | 6967 | 14 | — | 0110-giac-2.js |
| formClear | 6981 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6992 | 23 | — | 0110-giac-2.js |
| matrixCells | 7016 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7026 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7039 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7056 | 11 | — | 0110-giac-2.js |
| pasteValue | 7069 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7077 | 10 | — | 0110-giac-2.js |
| pastedValues | 7088 | 12 | — | 0110-giac-2.js |
| pasteText | 7102 | 6 | — | 0110-giac-2.js |
| clipApi | 7111 | 1 | — | 0110-giac-2.js |
| clipShow | 7114 | 4 | — | 0110-giac-2.js |
| clipLook | 7118 | 8 | — | 0110-giac-2.js |
| clipPaste | 7126 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7139 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7206 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7215 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7244 | 27 | — | 0110-giac-2.js |
| parseBlock | 7271 | 17 | — | 0110-giac-2.js |
| formPaste | 7288 | 42 | — | 0110-giac-2.js |
| splitTop | 7332 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7343 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7386 | 9 | — | 0110-giac-2.js |
| hasX | 7401 | 1 | — | 0110-giac-2.js |
| r6 | 7402 | 1 | — | 0110-giac-2.js |
| eqVars | 7403 | 4 | — | 0110-giac-2.js |
| formGraphable | 7407 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7427 | 12 | — | 0110-giac-2.js |
| around | 7439 | 1 | — | 0110-giac-2.js |
| pairText | 7440 | 1 | — | 0110-giac-2.js |
| formGraph | 7441 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7525 | 11 | — | 0120-giac-3.js |
| plotSystem | 7537 | 15 | — | 0120-giac-3.js |
| matrixRows | 7563 | 15 | — | 0120-giac-3.js |
| graphRoute | 7578 | 39 | — | 0120-giac-3.js |
| graphOf | 7617 | 23 | — | 0120-giac-3.js |
| graphLabel | 7641 | 2 | — | 0120-giac-3.js |
| plottable | 7648 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7657 | 1 | — | 0120-giac-3.js |
| beforeClose | 7659 | 4 | — | 0120-giac-3.js |
| selectBox | 7665 | 17 | — | 0120-giac-3.js |
| firstPart | 7684 | 1 | — | 0120-giac-3.js |
| referenceParts | 7698 | 1 | — | 0120-giac-3.js |
| referenceText | 7699 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7700 | 1 | — | 0120-giac-3.js |
| lineRefs | 7702 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7703 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7730 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7751 | 22 | — | 0120-giac-3.js |
| putAns | 7777 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7788 | 1 | — | 0120-giac-3.js |
| isOwnName | 7799 | 1 | — | 0120-giac-3.js |
| ansApart | 7800 | 1 | — | 0120-giac-3.js |
| ansFixed | 7801 | 12 | — | 0120-giac-3.js |
| ansNot | 7813 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7827 | 1 | — | 0120-giac-3.js |
| hasConstant | 7858 | 4 | — | 0120-giac-3.js |
| rowValue | 7863 | 9 | — | 0120-giac-3.js |
| insertText | 7875 | 1 | — | 0120-giac-3.js |
| wrapValue | 7876 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7879 | 7 | — | 0120-giac-3.js |
| roundHowText | 7887 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7893 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7899 | 1 | — | 0120-giac-3.js |
| sureZeros | 7904 | 5 | — | 0120-giac-3.js |
| farFrom | 7910 | 8 | — | 0120-giac-3.js |
| halfUlp | 7919 | 1 | — | 0120-giac-3.js |
| keptValue | 7927 | 8 | — | 0120-giac-3.js |
| applyUnc | 7937 | 1 | — | 0120-giac-3.js |
| settlePM | 7942 | 1 | — | 0120-giac-3.js |
| settleUnc | 7947 | 23 | — | 0120-giac-3.js |
| pmRight | 7987 | 1 | — | 0120-giac-3.js |
| lossKind | 7988 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8003 | 1 | — | 0120-giac-3.js |
| lossFound | 8007 | 18 | — | 0120-giac-3.js |
| settleLoss | 8027 | 35 | — | 0120-giac-3.js |
| lossPreview | 8064 | 6 | — | 0120-giac-3.js |
| decParts | 8072 | 1 | — | 0120-giac-3.js |
| sigDigits | 8074 | 1 | — | 0120-giac-3.js |
| roundSig | 8076 | 1 | — | 0120-giac-3.js |
| decAgree | 8078 | 1 | — | 0120-giac-3.js |
| curPrecision | 8080 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8084 | 1 | — | 0120-giac-3.js |
| ansBack | 8100 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8118 | 1 | — | 0120-giac-3.js |
| bigGet | 8124 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8127 | 1 | — | 0120-giac-3.js |
| bigTried | 8128 | 1 | — | 0120-giac-3.js |
| hpGet | 8129 | 1 | — | 0120-giac-3.js |
| selUnc | 8133 | 5 | — | 0120-giac-3.js |
| lineUsable | 8139 | 1 | — | 0120-giac-3.js |
| refApprox | 8141 | 7 | — | 0120-giac-3.js |
| refineRefs | 8152 | 36 | — | 0120-giac-3.js |
| askExact | 8194 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8202 | 10 | — | 0120-giac-3.js |
| knowSure | 8214 | 26 | — | 0120-giac-3.js |
| sureRefs | 8241 | 6 | — | 0120-giac-3.js |
| lineAgain | 8252 | 1 | — | 0120-giac-3.js |
| ungrouped | 8253 | 1 | — | 0120-giac-3.js |
| bigExact | 8254 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8295 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8307 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8313 | 4 | — | 0120-giac-3.js |
| insertResult | 8318 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8356 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8365 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8367 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8373 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8374 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8382 | 1 | — | 0120-giac-3.js |
| renderHistory | 8390 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8429 | 4 | — | 0120-giac-3.js |
| drawOlder | 8433 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8448 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8452 | 12 | — | 0120-giac-3.js |
| historyItem | 8465 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8528 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8554 | 16 | — | 0120-giac-3.js |
| oneItems | 8577 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8578 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8579 | 11 | — | 0120-giac-3.js |
| oneLines | 8590 | 14 | — | 0120-giac-3.js |
| edgeFade | 8606 | 6 | — | 0120-giac-3.js |
| fadeSel | 8616 | 1 | — | 0120-giac-3.js |
| fadesIn | 8617 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8630 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8642 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8673 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8725 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8726 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8734 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8769 | 1 | — | 0120-giac-3.js |
| historyMenu | 8770 | 93 | — | 0120-giac-3.js |
| functionOfX | 8866 | 8 | — | 0120-giac-3.js |
| outerParens | 8875 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8894 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8953 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8963 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8973 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8986 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8990 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9002 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9004 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9017 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9020 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9040 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9046 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9047 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9054 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9084 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9085 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9089 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9107 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9225 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9272 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9463 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9525 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9560 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9581 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10695 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10709 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10712 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10718 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10719 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10736 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10740 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10741 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10753 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10763 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10825 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10865 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10995 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11037 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11044 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11045 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11057 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11058 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11059 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11060 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11066 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11092 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11103 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11117 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11183 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11225 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11234 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11243 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11252 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11262 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11276 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11292 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11297 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11309 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11310 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11312 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11315 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11321 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11334 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11335 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11337 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11344 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11362 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11373 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11378 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11392 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11408 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11415 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11423 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11424 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11473 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11475 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11519 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11537 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11545 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11566 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11567 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11580 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11596 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11630 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11644 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11651 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11652 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11664 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11669 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11829 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11839 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11857 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11866 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11887 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11893 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11914 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11920 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11930 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11945 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11977 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11982 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12021 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12051 | 4 | — | 0150-a-line-of-the.js |
| layers | 12055 | 17 | — | 0150-a-line-of-the.js |
| panel | 12074 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12119 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12194 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12202 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12223 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12228 | 14 | — | 0160-examples.js |
| runStarter | 12242 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12252 | 1 | — | 0160-examples.js |
| useExample | 12394 | 5 | — | 0160-examples.js |
| openExamples | 12399 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12433 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12473 | 7 | — | 0170-catalogs.js |
| catName | 12517 | 1 | — | 0170-catalogs.js |
| openCatalog | 12670 | 73 | — | 0170-catalogs.js |
| localName | 12748 | 8 | — | 0170-catalogs.js |
| catalogRow | 12756 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12797 | 11 | — | 0170-catalogs.js |
| useItem | 12808 | 5 | — | 0170-catalogs.js |
| unitText | 12850 | 5 | — | 0170-catalogs.js |
| loadSugData | 12855 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12862 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12890 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12906 | 15 | — | 0170-catalogs.js |
| unitsIn | 12923 | 14 | — | 0170-catalogs.js |
| unitNote | 12937 | 1 | — | 0170-catalogs.js |
| conversionChips | 12972 | 13 | — | 0170-catalogs.js |
| nameChips | 12987 | 40 | — | 0170-catalogs.js |
| unitCategory | 13028 | 4 | — | 0170-catalogs.js |
| showSuggest | 13032 | 11 | — | 0170-catalogs.js |
| applySuggest | 13044 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13065 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13107 | 62 | — | 0170-catalogs.js |
| argContext | 13175 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13193 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13230 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13258 | 1 | — | 0180-plot.js |
| topParts | 13260 | 12 | — | 0180-plot.js |
| topEquals | 13273 | 9 | — | 0180-plot.js |
| polarText | 13283 | 1 | — | 0180-plot.js |
| lineItems | 13285 | 28 | — | 0180-plot.js |
| equal2dKey | 13317 | 1 | — | 0180-plot.js |
| equal2dFor | 13318 | 9 | — | 0180-plot.js |
| plotItems | 13327 | 7 | — | 0180-plot.js |
| itemDefines | 13337 | 1 | — | 0180-plot.js |
| boxKind | 13352 | 1 | — | 0180-plot.js |
| tRange | 13354 | 1 | — | 0180-plot.js |
| sampleCurve | 13356 | 28 | — | 0180-plot.js |
| marchCells | 13386 | 48 | — | 0180-plot.js |
| gridAxis | 13434 | 1 | — | 0180-plot.js |
| computeImplicit | 13436 | 50 | — | 0180-plot.js |
| implicitWindow | 13487 | 8 | — | 0180-plot.js |
| shownExpr | 13498 | 1 | — | 0180-plot.js |
| setItems | 13499 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13539 | 1 | — | 0190-sliders.js |
| fkLetters | 13542 | 4 | — | 0190-sliders.js |
| sliderLetters | 13546 | 10 | — | 0190-sliders.js |
| withSliders | 13557 | 4 | — | 0190-sliders.js |
| sliderOf | 13564 | 9 | — | 0190-sliders.js |
| sliderSet | 13573 | 5 | — | 0190-sliders.js |
| sliderValues | 13578 | 5 | — | 0190-sliders.js |
| sliderShown | 13583 | 1 | — | 0190-sliders.js |
| sliderBox | 13586 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13714 | 22 | — | 0190-sliders.js |
| sliderGif | 13738 | 39 | — | 0190-sliders.js |
| frameWithBand | 13778 | 12 | — | 0190-sliders.js |
| closedCurve | 13792 | 6 | — | 0190-sliders.js |
| selfCrossings | 13804 | 35 | — | 0190-sliders.js |
| crossesItself | 13839 | 38 | — | 0190-sliders.js |
| polarCover | 13886 | 40 | — | 0190-sliders.js |
| overlapShare | 13926 | 38 | — | 0190-sliders.js |
| polarAreaParts | 13966 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 13997 | 1 | — | 0190-sliders.js |
| curveValue | 13998 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14016 | 23 | — | 0190-sliders.js |
| computeCurves | 14039 | 12 | — | 0190-sliders.js |
| curvesBox | 14052 | 8 | — | 0190-sliders.js |
| drawCurves | 14060 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14080 | 10 | — | 0190-sliders.js |
| openPlot | 14090 | 212 | — | 0190-sliders.js |
| openPlotWith | 14310 | 30 | — | 0190-sliders.js |
| askEngine | 14345 | 4 | — | 0190-sliders.js |
| askNumber | 14354 | 4 | — | 0190-sliders.js |
| askText | 14360 | 1 | — | 0190-sliders.js |
| withoutC | 14364 | 8 | — | 0190-sliders.js |
| applyPending | 14373 | 45 | — | 0190-sliders.js |
| compute | 14418 | 98 | — | 0190-sliders.js |
| autoView | 14516 | 50 | — | 0190-sliders.js |
| ctlRoom | 14567 | 4 | — | 0190-sliders.js |
| withoutRoom | 14572 | 5 | — | 0190-sliders.js |
| gifRoom | 14578 | 5 | — | 0190-sliders.js |
| niceStep | 14583 | 6 | — | 0190-sliders.js |
| fmt | 14590 | 7 | — | 0190-sliders.js |
| gridValues | 14599 | 8 | — | 0190-sliders.js |
| viewOk | 14608 | 4 | — | 0190-sliders.js |
| draw | 14612 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14723 | 27 | — | 0190-sliders.js |
| shortValue | 14752 | 10 | — | 0190-sliders.js |
| zoom | 14762 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14793 | 134 | — | 0190-sliders.js |
| showPoint | 14927 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14953 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15001 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15002 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15007 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15023 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15027 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15028 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15043 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15072 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15082 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15103 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15155 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15159 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15166 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15177 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15188 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15198 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15224 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15240 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15261 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15275 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15294 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15312 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15314 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15327 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15354 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15356 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15361 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15374 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15384 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15404 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15427 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15433 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15440 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15459 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15490 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15502 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15515 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15517 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15522 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15528 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15529 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15531 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15532 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15539 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15550 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15578 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15646 | 62 | — | 0230-area.js |
| syncAreaBox | 15709 | 8 | — | 0230-area.js |
| setAreaOpen | 15719 | 11 | — | 0230-area.js |
| revToggled | 15732 | 11 | — | 0230-area.js |
| revFailed | 15751 | 6 | — | 0230-area.js |
| revLit | 15757 | 1 | — | 0230-area.js |
| revTo3d | 15758 | 25 | — | 0230-area.js |
| revHint | 15785 | 13 | — | 0230-area.js |
| revReady | 15800 | 7 | — | 0230-area.js |
| buildShapes | 15811 | 27 | — | 0230-area.js |
| buildShapes2d | 15838 | 1 | — | 0230-area.js |
| drawShape2d | 15841 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15853 | 23 | — | 0230-area.js |
| areaG | 15876 | 1 | — | 0230-area.js |
| areaTyped | 15880 | 1 | — | 0230-area.js |
| areaPairChanged | 15881 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15953 | 16 | — | 0230-area.js |
| findCrossings | 15973 | 35 | — | 0230-area.js |
| crossingsOver | 16011 | 12 | — | 0230-area.js |
| niceNumber | 16025 | 14 | — | 0230-area.js |
| short | 16039 | 1 | — | 0230-area.js |
| splitRoots | 16041 | 8 | — | 0230-area.js |
| computeArea | 16052 | 11 | — | 0230-area.js |
| areaNotDrawn | 16064 | 10 | — | 0230-area.js |
| areaKey | 16075 | 4 | — | 0230-area.js |
| showAreaMode | 16079 | 7 | — | 0230-area.js |
| setAreaMode | 16086 | 11 | — | 0230-area.js |
| revealArea | 16098 | 9 | — | 0230-area.js |
| computeAreaOnly | 16108 | 75 | — | 0230-area.js |
| seriesY | 16185 | 11 | — | 0230-area.js |
| drawArea | 16196 | 88 | — | 0230-area.js |
| fmtK | 16285 | 5 | — | 0230-area.js |
| revState | 16291 | 4 | — | 0230-area.js |
| revUndoable | 16295 | 12 | — | 0230-area.js |
| revRestore | 16307 | 7 | — | 0230-area.js |
| revOpen | 16315 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16334 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16335 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16337 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16342 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16354 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16357 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16372 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16406 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16413 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16421 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16442 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16452 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16456 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16511 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16513 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16651 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16678 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16761 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16907 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16939 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16952 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16968 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16969 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16971 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16983 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16996 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17003 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17007 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17018 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17224 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17241 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17406 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17424 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17427 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17451 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17471 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17478 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17503 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17516 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17582 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17695 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17730 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17743 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17773 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17795 | 1 | — | 0260-volume.js |
| shapeTo3d | 17797 | 7 | — | 0260-volume.js |
| buildVolume3d | 17804 | 143 | — | 0260-volume.js |
| volumeAuto | 17949 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17961 | 6 | — | 0260-volume.js |
| drawSphere | 17969 | 26 | — | 0260-volume.js |
| clearVolume | 17996 | 8 | — | 0260-volume.js |
| setVolumeShade | 18006 | 15 | — | 0260-volume.js |
| solidNow | 18029 | 7 | — | 0260-volume.js |
| showSolidValues | 18036 | 17 | — | 0260-volume.js |
| solidRefresh | 18054 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18059 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18066 | 30 | — | 0260-volume.js |
| volumeSetup | 18097 | 10 | — | 0260-volume.js |
| realRegion | 18117 | 10 | — | 0260-volume.js |
| findRealRegion | 18127 | 58 | — | 0260-volume.js |
| signChanges | 18186 | 9 | — | 0260-volume.js |
| polar | 18195 | 1 | — | 0260-volume.js |
| regionExpr | 18198 | 6 | — | 0260-volume.js |
| regionNumeric | 18206 | 10 | — | 0260-volume.js |
| regionDigits | 18217 | 1 | — | 0260-volume.js |
| regionExact | 18223 | 1 | — | 0260-volume.js |
| regionIntegral | 18226 | 9 | — | 0260-volume.js |
| aboutValue | 18236 | 1 | — | 0260-volume.js |
| computeVolume | 18239 | 32 | — | 0260-volume.js |
| encOffer | 18274 | 9 | — | 0260-volume.js |
| computeSurface | 18285 | 64 | — | 0260-volume.js |
| encD | 18372 | 1 | — | 0260-volume.js |
| encGrid | 18374 | 5 | — | 0260-volume.js |
| encParts | 18380 | 22 | — | 0260-volume.js |
| encEdge | 18404 | 14 | — | 0260-volume.js |
| nearSimples | 18419 | 12 | — | 0260-volume.js |
| nearSimple | 18431 | 1 | — | 0260-volume.js |
| shiftSq | 18433 | 1 | — | 0260-volume.js |
| encValues | 18435 | 1 | — | 0260-volume.js |
| encRound | 18437 | 39 | — | 0260-volume.js |
| encRect | 18478 | 33 | — | 0260-volume.js |
| encSum | 18513 | 28 | — | 0260-volume.js |
| encNumeric | 18543 | 6 | — | 0260-volume.js |
| encText | 18550 | 12 | — | 0260-volume.js |
| encExpr | 18564 | 13 | — | 0260-volume.js |
| encIntegral | 18579 | 20 | — | 0260-volume.js |
| encRegion | 18602 | 34 | — | 0260-volume.js |
| computeEnclosed | 18637 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18727 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18728 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18741 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18753 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18774 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18776 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18876 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18949 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18966 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18966 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18968 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18975 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18990 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18998 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19004 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19038 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19048 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19060 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19144 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19150 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19159 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19238 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19240 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19249 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19274 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19305 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19371 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19391 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19404 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19415 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19416 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19422 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19480 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19481 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19481 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19482 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19483 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19484 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19485 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19522 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19536 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19537 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19543 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19567 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19576 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19611 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19618 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19621 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19628 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19646 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19650 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19676 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19683 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19688 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19689 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19877 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19890 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19940 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19948 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19964 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19998 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20016 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20017 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20024 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20030 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20042 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20047 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20062 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20081 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20102 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20152 | 10 | — | 0290-3d-plot-1.js |
| labText | 20163 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20166 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20167 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20178 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20193 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20198 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20217 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20232 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20261 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20263 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20265 | 1 | — | 0290-3d-plot-1.js |
| digits | 20267 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20277 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20281 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20288 | 29 | — | 0290-3d-plot-1.js |
| digText | 20318 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20327 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20329 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20331 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20335 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20347 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20427 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20436 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20452 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20459 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20632 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20659 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20688 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20709 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20721 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20734 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20747 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20805 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20808 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20837 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20915 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20946 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20987 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21032 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21039 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21045 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21054 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21059 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21065 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21066 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21067 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21071 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21072 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21073 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21081 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21133 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21157 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21214 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21244 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21277 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21301 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21308 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21367 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21374 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21585 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21604 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21647 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21650 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21651 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21653 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21657 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21663 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21778 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21827 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21847 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21982 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21995 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22052 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22173 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22338 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22381 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22582 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22603 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22605 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22616 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22635 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22666 | 1 | — | 0310-3d-plot-3.js |
| pp | 22668 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22671 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22678 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22688 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22695 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22733 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22773 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22781 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22788 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22818 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22820 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22827 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22844 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22858 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22933 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23048 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23118 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23147 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23200 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23225 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23284 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23296 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23548 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23552 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24339 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24352 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24373 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24404 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24624 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24625 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24627 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24636 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24637 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24639 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24642 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24643 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24649 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24660 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24661 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24674 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24707 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24721 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24741 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24764 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24788 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24809 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24824 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24844 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24870 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24881 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24905 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24918 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24944 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25481 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25487 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25489 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25508 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25566 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25570 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25576 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25584 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25596 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25802 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25805 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25808 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25809 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25810 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25836 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25843 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25855 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25864 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25884 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25907 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25913 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25917 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25936 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25974 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26018 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26052 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26054 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26055 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26061 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26063 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26075 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26088 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26100 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26111 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26130 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26143 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26165 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26172 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26184 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26189 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26234 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26262 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26277 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26314 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26382 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26602 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26627 | 14 | — | 0380-user-definitions.js |
| noteNames | 26642 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26661 | 8 | — | 0380-user-definitions.js |
| noArgument | 26670 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26671 | 27 | — | 0380-user-definitions.js |
| renameDef | 26702 | 9 | — | 0380-user-definitions.js |
| defsNow | 26712 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26718 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26734 | 1 | — | 0380-user-definitions.js |
| openDefs | 26735 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26881 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26889 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26908 | 9 | — | 0390-exchange-rates.js |
| openRates | 26917 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26951 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26961 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26962 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26971 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26982 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26992 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27036 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27057 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27069 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27082 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27095 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27096 | 28 | — | 0400-history-search-selection.js |
| selKey | 27129 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27130 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27154 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27179 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27187 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27216 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27224 | 12 | — | 0400-history-search-selection.js |
| selMore | 27236 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27309 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27314 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27326 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27327 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27343 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27352 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27378 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27404 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27418 | 7 | — | 0410-memory-keys.js |
| showMemory | 27425 | 10 | — | 0410-memory-keys.js |
| memOp | 27441 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27459 | 3 | — | 0410-memory-keys.js |
| memAdd | 27464 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27532 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27546 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27551 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27568 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27578 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27584 | 5 | — | 0420-what-is-new.js |
| closeNews | 27591 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27592 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27648 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27671 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27672 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27675 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27686 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27688 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27717 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27727 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27732 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27741 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27791 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27793 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27809 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27818 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27827 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27845 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27867 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27885 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27894 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27911 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27914 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27920 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27929 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27939 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27950 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27974 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27995 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27996 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28010 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28016 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28022 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28037 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28141 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28148 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28176 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28182 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28191 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28198 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28205 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28207 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28213 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28218 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28223 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28224 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28225 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28234 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28239 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28250 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28257 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28281 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28284 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28301 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28332 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28339 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28342 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28345 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28349 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28360 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28379 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28598 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28616 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28618 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28626 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28629 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28638 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28645 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28652 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28680 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28681 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28685 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28697 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28711 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28773 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28806 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28894 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28907 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28940 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29004 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29006 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29044 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29051 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29053 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29054 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29056 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29056 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29058 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29060 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29063 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29067 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29067 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29069 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29070 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29071 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29073 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29075 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29088 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29092 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29093 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29097 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29156 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29166 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29176 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29274 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29348 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29397 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29471 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29511 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29517 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29575 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29582 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29584 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29604 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29605 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29606 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29608 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29611 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29612 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29658 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29673 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29677 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29683 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29689 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29735 | 1 | — | 0450-conversion.js |
| fuelFrom | 29736 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29739 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29758 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29760 | 5 | — | 0460-statistics-1.js |
| statNum | 29766 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29781 | 5 | — | 0460-statistics-1.js |
| statVal | 29790 | 4 | — | 0460-statistics-1.js |
| statPlain | 29802 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29813 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29825 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29837 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29850 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29857 | 4 | — | 0460-statistics-1.js |
| statMedian | 29867 | 1 | — | 0460-statistics-1.js |
| statSum | 29871 | 5 | — | 0460-statistics-1.js |
| statOne | 29877 | 17 | — | 0460-statistics-1.js |
| allSame | 29897 | 1 | — | 0460-statistics-1.js |
| statLine | 29900 | 17 | — | 0460-statistics-1.js |
| statR2 | 29919 | 10 | — | 0460-statistics-1.js |
| statModels | 29930 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30047 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30060 | 21 | — | 0460-statistics-1.js |
| slipKey | 30109 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30111 | 155 | — | 0460-statistics-1.js |
| importDecode | 30281 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30298 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30319 | 7 | — | 0460-statistics-1.js |
| importParse | 30327 | 33 | — | 0460-statistics-1.js |
| importFailText | 30360 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30371 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30386 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30461 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30485 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30491 | 2 | — | 0460-statistics-1.js |
| noteWord | 30495 | 1 | — | 0460-statistics-1.js |
| noteUses | 30497 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30511 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31185 | 9 | — | 0460-statistics-1.js |
| DISTS | 31195 | 7 | — | 0460-statistics-1.js |
| distCheck | 31204 | 7 | — | 0460-statistics-1.js |
| distPdf | 31212 | 14 | — | 0460-statistics-1.js |
| distMoments | 31247 | 7 | — | 0470-statistics-2.js |
| distRange | 31254 | 8 | — | 0470-statistics-2.js |
| distExpr | 31268 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31285 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31328 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31356 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31372 | 8 | — | 0470-statistics-2.js |
| tickNum | 31380 | 1 | — | 0470-statistics-2.js |
| binStep | 31384 | 10 | — | 0470-statistics-2.js |
| statPoly | 31395 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31416 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31418 | 1 | — | 0470-statistics-2.js |
| statsNow | 31424 | 1 | — | 0470-statistics-2.js |
| statsWith | 31431 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31443 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31466 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31480 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32222 | 5 | — | 0470-statistics-2.js |
| convertPane | 32229 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32236 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32660 | 1 | — | 0480-tools-1.js |
| toolMatches | 32661 | 6 | — | 0480-tools-1.js |
| toolTexts | 32672 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32685 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32694 | 4 | — | 0480-tools-1.js |
| toolMoment | 32703 | 1 | — | 0480-tools-1.js |
| toolCopy | 32704 | 1 | — | 0480-tools-1.js |
| toolKeep | 32705 | 1 | — | 0480-tools-1.js |
| toolMemo | 32707 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32708 | 1 | — | 0480-tools-1.js |
| itApi | 32709 | 8 | — | 0480-tools-1.js |
| loadCAD | 32718 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32724 | 4 | — | 0480-tools-1.js |
| cadApi | 32728 | 12 | — | 0480-tools-1.js |
| openCAD | 32740 | 4 | — | 0480-tools-1.js |
| pickCad | 32746 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32771 | 8 | — | 0480-tools-1.js |
| cadArrived | 32779 | 26 | — | 0480-tools-1.js |
| loadAR | 32806 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32809 | 4 | — | 0480-tools-1.js |
| arApi | 32815 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32822 | 3 | — | 0480-tools-1.js |
| loadTech | 32828 | 4 | — | 0480-tools-1.js |
| jsonOf | 32832 | 1 | — | 0480-tools-1.js |
| techApi | 32833 | 23 | — | 0480-tools-1.js |
| openTech | 32856 | 3 | — | 0480-tools-1.js |
| openToolLine | 32860 | 1 | — | 0480-tools-1.js |
| itKindOf | 32865 | 15 | — | 0480-tools-1.js |
| itWork | 32880 | 4 | — | 0480-tools-1.js |
| itPreview | 32885 | 8 | — | 0480-tools-1.js |
| itCommit | 32894 | 11 | — | 0480-tools-1.js |
| updateItBand | 32908 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32924 | 3 | — | 0480-tools-1.js |
| useTool | 32927 | 11 | — | 0480-tools-1.js |
| toolRow | 32938 | 5 | — | 0480-tools-1.js |
| openTools | 32943 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33009 | 2 | — | 0480-tools-1.js |
| PV | 33012 | 23 | — | 0480-tools-1.js |
| PHYS | 33037 | 144 | — | 0480-tools-1.js |
| sigDigits | 33182 | 8 | — | 0480-tools-1.js |
| sigRound | 33192 | 13 | — | 0480-tools-1.js |
| unitShow | 33206 | 1 | — | 0480-tools-1.js |
| supNum | 33207 | 1 | — | 0480-tools-1.js |
| unitDim | 33210 | 8 | — | 0480-tools-1.js |
| closedExpr | 33221 | 1 | — | 0480-tools-1.js |
| physValue | 33222 | 16 | — | 0480-tools-1.js |
| physParse | 33239 | 6 | — | 0480-tools-1.js |
| physSolve | 33246 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33288 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33483 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33484 | 1 | — | 0480-tools-1.js |
| prRng | 33487 | 5 | — | 0480-tools-1.js |
| prGcd | 33492 | 1 | — | 0480-tools-1.js |
| prQ | 33493 | 1 | — | 0480-tools-1.js |
| prQtext | 33494 | 1 | — | 0480-tools-1.js |
| prPoly | 33497 | 9 | — | 0480-tools-1.js |
| prMake | 33507 | 75 | — | 0480-tools-1.js |
| prSteps | 33583 | 1 | — | 0480-tools-1.js |
| prAsk | 33584 | 6 | — | 0480-tools-1.js |
| prAnswer | 33591 | 8 | — | 0480-tools-1.js |
| prParts | 33600 | 7 | — | 0480-tools-1.js |
| prJudge | 33608 | 23 | — | 0480-tools-1.js |
| prHint | 33632 | 11 | — | 0480-tools-1.js |
| prRedo | 33643 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33644 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33645 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33649 | 2 | — | 0480-tools-1.js |
| prIsIT | 33651 | 1 | — | 0480-tools-1.js |
| prSub | 33652 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33653 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33654 | 76 | — | 0480-tools-1.js |
| prAskIT | 33730 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33756 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33768 | 18 | — | 0480-tools-1.js |
| prHintIT | 33787 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33815 | 32 | — | 0480-tools-1.js |
| itGoName | 33963 | 6 | — | 0490-tools-2.js |
| itGo | 33969 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33974 | 23 | — | 0490-tools-2.js |
| openITIndex | 33997 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34011 | 13 | — | 0490-tools-2.js |
| prPrint | 34024 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34034 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34144 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34228 | 1 | — | 0490-tools-2.js |
| cardOf | 34237 | 1 | — | 0490-tools-2.js |
| levelName | 34238 | 1 | — | 0490-tools-2.js |
| openLearn | 34239 | 30 | — | 0490-tools-2.js |
| cardGraph | 34270 | 37 | — | 0490-tools-2.js |
| cardExample | 34311 | 18 | — | 0490-tools-2.js |
| cardSection | 34329 | 1 | — | 0490-tools-2.js |
| symLearned | 34346 | 1 | — | 0490-tools-2.js |
| symDictInto | 34347 | 26 | — | 0490-tools-2.js |
| symExample | 34377 | 7 | — | 0490-tools-2.js |
| symSlider | 34385 | 28 | — | 0490-tools-2.js |
| openSymCard | 34414 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34441 | 33 | — | 0490-tools-2.js |
| openCard | 34475 | 34 | — | 0490-tools-2.js |
| autoArgs | 34510 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34520 | 27 | — | 0490-tools-2.js |
| keyWhere | 34551 | 8 | — | 0490-tools-2.js |
| howShown | 34559 | 1 | — | 0490-tools-2.js |
| howGo | 34560 | 1 | — | 0490-tools-2.js |
| howRow | 34561 | 9 | — | 0490-tools-2.js |
| cardForLine | 34571 | 24 | — | 0490-tools-2.js |
| cardKeys | 34596 | 1 | — | 0490-tools-2.js |
| cardHow | 34601 | 7 | — | 0490-tools-2.js |
| lsE | 34609 | 1 | — | 0490-tools-2.js |
| lsS | 34610 | 1 | — | 0490-tools-2.js |
| ownText | 34612 | 1 | — | 0490-tools-2.js |
| lessonFill | 34623 | 10 | — | 0490-tools-2.js |
| prHow | 34635 | 1 | — | 0490-tools-2.js |
| unitSheet | 34638 | 10 | — | 0490-tools-2.js |
| newestLine | 34651 | 1 | — | 0490-tools-2.js |
| openToolId | 34652 | 1 | — | 0490-tools-2.js |
| open3dTry | 34653 | 7 | — | 0490-tools-2.js |
| needLine | 34660 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34661 | 36 | — | 0490-tools-2.js |
| openAppCard | 34697 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34716 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34721 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34729 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34741 | 8 | — | 0500-lists.js |
| openLists | 34749 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34759 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34826 | 2 | — | 0510-result-actions.js |
| copyActs | 34828 | 1 | — | 0510-result-actions.js |
| valueSheet | 34829 | 6 | — | 0510-result-actions.js |
| resultSheet | 34843 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34856 | 7 | — | 0510-result-actions.js |
| keepResult | 34870 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35044 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35252 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35294 | 1 | — | 0520-settings.js |
| updateChips | 35295 | 12 | — | 0520-settings.js |
| fitBar | 35315 | 6 | — | 0520-settings.js |
| fitEntry | 35335 | 15 | — | 0520-settings.js |
| fieldInSight | 35351 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35361 | 10 | — | 0520-settings.js |
| precisionOther | 35372 | 6 | — | 0520-settings.js |
| cycle | 35378 | 7 | — | 0520-settings.js |
| quickNow | 35389 | 1 | — | 0520-settings.js |
| quickSheet | 35390 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35412 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35434 | 5 | — | 0530-about.js |
| shareApp | 35440 | 6 | — | 0530-about.js |
| sendFeedback | 35448 | 9 | — | 0530-about.js |
| openAbout | 35457 | 51 | — | 0530-about.js |
| loadLicenses | 35509 | 10 | — | 0530-about.js |
| openLicenses | 35519 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35549 | 1 | — | 0540-pro.js |
| proPrompt | 35555 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35592 | 5 | — | 0540-pro.js |
| openTerms | 35600 | 1 | — | 0540-pro.js |
| cautionLine | 35606 | 4 | — | 0540-pro.js |
| joinSentences | 35611 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35616 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35628 | 1 | — | 0540-pro.js |
| PRO_LINE | 35630 | 24 | — | 0540-pro.js |
| PRO_INFO | 35655 | 32 | — | 0540-pro.js |
| proFeatures | 35691 | 7 | — | 0540-pro.js |
| proIco | 35721 | 6 | — | 0540-pro.js |
| freeFeatures | 35728 | 6 | — | 0540-pro.js |
| openPro | 35734 | 7 | — | 0540-pro.js |
| proStrip | 35745 | 18 | — | 0540-pro.js |
| fillPro | 35763 | 78 | — | 0540-pro.js |
| buyPro | 35841 | 4 | — | 0540-pro.js |
| restorePro | 35845 | 5 | — | 0540-pro.js |
| proChanged | 35851 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35867 | 30 | — | 0550-export.js |
| plainNumber | 35902 | 4 | — | 0550-export.js |
| clearHistImport | 35914 | 4 | histImport | 0550-export.js |
| importHistory | 35918 | 6 | histImport | 0550-export.js |
| csvContext | 35939 | 6 | — | 0550-export.js |
| readContext | 35945 | 13 | — | 0550-export.js |
| mapSnapshot | 35958 | 1 | — | 0550-export.js |
| fitFormOk | 35963 | 1 | — | 0550-export.js |
| histArith | 35964 | 1 | — | 0550-export.js |
| histValueOk | 35965 | 1 | — | 0550-export.js |
| saysExact | 35968 | 1 | — | 0550-export.js |
| keptValueOk | 35969 | 1 | — | 0550-export.js |
| histDec | 35977 | 1 | — | 0550-export.js |
| histKindCell | 35985 | 1 | — | 0550-export.js |
| histValueCell | 35993 | 1 | — | 0550-export.js |
| histSolFits | 35996 | 9 | — | 0550-export.js |
| histValueFits | 36008 | 21 | — | 0550-export.js |
| histToolFromFile | 36033 | 15 | — | 0550-export.js |
| exprForm | 36052 | 1 | — | 0550-export.js |
| histKeyExpr | 36053 | 1 | — | 0550-export.js |
| histFromComma | 36055 | 7 | — | 0550-export.js |
| histFromFile | 36066 | 6 | — | 0550-export.js |
| histExprFromFile | 36075 | 4 | — | 0550-export.js |
| histMinute | 36081 | 1 | — | 0550-export.js |
| histFileSame | 36094 | 23 | — | 0550-export.js |
| histAnswerKey | 36120 | 6 | — | 0550-export.js |
| histSameLine | 36129 | 2 | — | 0550-export.js |
| renumberRead | 36135 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36150 | 6 | — | 0550-export.js |
| parseHistoryFile | 36157 | 94 | — | 0550-export.js |
| histCsvKey | 36276 | 1 | — | 0550-export.js |
| readHistoryFile | 36285 | 85 | histPinned | 0550-export.js |
| historyFileText | 36374 | 1 | — | 0550-export.js |
| exportHistory | 36377 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36408 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36413 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36421 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36431 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36437 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36446 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36464 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36494 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36517 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36524 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36560 | 7 | — | 0570-back-pause.js |
| resetKeys | 36571 | 5 | — | 0570-back-pause.js |
| resetSheet | 36576 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36601 | 12 | — | 0570-back-pause.js |
| undoReady | 36615 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36619 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36621 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36624 | 7 | — | 0570-back-pause.js |
| resetAll | 36631 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36661 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36670 | 23 | — | 0570-back-pause.js |
| defsOf | 36693 | 1 | — | 0570-back-pause.js |
| namesGone | 36695 | 10 | — | 0570-back-pause.js |
| putBackLater | 36708 | 7 | — | 0570-back-pause.js |
| lostSheet | 36717 | 10 | — | 0570-back-pause.js |
| resetUndo | 36727 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36788 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36797 | 4 | — | 0570-back-pause.js |
| plainObj | 36801 | 1 | — | 0570-back-pause.js |
| keptInner | 36803 | 1 | — | 0570-back-pause.js |
| nameOk | 36805 | 1 | — | 0570-back-pause.js |
| textOk | 36806 | 1 | — | 0570-back-pause.js |
| defVarOk | 36807 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36808 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36811 | 2 | — | 0570-back-pause.js |
| backupValue | 36814 | 57 | — | 0570-back-pause.js |
| backupCheck | 36874 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36923 | 4 | — | 0570-back-pause.js |
| utf8Size | 36948 | 10 | — | 0570-back-pause.js |
| megabytes | 36958 | 1 | — | 0570-back-pause.js |
| groupedInt | 36959 | 1 | — | 0570-back-pause.js |
| backupOver | 36961 | 35 | — | 0570-back-pause.js |
| backupData | 36997 | 24 | — | 0570-back-pause.js |
| backupExport | 37021 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37058 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37072 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37090 | 13 | — | 0570-back-pause.js |
| backupArrived | 37104 | 7 | — | 0570-back-pause.js |
| backupSheet | 37112 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37142 | 1 | — | 0570-back-pause.js |
| defineEach | 37144 | 13 | — | 0570-back-pause.js |
| backupApply | 37157 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37208 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37209 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37242 | 3 | — | 0580-boot.js |
| activeSkin | 37245 | 1 | — | 0580-boot.js |
| skinFace | 37247 | 6 | — | 0580-boot.js |
| openSettingAt | 37254 | 8 | — | 0580-boot.js |
| openThemes | 37263 | 5 | — | 0580-boot.js |
| closeSkinTip | 37273 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37274 | 21 | skinTip | 0580-boot.js |
| tellBars | 37298 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37308 | 7 | — | 0580-boot.js |
| addKeyHint | 37316 | 4 | — | 0580-boot.js |
| syncKeyHints | 37320 | 6 | — | 0580-boot.js |
| fitKeyHints | 37328 | 13 | — | 0580-boot.js |
| applyTheme | 37342 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37373 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37397 | 19 | — | 0580-boot.js |
| chooseLanguage | 37419 | 5 | — | 0580-boot.js |
| langAutoLabel | 37425 | 5 | — | 0580-boot.js |
| langAutoNote | 37430 | 1 | — | 0580-boot.js |
| setLanguage | 37431 | 25 | — | 0580-boot.js |
| boot | 37480 | 29 | — | 0580-boot.js |
| startupMark | 37514 | 8 | — | 0580-boot.js |
| startEngine | 37522 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
