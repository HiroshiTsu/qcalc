# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,553、ページの関数の一番上の関数 1,675、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23526 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31454 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30485 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24918 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5398 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23270 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26356 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32210 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28353 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14064 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35018 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16992 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25570 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22355 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9246 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19663 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33262 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21348 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20433 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17215 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22147 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11643 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30085 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26709 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 33011 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16735 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17778 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4871 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16487 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14767 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11811 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28587 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10985 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26881 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8363 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27009 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30358 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12798 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37181 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5362 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5362 | 3 | 2 | commit, commitWork |
| skinTip | 37246 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5362 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12196 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12798 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35885 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3490 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 27791 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35398 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3490 | 2 | 1 | exprChanged |
| busyTimer | 5362 | 2 | 1 | commitWork |
| flashTimer | 5685 | 2 | 1 | flashRecorded |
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
| mlChanged | 2976 | 11 | — | 0080-elements-1.js |
| mlText | 2987 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2988 | 2 | — | 0080-elements-1.js |
| mlWords | 2991 | 5 | — | 0080-elements-1.js |
| mlInsert | 2997 | 10 | — | 0080-elements-1.js |
| mlAction | 3008 | 8 | — | 0080-elements-1.js |
| action | 3016 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3109 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3228 | 14 | — | 0080-elements-1.js |
| autosize | 3242 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3264 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3271 | 15 | — | 0080-elements-1.js |
| revealX | 3286 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3309 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3351 | 1 | — | 0086-key-modes.js |
| kmParen | 3353 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3359 | 5 | — | 0086-key-modes.js |
| kmBuild | 3364 | 12 | — | 0086-key-modes.js |
| kmTitle | 3376 | 1 | — | 0086-key-modes.js |
| kmChoose | 3377 | 5 | — | 0086-key-modes.js |
| kmSet | 3382 | 4 | — | 0086-key-modes.js |
| kmSync | 3387 | 22 | — | 0086-key-modes.js |
| kmLeave | 3410 | 1 | — | 0086-key-modes.js |
| focusExpr | 3411 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3424 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3443 | 9 | — | 0090-elements-2.js |
| givenExpr | 3459 | 21 | — | 0090-elements-2.js |
| normalizeField | 3480 | 7 | — | 0090-elements-2.js |
| noteField | 3497 | 9 | — | 0090-elements-2.js |
| stepField | 3506 | 13 | — | 0090-elements-2.js |
| syncTyping | 3521 | 1 | — | 0090-elements-2.js |
| exprChanged | 3522 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3543 | 1 | — | 0090-elements-2.js |
| asRead | 3544 | 1 | — | 0090-elements-2.js |
| treeProblem | 3546 | 17 | — | 0090-elements-2.js |
| isOpen | 3564 | 1 | — | 0090-elements-2.js |
| updateMathView | 3568 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3598 | 9 | — | 0090-elements-2.js |
| mathMarks | 3610 | 9 | — | 0090-elements-2.js |
| naturalSource | 3623 | 8 | — | 0090-elements-2.js |
| revealAt | 3631 | 10 | — | 0090-elements-2.js |
| revealIn | 3642 | 5 | — | 0090-elements-2.js |
| inputNotes | 3679 | 75 | — | 0090-elements-2.js |
| withNotes | 3756 | 10 | — | 0090-elements-2.js |
| previewFor | 3768 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3793 | 9 | — | 0090-elements-2.js |
| previewRefs | 3805 | 9 | — | 0090-elements-2.js |
| runPreview | 3814 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3851 | 16 | — | 0090-elements-2.js |
| shownText | 3868 | 6 | — | 0090-elements-2.js |
| displayResult | 3874 | 6 | — | 0090-elements-2.js |
| copyResultText | 3882 | 5 | — | 0090-elements-2.js |
| latexOf | 3890 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3924 | 20 | — | 0090-elements-2.js |
| ungroupText | 3946 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3952 | 4 | — | 0090-elements-2.js |
| resultText | 3956 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3967 | 40 | — | 0090-elements-2.js |
| supText | 4020 | 1 | — | 0090-elements-2.js |
| topApprox | 4022 | 13 | — | 0090-elements-2.js |
| resultLines | 4036 | 7 | — | 0090-elements-2.js |
| hasUnits | 4044 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4050 | 7 | — | 0090-elements-2.js |
| numberNodes | 4060 | 41 | — | 0090-elements-2.js |
| plainInto | 4102 | 14 | — | 0090-elements-2.js |
| groupText | 4122 | 14 | — | 0090-elements-2.js |
| mathWords | 4140 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4204 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4235 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4272 | 7 | — | 0090-elements-2.js |
| showResult | 4279 | 20 | — | 0090-elements-2.js |
| showReply | 4299 | 1 | — | 0090-elements-2.js |
| fitLines | 4302 | 33 | — | 0090-elements-2.js |
| isMathWord | 4338 | 1 | — | 0090-elements-2.js |
| mathResult | 4341 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4552 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4553 | 6 | — | 0090-elements-2.js |
| argNames | 4623 | 7 | — | 0090-elements-2.js |
| kindText | 4630 | 7 | — | 0090-elements-2.js |
| localMessage | 4639 | 16 | — | 0090-elements-2.js |
| sayable | 4663 | 1 | — | 0090-elements-2.js |
| POLE | 4664 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4665 | 1 | — | 0090-elements-2.js |
| typedCall | 4667 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4671 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4682 | 1 | — | 0100-giac-1.js |
| casKind | 4686 | 4 | — | 0100-giac-1.js |
| lateReply | 4690 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4692 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4703 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4704 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4714 | 7 | — | 0100-giac-1.js |
| casHint | 4722 | 13 | — | 0100-giac-1.js |
| casLoad | 4738 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4742 | 9 | — | 0100-giac-1.js |
| casFailText | 4753 | 1 | — | 0100-giac-1.js |
| casPlain | 4760 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4761 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4766 | 6 | — | 0100-giac-1.js |
| casChecks | 4775 | 1 | — | 0100-giac-1.js |
| casSame | 4776 | 1 | — | 0100-giac-1.js |
| casClose | 4776 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4777 | 1 | — | 0100-giac-1.js |
| casCheck | 4777 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4784 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4814 | 21 | — | 0100-giac-1.js |
| casAngled | 4840 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4846 | 12 | — | 0100-giac-1.js |
| casSigned | 4861 | 9 | — | 0100-giac-1.js |
| casTry | 4871 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5017 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5040 | 64 | — | 0100-giac-1.js |
| whyNone | 5105 | 6 | — | 0100-giac-1.js |
| topArgs | 5112 | 10 | — | 0100-giac-1.js |
| orderNote | 5124 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5127 | 1 | — | 0100-giac-1.js |
| engineForm | 5128 | 1 | — | 0100-giac-1.js |
| exactAgain | 5139 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5150 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5188 | 15 | — | 0100-giac-1.js |
| quantityName | 5203 | 1 | — | 0100-giac-1.js |
| dimText | 5205 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5217 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5222 | 25 | — | 0100-giac-1.js |
| showPreview | 5255 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5267 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5268 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5269 | 36 | — | 0100-giac-1.js |
| inchHint | 5308 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5319 | 1 | — | 0100-giac-1.js |
| symbolNote | 5322 | 21 | — | 0100-giac-1.js |
| inchNote | 5343 | 11 | — | 0100-giac-1.js |
| cutMessage | 5355 | 6 | — | 0100-giac-1.js |
| commit | 5379 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5395 | 3 | — | 0100-giac-1.js |
| commitWork | 5398 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5679 | 1 | — | 0100-giac-1.js |
| keptStale | 5680 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5682 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5686 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5696 | 12 | — | 0100-giac-1.js |
| keepLine | 5708 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5749 | 20 | — | 0100-giac-1.js |
| releaseKept | 5771 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5803 | 1 | — | 0100-giac-1.js |
| keptCut | 5810 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5861 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5886 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5896 | 16 | — | 0100-giac-1.js |
| definitionMade | 5912 | 24 | — | 0100-giac-1.js |
| setInput | 5936 | 12 | — | 0100-giac-1.js |
| hasAns | 5954 | 1 | — | 0110-giac-2.js |
| ansResolved | 5955 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5976 | 7 | — | 0110-giac-2.js |
| announce | 6008 | 7 | — | 0110-giac-2.js |
| formBoxes | 6041 | 1 | — | 0110-giac-2.js |
| cfRow | 6043 | 1 | — | 0110-giac-2.js |
| cfCol | 6044 | 1 | — | 0110-giac-2.js |
| cfOp | 6045 | 1 | — | 0110-giac-2.js |
| cfBig | 6046 | 1 | — | 0110-giac-2.js |
| cfT | 6047 | 1 | — | 0110-giac-2.js |
| cfLbl | 6048 | 1 | — | 0110-giac-2.js |
| textWidth | 6148 | 1 | — | 0110-giac-2.js |
| cfTeX | 6150 | 1 | — | 0110-giac-2.js |
| renderTeX | 6151 | 4 | — | 0110-giac-2.js |
| scanBox | 6159 | 11 | — | 0110-giac-2.js |
| boxText | 6171 | 5 | — | 0110-giac-2.js |
| asUnknown | 6179 | 5 | — | 0110-giac-2.js |
| formUnknown | 6187 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6189 | 9 | — | 0110-giac-2.js |
| formVar | 6199 | 5 | — | 0110-giac-2.js |
| formValue | 6204 | 10 | — | 0110-giac-2.js |
| eqNames | 6215 | 4 | — | 0110-giac-2.js |
| countEq | 6219 | 1 | — | 0110-giac-2.js |
| formProblems | 6221 | 36 | — | 0110-giac-2.js |
| formMissing | 6258 | 9 | — | 0110-giac-2.js |
| openForm | 6268 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6391 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6453 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6477 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6527 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6531 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6566 | 7 | — | 0110-giac-2.js |
| showCellPos | 6573 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6578 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6607 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6617 | 1 | — | 0110-giac-2.js |
| buildEquations | 6618 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6652 | 2 | — | 0110-giac-2.js |
| removeEquation | 6654 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6665 | 6 | — | 0110-giac-2.js |
| eqSide | 6672 | 5 | — | 0110-giac-2.js |
| solveExpr | 6677 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6691 | 4 | — | 0110-giac-2.js |
| closeForm | 6695 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6707 | 4 | — | 0110-giac-2.js |
| focusBox | 6714 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6723 | 11 | — | 0110-giac-2.js |
| formEnter | 6737 | 17 | — | 0110-giac-2.js |
| formChanged | 6754 | 68 | — | 0110-giac-2.js |
| revealResult | 6826 | 14 | — | 0110-giac-2.js |
| formInsert | 6841 | 17 | — | 0110-giac-2.js |
| formCalculate | 6858 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6891 | 8 | — | 0110-giac-2.js |
| formRestore | 6899 | 8 | — | 0110-giac-2.js |
| formRemember | 6908 | 19 | — | 0110-giac-2.js |
| keepDraft | 6930 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6935 | 5 | — | 0110-giac-2.js |
| formStep | 6941 | 14 | — | 0110-giac-2.js |
| formClear | 6955 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6966 | 23 | — | 0110-giac-2.js |
| matrixCells | 6990 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7000 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7013 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7030 | 11 | — | 0110-giac-2.js |
| pasteValue | 7043 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7051 | 10 | — | 0110-giac-2.js |
| pastedValues | 7062 | 12 | — | 0110-giac-2.js |
| pasteText | 7076 | 6 | — | 0110-giac-2.js |
| clipApi | 7085 | 1 | — | 0110-giac-2.js |
| clipShow | 7088 | 4 | — | 0110-giac-2.js |
| clipLook | 7092 | 8 | — | 0110-giac-2.js |
| clipPaste | 7100 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7113 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7180 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7189 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7218 | 27 | — | 0110-giac-2.js |
| parseBlock | 7245 | 17 | — | 0110-giac-2.js |
| formPaste | 7262 | 42 | — | 0110-giac-2.js |
| splitTop | 7306 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7317 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7360 | 9 | — | 0110-giac-2.js |
| hasX | 7375 | 1 | — | 0110-giac-2.js |
| r6 | 7376 | 1 | — | 0110-giac-2.js |
| eqVars | 7377 | 4 | — | 0110-giac-2.js |
| formGraphable | 7381 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7401 | 12 | — | 0110-giac-2.js |
| around | 7413 | 1 | — | 0110-giac-2.js |
| pairText | 7414 | 1 | — | 0110-giac-2.js |
| formGraph | 7415 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7499 | 11 | — | 0120-giac-3.js |
| plotSystem | 7511 | 15 | — | 0120-giac-3.js |
| matrixRows | 7537 | 15 | — | 0120-giac-3.js |
| graphRoute | 7552 | 39 | — | 0120-giac-3.js |
| graphOf | 7591 | 23 | — | 0120-giac-3.js |
| graphLabel | 7615 | 2 | — | 0120-giac-3.js |
| plottable | 7622 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7631 | 1 | — | 0120-giac-3.js |
| beforeClose | 7633 | 4 | — | 0120-giac-3.js |
| selectBox | 7639 | 17 | — | 0120-giac-3.js |
| firstPart | 7658 | 1 | — | 0120-giac-3.js |
| referenceParts | 7672 | 1 | — | 0120-giac-3.js |
| referenceText | 7673 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7674 | 1 | — | 0120-giac-3.js |
| lineRefs | 7676 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7677 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7704 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7725 | 22 | — | 0120-giac-3.js |
| putAns | 7751 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7762 | 1 | — | 0120-giac-3.js |
| isOwnName | 7773 | 1 | — | 0120-giac-3.js |
| ansApart | 7774 | 1 | — | 0120-giac-3.js |
| ansFixed | 7775 | 12 | — | 0120-giac-3.js |
| ansNot | 7787 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7801 | 1 | — | 0120-giac-3.js |
| hasConstant | 7832 | 4 | — | 0120-giac-3.js |
| rowValue | 7837 | 9 | — | 0120-giac-3.js |
| insertText | 7849 | 1 | — | 0120-giac-3.js |
| wrapValue | 7850 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7853 | 7 | — | 0120-giac-3.js |
| roundHowText | 7861 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7867 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7873 | 1 | — | 0120-giac-3.js |
| sureZeros | 7878 | 5 | — | 0120-giac-3.js |
| farFrom | 7884 | 8 | — | 0120-giac-3.js |
| halfUlp | 7893 | 1 | — | 0120-giac-3.js |
| keptValue | 7901 | 8 | — | 0120-giac-3.js |
| applyUnc | 7911 | 1 | — | 0120-giac-3.js |
| settlePM | 7916 | 1 | — | 0120-giac-3.js |
| settleUnc | 7921 | 23 | — | 0120-giac-3.js |
| pmRight | 7961 | 1 | — | 0120-giac-3.js |
| lossKind | 7962 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7977 | 1 | — | 0120-giac-3.js |
| lossFound | 7981 | 18 | — | 0120-giac-3.js |
| settleLoss | 8001 | 35 | — | 0120-giac-3.js |
| lossPreview | 8038 | 6 | — | 0120-giac-3.js |
| decParts | 8046 | 1 | — | 0120-giac-3.js |
| sigDigits | 8048 | 1 | — | 0120-giac-3.js |
| roundSig | 8050 | 1 | — | 0120-giac-3.js |
| decAgree | 8052 | 1 | — | 0120-giac-3.js |
| curPrecision | 8054 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8058 | 1 | — | 0120-giac-3.js |
| ansBack | 8074 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8092 | 1 | — | 0120-giac-3.js |
| bigGet | 8098 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8101 | 1 | — | 0120-giac-3.js |
| bigTried | 8102 | 1 | — | 0120-giac-3.js |
| hpGet | 8103 | 1 | — | 0120-giac-3.js |
| selUnc | 8107 | 5 | — | 0120-giac-3.js |
| lineUsable | 8113 | 1 | — | 0120-giac-3.js |
| refApprox | 8115 | 7 | — | 0120-giac-3.js |
| refineRefs | 8126 | 36 | — | 0120-giac-3.js |
| askExact | 8168 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8176 | 10 | — | 0120-giac-3.js |
| knowSure | 8188 | 26 | — | 0120-giac-3.js |
| sureRefs | 8215 | 6 | — | 0120-giac-3.js |
| lineAgain | 8226 | 1 | — | 0120-giac-3.js |
| ungrouped | 8227 | 1 | — | 0120-giac-3.js |
| bigExact | 8228 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8269 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8281 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8287 | 4 | — | 0120-giac-3.js |
| insertResult | 8292 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8330 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8339 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8341 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8347 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8348 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8356 | 1 | — | 0120-giac-3.js |
| renderHistory | 8364 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8403 | 4 | — | 0120-giac-3.js |
| drawOlder | 8407 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8422 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8426 | 12 | — | 0120-giac-3.js |
| historyItem | 8439 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8502 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8528 | 16 | — | 0120-giac-3.js |
| oneItems | 8551 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8552 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8553 | 11 | — | 0120-giac-3.js |
| oneLines | 8564 | 14 | — | 0120-giac-3.js |
| edgeFade | 8580 | 6 | — | 0120-giac-3.js |
| fadeSel | 8590 | 1 | — | 0120-giac-3.js |
| fadesIn | 8591 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8604 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8616 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8647 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8699 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8700 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8708 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8743 | 1 | — | 0120-giac-3.js |
| historyMenu | 8744 | 93 | — | 0120-giac-3.js |
| functionOfX | 8840 | 8 | — | 0120-giac-3.js |
| outerParens | 8849 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8868 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8927 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8937 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8947 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8960 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8964 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8976 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8978 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8991 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8994 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9014 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9020 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9021 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9028 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9058 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9059 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9063 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9081 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9199 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9246 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9437 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9499 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9534 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9555 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10669 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10683 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10686 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10692 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10693 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10710 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10714 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10715 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10727 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10737 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10799 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10839 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10969 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11011 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11018 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11019 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11031 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11032 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11033 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11034 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11040 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11066 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11077 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11091 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11157 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11199 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11208 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11217 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11226 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11236 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11250 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11266 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11271 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11283 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11284 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11286 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11289 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11295 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11308 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11309 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11311 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11318 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11336 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11347 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11352 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11366 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11382 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11389 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11397 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11398 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11447 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11449 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11493 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11511 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11519 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11540 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11541 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11554 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11570 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11604 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11618 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11625 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11626 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11638 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11643 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11803 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11813 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11831 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11840 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11861 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11867 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11888 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11894 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11904 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11919 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11951 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11956 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11995 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12025 | 4 | — | 0150-a-line-of-the.js |
| layers | 12029 | 17 | — | 0150-a-line-of-the.js |
| panel | 12048 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12093 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12168 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12176 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12197 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12202 | 14 | — | 0160-examples.js |
| runStarter | 12216 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12226 | 1 | — | 0160-examples.js |
| useExample | 12368 | 5 | — | 0160-examples.js |
| openExamples | 12373 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12407 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12447 | 7 | — | 0170-catalogs.js |
| catName | 12491 | 1 | — | 0170-catalogs.js |
| openCatalog | 12644 | 73 | — | 0170-catalogs.js |
| localName | 12722 | 8 | — | 0170-catalogs.js |
| catalogRow | 12730 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12771 | 11 | — | 0170-catalogs.js |
| useItem | 12782 | 5 | — | 0170-catalogs.js |
| unitText | 12824 | 5 | — | 0170-catalogs.js |
| loadSugData | 12829 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12836 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12864 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12880 | 15 | — | 0170-catalogs.js |
| unitsIn | 12897 | 14 | — | 0170-catalogs.js |
| unitNote | 12911 | 1 | — | 0170-catalogs.js |
| conversionChips | 12946 | 13 | — | 0170-catalogs.js |
| nameChips | 12961 | 40 | — | 0170-catalogs.js |
| unitCategory | 13002 | 4 | — | 0170-catalogs.js |
| showSuggest | 13006 | 11 | — | 0170-catalogs.js |
| applySuggest | 13018 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13039 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13081 | 62 | — | 0170-catalogs.js |
| argContext | 13149 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13167 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13204 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13232 | 1 | — | 0180-plot.js |
| topParts | 13234 | 12 | — | 0180-plot.js |
| topEquals | 13247 | 9 | — | 0180-plot.js |
| polarText | 13257 | 1 | — | 0180-plot.js |
| lineItems | 13259 | 28 | — | 0180-plot.js |
| equal2dKey | 13291 | 1 | — | 0180-plot.js |
| equal2dFor | 13292 | 9 | — | 0180-plot.js |
| plotItems | 13301 | 7 | — | 0180-plot.js |
| itemDefines | 13311 | 1 | — | 0180-plot.js |
| boxKind | 13326 | 1 | — | 0180-plot.js |
| tRange | 13328 | 1 | — | 0180-plot.js |
| sampleCurve | 13330 | 28 | — | 0180-plot.js |
| marchCells | 13360 | 48 | — | 0180-plot.js |
| gridAxis | 13408 | 1 | — | 0180-plot.js |
| computeImplicit | 13410 | 50 | — | 0180-plot.js |
| implicitWindow | 13461 | 8 | — | 0180-plot.js |
| shownExpr | 13472 | 1 | — | 0180-plot.js |
| setItems | 13473 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13513 | 1 | — | 0190-sliders.js |
| fkLetters | 13516 | 4 | — | 0190-sliders.js |
| sliderLetters | 13520 | 10 | — | 0190-sliders.js |
| withSliders | 13531 | 4 | — | 0190-sliders.js |
| sliderOf | 13538 | 9 | — | 0190-sliders.js |
| sliderSet | 13547 | 5 | — | 0190-sliders.js |
| sliderValues | 13552 | 5 | — | 0190-sliders.js |
| sliderShown | 13557 | 1 | — | 0190-sliders.js |
| sliderBox | 13560 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13688 | 22 | — | 0190-sliders.js |
| sliderGif | 13712 | 39 | — | 0190-sliders.js |
| frameWithBand | 13752 | 12 | — | 0190-sliders.js |
| closedCurve | 13766 | 6 | — | 0190-sliders.js |
| selfCrossings | 13778 | 35 | — | 0190-sliders.js |
| crossesItself | 13813 | 38 | — | 0190-sliders.js |
| polarCover | 13860 | 40 | — | 0190-sliders.js |
| overlapShare | 13900 | 38 | — | 0190-sliders.js |
| polarAreaParts | 13940 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 13971 | 1 | — | 0190-sliders.js |
| curveValue | 13972 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 13990 | 23 | — | 0190-sliders.js |
| computeCurves | 14013 | 12 | — | 0190-sliders.js |
| curvesBox | 14026 | 8 | — | 0190-sliders.js |
| drawCurves | 14034 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14054 | 10 | — | 0190-sliders.js |
| openPlot | 14064 | 212 | — | 0190-sliders.js |
| openPlotWith | 14284 | 30 | — | 0190-sliders.js |
| askEngine | 14319 | 4 | — | 0190-sliders.js |
| askNumber | 14328 | 4 | — | 0190-sliders.js |
| askText | 14334 | 1 | — | 0190-sliders.js |
| withoutC | 14338 | 8 | — | 0190-sliders.js |
| applyPending | 14347 | 45 | — | 0190-sliders.js |
| compute | 14392 | 98 | — | 0190-sliders.js |
| autoView | 14490 | 50 | — | 0190-sliders.js |
| ctlRoom | 14541 | 4 | — | 0190-sliders.js |
| withoutRoom | 14546 | 5 | — | 0190-sliders.js |
| gifRoom | 14552 | 5 | — | 0190-sliders.js |
| niceStep | 14557 | 6 | — | 0190-sliders.js |
| fmt | 14564 | 7 | — | 0190-sliders.js |
| gridValues | 14573 | 8 | — | 0190-sliders.js |
| viewOk | 14582 | 4 | — | 0190-sliders.js |
| draw | 14586 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14697 | 27 | — | 0190-sliders.js |
| shortValue | 14726 | 10 | — | 0190-sliders.js |
| zoom | 14736 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14767 | 134 | — | 0190-sliders.js |
| showPoint | 14901 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14927 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14975 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14976 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14981 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14997 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15001 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15002 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15017 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15046 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15056 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15077 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15133 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15134 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15136 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15140 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15151 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15162 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15172 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15198 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15214 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15235 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15242 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15249 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15268 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15288 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15301 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15328 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15330 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15335 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15348 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15356 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15358 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15378 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15401 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15407 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15414 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15433 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15464 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15476 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15489 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15491 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15496 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15502 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15503 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15505 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15506 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15513 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15524 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15552 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15620 | 62 | — | 0230-area.js |
| syncAreaBox | 15683 | 8 | — | 0230-area.js |
| setAreaOpen | 15693 | 11 | — | 0230-area.js |
| revToggled | 15706 | 11 | — | 0230-area.js |
| revFailed | 15725 | 6 | — | 0230-area.js |
| revLit | 15731 | 1 | — | 0230-area.js |
| revTo3d | 15732 | 25 | — | 0230-area.js |
| revHint | 15759 | 13 | — | 0230-area.js |
| revReady | 15774 | 7 | — | 0230-area.js |
| buildShapes | 15785 | 27 | — | 0230-area.js |
| buildShapes2d | 15812 | 1 | — | 0230-area.js |
| drawShape2d | 15815 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15827 | 23 | — | 0230-area.js |
| areaG | 15850 | 1 | — | 0230-area.js |
| areaTyped | 15854 | 1 | — | 0230-area.js |
| areaPairChanged | 15855 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15927 | 16 | — | 0230-area.js |
| findCrossings | 15947 | 35 | — | 0230-area.js |
| crossingsOver | 15985 | 12 | — | 0230-area.js |
| niceNumber | 15999 | 14 | — | 0230-area.js |
| short | 16013 | 1 | — | 0230-area.js |
| splitRoots | 16015 | 8 | — | 0230-area.js |
| computeArea | 16026 | 11 | — | 0230-area.js |
| areaNotDrawn | 16038 | 10 | — | 0230-area.js |
| areaKey | 16049 | 4 | — | 0230-area.js |
| showAreaMode | 16053 | 7 | — | 0230-area.js |
| setAreaMode | 16060 | 11 | — | 0230-area.js |
| revealArea | 16072 | 9 | — | 0230-area.js |
| computeAreaOnly | 16082 | 75 | — | 0230-area.js |
| seriesY | 16159 | 11 | — | 0230-area.js |
| drawArea | 16170 | 88 | — | 0230-area.js |
| fmtK | 16259 | 5 | — | 0230-area.js |
| revState | 16265 | 4 | — | 0230-area.js |
| revUndoable | 16269 | 12 | — | 0230-area.js |
| revRestore | 16281 | 7 | — | 0230-area.js |
| revOpen | 16289 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16308 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16309 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16311 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16316 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16328 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16331 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16346 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16380 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16387 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16395 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16416 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16426 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16430 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16485 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16487 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16625 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16652 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16735 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16881 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16913 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16926 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16942 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16943 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16945 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16957 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16970 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16977 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16981 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16992 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17198 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17215 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17380 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17398 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17401 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17425 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17445 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17452 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17477 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17490 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17556 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17669 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17704 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17717 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17747 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17769 | 1 | — | 0260-volume.js |
| shapeTo3d | 17771 | 7 | — | 0260-volume.js |
| buildVolume3d | 17778 | 143 | — | 0260-volume.js |
| volumeAuto | 17923 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17935 | 6 | — | 0260-volume.js |
| drawSphere | 17943 | 26 | — | 0260-volume.js |
| clearVolume | 17970 | 8 | — | 0260-volume.js |
| setVolumeShade | 17980 | 15 | — | 0260-volume.js |
| solidNow | 18003 | 7 | — | 0260-volume.js |
| showSolidValues | 18010 | 17 | — | 0260-volume.js |
| solidRefresh | 18028 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18033 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18040 | 30 | — | 0260-volume.js |
| volumeSetup | 18071 | 10 | — | 0260-volume.js |
| realRegion | 18091 | 10 | — | 0260-volume.js |
| findRealRegion | 18101 | 58 | — | 0260-volume.js |
| signChanges | 18160 | 9 | — | 0260-volume.js |
| polar | 18169 | 1 | — | 0260-volume.js |
| regionExpr | 18172 | 6 | — | 0260-volume.js |
| regionNumeric | 18180 | 10 | — | 0260-volume.js |
| regionDigits | 18191 | 1 | — | 0260-volume.js |
| regionExact | 18197 | 1 | — | 0260-volume.js |
| regionIntegral | 18200 | 9 | — | 0260-volume.js |
| aboutValue | 18210 | 1 | — | 0260-volume.js |
| computeVolume | 18213 | 32 | — | 0260-volume.js |
| encOffer | 18248 | 9 | — | 0260-volume.js |
| computeSurface | 18259 | 64 | — | 0260-volume.js |
| encD | 18346 | 1 | — | 0260-volume.js |
| encGrid | 18348 | 5 | — | 0260-volume.js |
| encParts | 18354 | 22 | — | 0260-volume.js |
| encEdge | 18378 | 14 | — | 0260-volume.js |
| nearSimples | 18393 | 12 | — | 0260-volume.js |
| nearSimple | 18405 | 1 | — | 0260-volume.js |
| shiftSq | 18407 | 1 | — | 0260-volume.js |
| encValues | 18409 | 1 | — | 0260-volume.js |
| encRound | 18411 | 39 | — | 0260-volume.js |
| encRect | 18452 | 33 | — | 0260-volume.js |
| encSum | 18487 | 28 | — | 0260-volume.js |
| encNumeric | 18517 | 6 | — | 0260-volume.js |
| encText | 18524 | 12 | — | 0260-volume.js |
| encExpr | 18538 | 13 | — | 0260-volume.js |
| encIntegral | 18553 | 20 | — | 0260-volume.js |
| encRegion | 18576 | 34 | — | 0260-volume.js |
| computeEnclosed | 18611 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18701 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18702 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18715 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18727 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18748 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18750 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18850 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18923 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18940 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18940 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18942 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18949 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18964 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18972 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18978 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19012 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19022 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19034 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19118 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19124 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19133 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19212 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19214 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19223 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19248 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19279 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19345 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19365 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19378 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19389 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19390 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19396 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19454 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19455 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19455 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19456 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19457 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19458 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19459 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19496 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19510 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19511 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19517 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19541 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19550 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19585 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19592 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19595 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19602 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19620 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19624 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19650 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19657 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19662 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19663 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19851 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19864 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19914 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19922 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19938 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19972 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19990 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19991 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19998 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20004 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20016 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20021 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20036 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20055 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20076 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20126 | 10 | — | 0290-3d-plot-1.js |
| labText | 20137 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20140 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20141 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20152 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20167 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20172 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20191 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20206 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20235 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20237 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20239 | 1 | — | 0290-3d-plot-1.js |
| digits | 20241 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20251 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20255 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20262 | 29 | — | 0290-3d-plot-1.js |
| digText | 20292 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20301 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20303 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20305 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20309 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20321 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20401 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20410 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20426 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20433 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20606 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20633 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20662 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20683 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20695 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20708 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20721 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20779 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20782 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20811 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20889 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20920 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20961 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21006 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21013 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21019 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21028 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21033 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21039 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21040 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21041 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21045 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21046 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21047 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21055 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21107 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21131 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21188 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21218 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21251 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21275 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21282 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21341 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21348 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21559 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21578 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21621 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21624 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21625 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21627 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21631 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21637 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21752 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21801 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21821 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21956 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21969 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22026 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22147 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22312 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22355 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22556 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22577 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22579 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22590 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22609 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22640 | 1 | — | 0310-3d-plot-3.js |
| pp | 22642 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22645 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22652 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22662 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22669 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22707 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22747 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22755 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22762 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22792 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22794 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22801 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22818 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22832 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22907 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23022 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23092 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23121 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23174 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23199 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23258 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23270 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23522 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23526 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24313 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24326 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24347 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24378 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24598 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24599 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24601 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24610 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24611 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24613 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24616 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24617 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24623 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24634 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24635 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24648 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24681 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24695 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24715 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24738 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24762 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24783 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24798 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24818 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24844 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24855 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24879 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24892 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24918 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25455 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25461 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25463 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25482 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25540 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25544 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25550 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25558 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25570 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25776 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25779 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25782 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25783 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25784 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25810 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25817 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25829 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25838 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25858 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25881 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25887 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25891 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25910 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25948 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25992 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26026 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26028 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26029 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26035 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26037 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26049 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26062 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26074 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26085 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26104 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26117 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26139 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26146 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26158 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26163 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26208 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26236 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26251 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26288 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26356 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26576 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26601 | 14 | — | 0380-user-definitions.js |
| noteNames | 26616 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26635 | 8 | — | 0380-user-definitions.js |
| noArgument | 26644 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26645 | 27 | — | 0380-user-definitions.js |
| renameDef | 26676 | 9 | — | 0380-user-definitions.js |
| defsNow | 26686 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26692 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26708 | 1 | — | 0380-user-definitions.js |
| openDefs | 26709 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26855 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26863 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26882 | 9 | — | 0390-exchange-rates.js |
| openRates | 26891 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26925 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26935 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26936 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26945 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26956 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26966 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27010 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27031 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27043 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27056 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27069 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27070 | 28 | — | 0400-history-search-selection.js |
| selKey | 27103 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27104 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27128 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27153 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27161 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27190 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27198 | 12 | — | 0400-history-search-selection.js |
| selMore | 27210 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27283 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27288 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27300 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27301 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27317 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27326 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27352 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27378 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27392 | 7 | — | 0410-memory-keys.js |
| showMemory | 27399 | 10 | — | 0410-memory-keys.js |
| memOp | 27415 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27433 | 3 | — | 0410-memory-keys.js |
| memAdd | 27438 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27506 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27520 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27525 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27542 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27552 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27558 | 5 | — | 0420-what-is-new.js |
| closeNews | 27565 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27566 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27622 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27645 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27646 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27649 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27660 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27662 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27691 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27701 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27706 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27715 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27765 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27767 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27783 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27792 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27801 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27819 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27841 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27859 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27868 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27885 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27888 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27894 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27903 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27913 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27924 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27948 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27969 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27970 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27984 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27990 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27996 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28011 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28115 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28122 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28150 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28156 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28165 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28172 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28179 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28181 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28187 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28192 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28197 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28198 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28199 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28208 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28213 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28224 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28231 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28255 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28258 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28275 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28306 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28313 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28316 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28319 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28323 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28334 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28353 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28572 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28590 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28592 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28600 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28603 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28612 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28619 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28626 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28654 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28655 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28659 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28671 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28685 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28747 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28780 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28868 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28881 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28914 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28978 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28980 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29018 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29025 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29027 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29028 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29030 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29030 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29032 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29034 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29037 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29041 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29041 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29043 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29044 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29045 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29047 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29049 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29062 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29066 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29067 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29071 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29130 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29140 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29150 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29248 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29322 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29371 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29445 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29485 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29491 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29549 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29556 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29558 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29578 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29579 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29580 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29582 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29585 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29586 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29632 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29647 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29651 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29657 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29663 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29709 | 1 | — | 0450-conversion.js |
| fuelFrom | 29710 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29713 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29732 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29734 | 5 | — | 0460-statistics-1.js |
| statNum | 29740 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29755 | 5 | — | 0460-statistics-1.js |
| statVal | 29764 | 4 | — | 0460-statistics-1.js |
| statPlain | 29776 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29787 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29799 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29811 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29824 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29831 | 4 | — | 0460-statistics-1.js |
| statMedian | 29841 | 1 | — | 0460-statistics-1.js |
| statSum | 29845 | 5 | — | 0460-statistics-1.js |
| statOne | 29851 | 17 | — | 0460-statistics-1.js |
| allSame | 29871 | 1 | — | 0460-statistics-1.js |
| statLine | 29874 | 17 | — | 0460-statistics-1.js |
| statR2 | 29893 | 10 | — | 0460-statistics-1.js |
| statModels | 29904 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30021 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30034 | 21 | — | 0460-statistics-1.js |
| slipKey | 30083 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30085 | 155 | — | 0460-statistics-1.js |
| importDecode | 30255 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30272 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30293 | 7 | — | 0460-statistics-1.js |
| importParse | 30301 | 33 | — | 0460-statistics-1.js |
| importFailText | 30334 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30345 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30360 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30435 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30459 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30465 | 2 | — | 0460-statistics-1.js |
| noteWord | 30469 | 1 | — | 0460-statistics-1.js |
| noteUses | 30471 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30485 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31159 | 9 | — | 0460-statistics-1.js |
| DISTS | 31169 | 7 | — | 0460-statistics-1.js |
| distCheck | 31178 | 7 | — | 0460-statistics-1.js |
| distPdf | 31186 | 14 | — | 0460-statistics-1.js |
| distMoments | 31221 | 7 | — | 0470-statistics-2.js |
| distRange | 31228 | 8 | — | 0470-statistics-2.js |
| distExpr | 31242 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31259 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31302 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31330 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31346 | 8 | — | 0470-statistics-2.js |
| tickNum | 31354 | 1 | — | 0470-statistics-2.js |
| binStep | 31358 | 10 | — | 0470-statistics-2.js |
| statPoly | 31369 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31390 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31392 | 1 | — | 0470-statistics-2.js |
| statsNow | 31398 | 1 | — | 0470-statistics-2.js |
| statsWith | 31405 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31417 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31440 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31454 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32196 | 5 | — | 0470-statistics-2.js |
| convertPane | 32203 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32210 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32634 | 1 | — | 0480-tools-1.js |
| toolMatches | 32635 | 6 | — | 0480-tools-1.js |
| toolTexts | 32646 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32659 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32668 | 4 | — | 0480-tools-1.js |
| toolMoment | 32677 | 1 | — | 0480-tools-1.js |
| toolCopy | 32678 | 1 | — | 0480-tools-1.js |
| toolKeep | 32679 | 1 | — | 0480-tools-1.js |
| toolMemo | 32681 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32682 | 1 | — | 0480-tools-1.js |
| itApi | 32683 | 8 | — | 0480-tools-1.js |
| loadCAD | 32692 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32698 | 4 | — | 0480-tools-1.js |
| cadApi | 32702 | 12 | — | 0480-tools-1.js |
| openCAD | 32714 | 4 | — | 0480-tools-1.js |
| pickCad | 32720 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32745 | 8 | — | 0480-tools-1.js |
| cadArrived | 32753 | 26 | — | 0480-tools-1.js |
| loadAR | 32780 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32783 | 4 | — | 0480-tools-1.js |
| arApi | 32789 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32796 | 3 | — | 0480-tools-1.js |
| loadTech | 32802 | 4 | — | 0480-tools-1.js |
| jsonOf | 32806 | 1 | — | 0480-tools-1.js |
| techApi | 32807 | 23 | — | 0480-tools-1.js |
| openTech | 32830 | 3 | — | 0480-tools-1.js |
| openToolLine | 32834 | 1 | — | 0480-tools-1.js |
| itKindOf | 32839 | 15 | — | 0480-tools-1.js |
| itWork | 32854 | 4 | — | 0480-tools-1.js |
| itPreview | 32859 | 8 | — | 0480-tools-1.js |
| itCommit | 32868 | 11 | — | 0480-tools-1.js |
| updateItBand | 32882 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32898 | 3 | — | 0480-tools-1.js |
| useTool | 32901 | 11 | — | 0480-tools-1.js |
| toolRow | 32912 | 5 | — | 0480-tools-1.js |
| openTools | 32917 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32983 | 2 | — | 0480-tools-1.js |
| PV | 32986 | 23 | — | 0480-tools-1.js |
| PHYS | 33011 | 144 | — | 0480-tools-1.js |
| sigDigits | 33156 | 8 | — | 0480-tools-1.js |
| sigRound | 33166 | 13 | — | 0480-tools-1.js |
| unitShow | 33180 | 1 | — | 0480-tools-1.js |
| supNum | 33181 | 1 | — | 0480-tools-1.js |
| unitDim | 33184 | 8 | — | 0480-tools-1.js |
| closedExpr | 33195 | 1 | — | 0480-tools-1.js |
| physValue | 33196 | 16 | — | 0480-tools-1.js |
| physParse | 33213 | 6 | — | 0480-tools-1.js |
| physSolve | 33220 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33262 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33457 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33458 | 1 | — | 0480-tools-1.js |
| prRng | 33461 | 5 | — | 0480-tools-1.js |
| prGcd | 33466 | 1 | — | 0480-tools-1.js |
| prQ | 33467 | 1 | — | 0480-tools-1.js |
| prQtext | 33468 | 1 | — | 0480-tools-1.js |
| prPoly | 33471 | 9 | — | 0480-tools-1.js |
| prMake | 33481 | 75 | — | 0480-tools-1.js |
| prSteps | 33557 | 1 | — | 0480-tools-1.js |
| prAsk | 33558 | 6 | — | 0480-tools-1.js |
| prAnswer | 33565 | 8 | — | 0480-tools-1.js |
| prParts | 33574 | 7 | — | 0480-tools-1.js |
| prJudge | 33582 | 23 | — | 0480-tools-1.js |
| prHint | 33606 | 11 | — | 0480-tools-1.js |
| prRedo | 33617 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33618 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33619 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33623 | 2 | — | 0480-tools-1.js |
| prIsIT | 33625 | 1 | — | 0480-tools-1.js |
| prSub | 33626 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33627 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33628 | 76 | — | 0480-tools-1.js |
| prAskIT | 33704 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33730 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33742 | 18 | — | 0480-tools-1.js |
| prHintIT | 33761 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33789 | 32 | — | 0480-tools-1.js |
| itGoName | 33937 | 6 | — | 0490-tools-2.js |
| itGo | 33943 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33948 | 23 | — | 0490-tools-2.js |
| openITIndex | 33971 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33985 | 13 | — | 0490-tools-2.js |
| prPrint | 33998 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34008 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34118 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34202 | 1 | — | 0490-tools-2.js |
| cardOf | 34211 | 1 | — | 0490-tools-2.js |
| levelName | 34212 | 1 | — | 0490-tools-2.js |
| openLearn | 34213 | 30 | — | 0490-tools-2.js |
| cardGraph | 34244 | 37 | — | 0490-tools-2.js |
| cardExample | 34285 | 18 | — | 0490-tools-2.js |
| cardSection | 34303 | 1 | — | 0490-tools-2.js |
| symLearned | 34320 | 1 | — | 0490-tools-2.js |
| symDictInto | 34321 | 26 | — | 0490-tools-2.js |
| symExample | 34351 | 7 | — | 0490-tools-2.js |
| symSlider | 34359 | 28 | — | 0490-tools-2.js |
| openSymCard | 34388 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34415 | 33 | — | 0490-tools-2.js |
| openCard | 34449 | 34 | — | 0490-tools-2.js |
| autoArgs | 34484 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34494 | 27 | — | 0490-tools-2.js |
| keyWhere | 34525 | 8 | — | 0490-tools-2.js |
| howShown | 34533 | 1 | — | 0490-tools-2.js |
| howGo | 34534 | 1 | — | 0490-tools-2.js |
| howRow | 34535 | 9 | — | 0490-tools-2.js |
| cardForLine | 34545 | 24 | — | 0490-tools-2.js |
| cardKeys | 34570 | 1 | — | 0490-tools-2.js |
| cardHow | 34575 | 7 | — | 0490-tools-2.js |
| lsE | 34583 | 1 | — | 0490-tools-2.js |
| lsS | 34584 | 1 | — | 0490-tools-2.js |
| ownText | 34586 | 1 | — | 0490-tools-2.js |
| lessonFill | 34597 | 10 | — | 0490-tools-2.js |
| prHow | 34609 | 1 | — | 0490-tools-2.js |
| unitSheet | 34612 | 10 | — | 0490-tools-2.js |
| newestLine | 34625 | 1 | — | 0490-tools-2.js |
| openToolId | 34626 | 1 | — | 0490-tools-2.js |
| open3dTry | 34627 | 7 | — | 0490-tools-2.js |
| needLine | 34634 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34635 | 36 | — | 0490-tools-2.js |
| openAppCard | 34671 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34690 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34695 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34703 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34715 | 8 | — | 0500-lists.js |
| openLists | 34723 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34733 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34800 | 2 | — | 0510-result-actions.js |
| copyActs | 34802 | 1 | — | 0510-result-actions.js |
| valueSheet | 34803 | 6 | — | 0510-result-actions.js |
| resultSheet | 34817 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34830 | 7 | — | 0510-result-actions.js |
| keepResult | 34844 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35018 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35226 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35268 | 1 | — | 0520-settings.js |
| updateChips | 35269 | 12 | — | 0520-settings.js |
| fitBar | 35289 | 6 | — | 0520-settings.js |
| fitEntry | 35309 | 15 | — | 0520-settings.js |
| fieldInSight | 35325 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35335 | 10 | — | 0520-settings.js |
| precisionOther | 35346 | 6 | — | 0520-settings.js |
| cycle | 35352 | 7 | — | 0520-settings.js |
| quickNow | 35363 | 1 | — | 0520-settings.js |
| quickSheet | 35364 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35386 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35408 | 5 | — | 0530-about.js |
| shareApp | 35414 | 6 | — | 0530-about.js |
| sendFeedback | 35422 | 9 | — | 0530-about.js |
| openAbout | 35431 | 51 | — | 0530-about.js |
| loadLicenses | 35483 | 10 | — | 0530-about.js |
| openLicenses | 35493 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35523 | 1 | — | 0540-pro.js |
| proPrompt | 35529 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35566 | 5 | — | 0540-pro.js |
| openTerms | 35574 | 1 | — | 0540-pro.js |
| cautionLine | 35580 | 4 | — | 0540-pro.js |
| joinSentences | 35585 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35590 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35602 | 1 | — | 0540-pro.js |
| PRO_LINE | 35604 | 24 | — | 0540-pro.js |
| PRO_INFO | 35629 | 32 | — | 0540-pro.js |
| proFeatures | 35665 | 7 | — | 0540-pro.js |
| proIco | 35695 | 6 | — | 0540-pro.js |
| freeFeatures | 35702 | 6 | — | 0540-pro.js |
| openPro | 35708 | 7 | — | 0540-pro.js |
| proStrip | 35719 | 18 | — | 0540-pro.js |
| fillPro | 35737 | 78 | — | 0540-pro.js |
| buyPro | 35815 | 4 | — | 0540-pro.js |
| restorePro | 35819 | 5 | — | 0540-pro.js |
| proChanged | 35825 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35841 | 30 | — | 0550-export.js |
| plainNumber | 35876 | 4 | — | 0550-export.js |
| clearHistImport | 35888 | 4 | histImport | 0550-export.js |
| importHistory | 35892 | 6 | histImport | 0550-export.js |
| csvContext | 35913 | 6 | — | 0550-export.js |
| readContext | 35919 | 13 | — | 0550-export.js |
| mapSnapshot | 35932 | 1 | — | 0550-export.js |
| fitFormOk | 35937 | 1 | — | 0550-export.js |
| histArith | 35938 | 1 | — | 0550-export.js |
| histValueOk | 35939 | 1 | — | 0550-export.js |
| saysExact | 35942 | 1 | — | 0550-export.js |
| keptValueOk | 35943 | 1 | — | 0550-export.js |
| histDec | 35951 | 1 | — | 0550-export.js |
| histKindCell | 35959 | 1 | — | 0550-export.js |
| histValueCell | 35967 | 1 | — | 0550-export.js |
| histSolFits | 35970 | 9 | — | 0550-export.js |
| histValueFits | 35982 | 21 | — | 0550-export.js |
| histToolFromFile | 36007 | 15 | — | 0550-export.js |
| exprForm | 36026 | 1 | — | 0550-export.js |
| histKeyExpr | 36027 | 1 | — | 0550-export.js |
| histFromComma | 36029 | 7 | — | 0550-export.js |
| histFromFile | 36040 | 6 | — | 0550-export.js |
| histExprFromFile | 36049 | 4 | — | 0550-export.js |
| histMinute | 36055 | 1 | — | 0550-export.js |
| histFileSame | 36068 | 23 | — | 0550-export.js |
| histAnswerKey | 36094 | 6 | — | 0550-export.js |
| histSameLine | 36103 | 2 | — | 0550-export.js |
| renumberRead | 36109 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36124 | 6 | — | 0550-export.js |
| parseHistoryFile | 36131 | 94 | — | 0550-export.js |
| histCsvKey | 36250 | 1 | — | 0550-export.js |
| readHistoryFile | 36259 | 85 | histPinned | 0550-export.js |
| historyFileText | 36348 | 1 | — | 0550-export.js |
| exportHistory | 36351 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36382 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36387 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36395 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36405 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36411 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36420 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36438 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36468 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36491 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36498 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36534 | 7 | — | 0570-back-pause.js |
| resetKeys | 36545 | 5 | — | 0570-back-pause.js |
| resetSheet | 36550 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36575 | 12 | — | 0570-back-pause.js |
| undoReady | 36589 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36593 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36595 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36598 | 7 | — | 0570-back-pause.js |
| resetAll | 36605 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36635 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36644 | 23 | — | 0570-back-pause.js |
| defsOf | 36667 | 1 | — | 0570-back-pause.js |
| namesGone | 36669 | 10 | — | 0570-back-pause.js |
| putBackLater | 36682 | 7 | — | 0570-back-pause.js |
| lostSheet | 36691 | 10 | — | 0570-back-pause.js |
| resetUndo | 36701 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36762 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36771 | 4 | — | 0570-back-pause.js |
| plainObj | 36775 | 1 | — | 0570-back-pause.js |
| keptInner | 36777 | 1 | — | 0570-back-pause.js |
| nameOk | 36779 | 1 | — | 0570-back-pause.js |
| textOk | 36780 | 1 | — | 0570-back-pause.js |
| defVarOk | 36781 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36782 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36785 | 2 | — | 0570-back-pause.js |
| backupValue | 36788 | 57 | — | 0570-back-pause.js |
| backupCheck | 36848 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36897 | 4 | — | 0570-back-pause.js |
| utf8Size | 36922 | 10 | — | 0570-back-pause.js |
| megabytes | 36932 | 1 | — | 0570-back-pause.js |
| groupedInt | 36933 | 1 | — | 0570-back-pause.js |
| backupOver | 36935 | 35 | — | 0570-back-pause.js |
| backupData | 36971 | 24 | — | 0570-back-pause.js |
| backupExport | 36995 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37032 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37046 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37064 | 13 | — | 0570-back-pause.js |
| backupArrived | 37078 | 7 | — | 0570-back-pause.js |
| backupSheet | 37086 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37116 | 1 | — | 0570-back-pause.js |
| defineEach | 37118 | 13 | — | 0570-back-pause.js |
| backupApply | 37131 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37182 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37183 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37216 | 3 | — | 0580-boot.js |
| activeSkin | 37219 | 1 | — | 0580-boot.js |
| skinFace | 37221 | 6 | — | 0580-boot.js |
| openSettingAt | 37228 | 8 | — | 0580-boot.js |
| openThemes | 37237 | 5 | — | 0580-boot.js |
| closeSkinTip | 37247 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37248 | 21 | skinTip | 0580-boot.js |
| tellBars | 37272 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37282 | 7 | — | 0580-boot.js |
| addKeyHint | 37290 | 4 | — | 0580-boot.js |
| syncKeyHints | 37294 | 6 | — | 0580-boot.js |
| fitKeyHints | 37302 | 13 | — | 0580-boot.js |
| applyTheme | 37316 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37347 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37371 | 19 | — | 0580-boot.js |
| chooseLanguage | 37393 | 5 | — | 0580-boot.js |
| langAutoLabel | 37399 | 5 | — | 0580-boot.js |
| langAutoNote | 37404 | 1 | — | 0580-boot.js |
| setLanguage | 37405 | 25 | — | 0580-boot.js |
| boot | 37454 | 29 | — | 0580-boot.js |
| startupMark | 37488 | 8 | — | 0580-boot.js |
| startEngine | 37496 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
