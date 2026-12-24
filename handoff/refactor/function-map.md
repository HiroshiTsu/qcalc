# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,462、ページの関数の一番上の関数 1,672、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23435 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31363 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30394 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24827 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5398 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23179 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26265 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32119 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28262 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13975 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34927 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16902 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25479 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22264 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9246 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33171 | 187 | tools | 0480-tools-1.js |
| build3d | 19573 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21257 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20342 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17125 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22056 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11643 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29994 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26618 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32920 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16645 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17688 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4871 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16397 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14677 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11811 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28496 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10985 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26790 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8363 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26918 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30267 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12798 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37090 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5362 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5362 | 3 | 2 | commit, commitWork |
| skinTip | 37155 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 35794 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27700 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35307 | 3 | 1 | startEngine |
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
| sampleCurve | 13330 | 27 | — | 0180-plot.js |
| marchCells | 13359 | 48 | — | 0180-plot.js |
| gridAxis | 13407 | 1 | — | 0180-plot.js |
| computeImplicit | 13409 | 50 | — | 0180-plot.js |
| implicitWindow | 13460 | 8 | — | 0180-plot.js |
| shownExpr | 13471 | 1 | — | 0180-plot.js |
| setItems | 13472 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13512 | 1 | — | 0190-sliders.js |
| sliderLetters | 13514 | 10 | — | 0190-sliders.js |
| withSliders | 13525 | 4 | — | 0190-sliders.js |
| sliderOf | 13532 | 9 | — | 0190-sliders.js |
| sliderSet | 13541 | 5 | — | 0190-sliders.js |
| sliderValues | 13546 | 5 | — | 0190-sliders.js |
| sliderShown | 13551 | 1 | — | 0190-sliders.js |
| sliderBox | 13554 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13682 | 22 | — | 0190-sliders.js |
| sliderGif | 13706 | 39 | — | 0190-sliders.js |
| frameWithBand | 13746 | 12 | — | 0190-sliders.js |
| closedCurve | 13760 | 6 | — | 0190-sliders.js |
| selfCrossings | 13772 | 35 | — | 0190-sliders.js |
| crossesItself | 13807 | 38 | — | 0190-sliders.js |
| overlapShare | 13848 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13884 | 1 | — | 0190-sliders.js |
| curveValue | 13885 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13901 | 23 | — | 0190-sliders.js |
| computeCurves | 13924 | 12 | — | 0190-sliders.js |
| curvesBox | 13937 | 8 | — | 0190-sliders.js |
| drawCurves | 13945 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13965 | 10 | — | 0190-sliders.js |
| openPlot | 13975 | 211 | — | 0190-sliders.js |
| openPlotWith | 14194 | 30 | — | 0190-sliders.js |
| askEngine | 14229 | 4 | — | 0190-sliders.js |
| askNumber | 14238 | 4 | — | 0190-sliders.js |
| askText | 14244 | 1 | — | 0190-sliders.js |
| withoutC | 14248 | 8 | — | 0190-sliders.js |
| applyPending | 14257 | 45 | — | 0190-sliders.js |
| compute | 14302 | 98 | — | 0190-sliders.js |
| autoView | 14400 | 50 | — | 0190-sliders.js |
| ctlRoom | 14451 | 4 | — | 0190-sliders.js |
| withoutRoom | 14456 | 5 | — | 0190-sliders.js |
| gifRoom | 14462 | 5 | — | 0190-sliders.js |
| niceStep | 14467 | 6 | — | 0190-sliders.js |
| fmt | 14474 | 7 | — | 0190-sliders.js |
| gridValues | 14483 | 8 | — | 0190-sliders.js |
| viewOk | 14492 | 4 | — | 0190-sliders.js |
| draw | 14496 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14607 | 27 | — | 0190-sliders.js |
| shortValue | 14636 | 10 | — | 0190-sliders.js |
| zoom | 14646 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14677 | 134 | — | 0190-sliders.js |
| showPoint | 14811 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14837 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14885 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14886 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14891 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14907 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14911 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14912 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14927 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14956 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14966 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14987 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15039 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15044 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15046 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15050 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15061 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15072 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15082 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15108 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15124 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15145 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15152 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15159 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15178 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15198 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15211 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15240 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15245 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15258 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15268 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15288 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15311 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15317 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15324 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15343 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15374 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15386 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15399 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15401 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15406 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15412 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15413 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15415 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15416 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15423 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15434 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15462 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15530 | 62 | — | 0230-area.js |
| syncAreaBox | 15593 | 8 | — | 0230-area.js |
| setAreaOpen | 15603 | 11 | — | 0230-area.js |
| revToggled | 15616 | 11 | — | 0230-area.js |
| revFailed | 15635 | 6 | — | 0230-area.js |
| revLit | 15641 | 1 | — | 0230-area.js |
| revTo3d | 15642 | 25 | — | 0230-area.js |
| revHint | 15669 | 13 | — | 0230-area.js |
| revReady | 15684 | 7 | — | 0230-area.js |
| buildShapes | 15695 | 27 | — | 0230-area.js |
| buildShapes2d | 15722 | 1 | — | 0230-area.js |
| drawShape2d | 15725 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15737 | 23 | — | 0230-area.js |
| areaG | 15760 | 1 | — | 0230-area.js |
| areaTyped | 15764 | 1 | — | 0230-area.js |
| areaPairChanged | 15765 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15837 | 16 | — | 0230-area.js |
| findCrossings | 15857 | 35 | — | 0230-area.js |
| crossingsOver | 15895 | 12 | — | 0230-area.js |
| niceNumber | 15909 | 14 | — | 0230-area.js |
| short | 15923 | 1 | — | 0230-area.js |
| splitRoots | 15925 | 8 | — | 0230-area.js |
| computeArea | 15936 | 11 | — | 0230-area.js |
| areaNotDrawn | 15948 | 10 | — | 0230-area.js |
| areaKey | 15959 | 4 | — | 0230-area.js |
| showAreaMode | 15963 | 7 | — | 0230-area.js |
| setAreaMode | 15970 | 11 | — | 0230-area.js |
| revealArea | 15982 | 9 | — | 0230-area.js |
| computeAreaOnly | 15992 | 75 | — | 0230-area.js |
| seriesY | 16069 | 11 | — | 0230-area.js |
| drawArea | 16080 | 88 | — | 0230-area.js |
| fmtK | 16169 | 5 | — | 0230-area.js |
| revState | 16175 | 4 | — | 0230-area.js |
| revUndoable | 16179 | 12 | — | 0230-area.js |
| revRestore | 16191 | 7 | — | 0230-area.js |
| revOpen | 16199 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16218 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16219 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16221 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16226 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16238 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16241 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16256 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16290 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16297 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16305 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16326 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16336 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16340 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16395 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16397 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16535 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16562 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16645 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16791 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16823 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16836 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16852 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16853 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16855 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16867 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16880 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16887 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16891 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16902 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17108 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17125 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17290 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17308 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17311 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17335 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17355 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17362 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17387 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17400 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17466 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17579 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17614 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17627 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17657 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17679 | 1 | — | 0260-volume.js |
| shapeTo3d | 17681 | 7 | — | 0260-volume.js |
| buildVolume3d | 17688 | 143 | — | 0260-volume.js |
| volumeAuto | 17833 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17845 | 6 | — | 0260-volume.js |
| drawSphere | 17853 | 26 | — | 0260-volume.js |
| clearVolume | 17880 | 8 | — | 0260-volume.js |
| setVolumeShade | 17890 | 15 | — | 0260-volume.js |
| solidNow | 17913 | 7 | — | 0260-volume.js |
| showSolidValues | 17920 | 17 | — | 0260-volume.js |
| solidRefresh | 17938 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17943 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17950 | 30 | — | 0260-volume.js |
| volumeSetup | 17981 | 10 | — | 0260-volume.js |
| realRegion | 18001 | 10 | — | 0260-volume.js |
| findRealRegion | 18011 | 58 | — | 0260-volume.js |
| signChanges | 18070 | 9 | — | 0260-volume.js |
| polar | 18079 | 1 | — | 0260-volume.js |
| regionExpr | 18082 | 6 | — | 0260-volume.js |
| regionNumeric | 18090 | 10 | — | 0260-volume.js |
| regionDigits | 18101 | 1 | — | 0260-volume.js |
| regionExact | 18107 | 1 | — | 0260-volume.js |
| regionIntegral | 18110 | 9 | — | 0260-volume.js |
| aboutValue | 18120 | 1 | — | 0260-volume.js |
| computeVolume | 18123 | 32 | — | 0260-volume.js |
| encOffer | 18158 | 9 | — | 0260-volume.js |
| computeSurface | 18169 | 64 | — | 0260-volume.js |
| encD | 18256 | 1 | — | 0260-volume.js |
| encGrid | 18258 | 5 | — | 0260-volume.js |
| encParts | 18264 | 22 | — | 0260-volume.js |
| encEdge | 18288 | 14 | — | 0260-volume.js |
| nearSimples | 18303 | 12 | — | 0260-volume.js |
| nearSimple | 18315 | 1 | — | 0260-volume.js |
| shiftSq | 18317 | 1 | — | 0260-volume.js |
| encValues | 18319 | 1 | — | 0260-volume.js |
| encRound | 18321 | 39 | — | 0260-volume.js |
| encRect | 18362 | 33 | — | 0260-volume.js |
| encSum | 18397 | 28 | — | 0260-volume.js |
| encNumeric | 18427 | 6 | — | 0260-volume.js |
| encText | 18434 | 12 | — | 0260-volume.js |
| encExpr | 18448 | 13 | — | 0260-volume.js |
| encIntegral | 18463 | 20 | — | 0260-volume.js |
| encRegion | 18486 | 34 | — | 0260-volume.js |
| computeEnclosed | 18521 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18611 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18612 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18625 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18637 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18658 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18660 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18760 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18833 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18850 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18850 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18852 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18859 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18874 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18882 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18888 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18922 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18932 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18944 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19028 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19034 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19043 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19122 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19124 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19133 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19158 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19189 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19255 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19275 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19288 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19299 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19300 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19306 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19364 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19365 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19365 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19366 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19367 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19368 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19369 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19406 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19420 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19421 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19427 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19451 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19460 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19495 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19502 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19505 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19512 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19530 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19534 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19560 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19567 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19572 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19573 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19760 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19773 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19823 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19831 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19847 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19881 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19899 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19900 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19907 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19913 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19925 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19930 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19945 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19964 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19985 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20035 | 10 | — | 0290-3d-plot-1.js |
| labText | 20046 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20049 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20050 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20061 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20076 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20081 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20100 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20115 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20144 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20146 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20148 | 1 | — | 0290-3d-plot-1.js |
| digits | 20150 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20160 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20164 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20171 | 29 | — | 0290-3d-plot-1.js |
| digText | 20201 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20210 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20212 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20214 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20218 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20230 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20310 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20319 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20335 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20342 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20515 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20542 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20571 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20592 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20604 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20617 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20630 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20688 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20691 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20720 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20798 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20829 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20870 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20915 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20922 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20928 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20937 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20942 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20948 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20949 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20950 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20954 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20955 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20956 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20964 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21016 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21040 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21097 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21127 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21160 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21184 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21191 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21250 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21257 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21468 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21487 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21530 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21533 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21534 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21536 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21540 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21546 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21661 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21710 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21730 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21865 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21878 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21935 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22056 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22221 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22264 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22465 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22486 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22488 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22499 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22518 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22549 | 1 | — | 0310-3d-plot-3.js |
| pp | 22551 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22554 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22561 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22571 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22578 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22616 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22656 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22664 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22671 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22701 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22703 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22710 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22727 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22741 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22816 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22931 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23001 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23030 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23083 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23108 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23167 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23179 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23431 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23435 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24222 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24235 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24256 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24287 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24507 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24508 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24510 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24519 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24520 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24522 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24525 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24526 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24532 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24543 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24544 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24557 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24590 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24604 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24624 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24647 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24671 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24692 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24707 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24727 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24753 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24764 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24788 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24801 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24827 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25364 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25370 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25372 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25391 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25449 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25453 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25459 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25467 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25479 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25685 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25688 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25691 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25692 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25693 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25719 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25726 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25738 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25747 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25767 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25790 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25796 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25800 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25819 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25857 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25901 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25935 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25937 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25938 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25944 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25946 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25958 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25971 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25983 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25994 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26013 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26026 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26048 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26055 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26067 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26072 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26117 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26145 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26160 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26197 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26265 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26485 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26510 | 14 | — | 0380-user-definitions.js |
| noteNames | 26525 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26544 | 8 | — | 0380-user-definitions.js |
| noArgument | 26553 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26554 | 27 | — | 0380-user-definitions.js |
| renameDef | 26585 | 9 | — | 0380-user-definitions.js |
| defsNow | 26595 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26601 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26617 | 1 | — | 0380-user-definitions.js |
| openDefs | 26618 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26764 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26772 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26791 | 9 | — | 0390-exchange-rates.js |
| openRates | 26800 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26834 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26844 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26845 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26854 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26865 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26875 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26919 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26940 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26952 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26965 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26978 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26979 | 28 | — | 0400-history-search-selection.js |
| selKey | 27012 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27013 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27037 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27062 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27070 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27099 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27107 | 12 | — | 0400-history-search-selection.js |
| selMore | 27119 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27192 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27197 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27209 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27210 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27226 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27235 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27261 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27287 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27301 | 7 | — | 0410-memory-keys.js |
| showMemory | 27308 | 10 | — | 0410-memory-keys.js |
| memOp | 27324 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27342 | 3 | — | 0410-memory-keys.js |
| memAdd | 27347 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27415 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27429 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27434 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27451 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27461 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27467 | 5 | — | 0420-what-is-new.js |
| closeNews | 27474 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27475 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27531 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27554 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27555 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27558 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27569 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27571 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27600 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27610 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27615 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27624 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27674 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27676 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27692 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27701 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27710 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27728 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27750 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27768 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27777 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27794 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27797 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27803 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27812 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27822 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27833 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27857 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27878 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27879 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27893 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27899 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27905 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27920 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28024 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28031 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28059 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28065 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28074 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28081 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28088 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28090 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28096 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28101 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28106 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28107 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28108 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28117 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28122 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28133 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28140 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28164 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28167 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28184 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28215 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28222 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28225 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28228 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28232 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28243 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28262 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28481 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28499 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28501 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28509 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28512 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28521 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28528 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28535 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28563 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28564 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28568 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28580 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28594 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28656 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28689 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28777 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28790 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28823 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28887 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28889 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28927 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28934 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28936 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28937 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28939 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28939 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28941 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28943 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28946 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28950 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28950 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28952 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28953 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28954 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28956 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28958 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28971 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28975 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28976 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28980 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29039 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29049 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29059 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29157 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29231 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29280 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29354 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29394 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29400 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29458 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29465 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29467 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29487 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29488 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29489 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29491 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29494 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29495 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29541 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29556 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29560 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29566 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29572 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29618 | 1 | — | 0450-conversion.js |
| fuelFrom | 29619 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29622 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29641 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29643 | 5 | — | 0460-statistics-1.js |
| statNum | 29649 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29664 | 5 | — | 0460-statistics-1.js |
| statVal | 29673 | 4 | — | 0460-statistics-1.js |
| statPlain | 29685 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29696 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29708 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29720 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29733 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29740 | 4 | — | 0460-statistics-1.js |
| statMedian | 29750 | 1 | — | 0460-statistics-1.js |
| statSum | 29754 | 5 | — | 0460-statistics-1.js |
| statOne | 29760 | 17 | — | 0460-statistics-1.js |
| allSame | 29780 | 1 | — | 0460-statistics-1.js |
| statLine | 29783 | 17 | — | 0460-statistics-1.js |
| statR2 | 29802 | 10 | — | 0460-statistics-1.js |
| statModels | 29813 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29930 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29943 | 21 | — | 0460-statistics-1.js |
| slipKey | 29992 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29994 | 155 | — | 0460-statistics-1.js |
| importDecode | 30164 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30181 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30202 | 7 | — | 0460-statistics-1.js |
| importParse | 30210 | 33 | — | 0460-statistics-1.js |
| importFailText | 30243 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30254 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30269 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30344 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30368 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30374 | 2 | — | 0460-statistics-1.js |
| noteWord | 30378 | 1 | — | 0460-statistics-1.js |
| noteUses | 30380 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30394 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31068 | 9 | — | 0460-statistics-1.js |
| DISTS | 31078 | 7 | — | 0460-statistics-1.js |
| distCheck | 31087 | 7 | — | 0460-statistics-1.js |
| distPdf | 31095 | 14 | — | 0460-statistics-1.js |
| distMoments | 31130 | 7 | — | 0470-statistics-2.js |
| distRange | 31137 | 8 | — | 0470-statistics-2.js |
| distExpr | 31151 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31168 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31211 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31239 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31255 | 8 | — | 0470-statistics-2.js |
| tickNum | 31263 | 1 | — | 0470-statistics-2.js |
| binStep | 31267 | 10 | — | 0470-statistics-2.js |
| statPoly | 31278 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31299 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31301 | 1 | — | 0470-statistics-2.js |
| statsNow | 31307 | 1 | — | 0470-statistics-2.js |
| statsWith | 31314 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31326 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31349 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31363 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32105 | 5 | — | 0470-statistics-2.js |
| convertPane | 32112 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32119 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32543 | 1 | — | 0480-tools-1.js |
| toolMatches | 32544 | 6 | — | 0480-tools-1.js |
| toolTexts | 32555 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32568 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32577 | 4 | — | 0480-tools-1.js |
| toolMoment | 32586 | 1 | — | 0480-tools-1.js |
| toolCopy | 32587 | 1 | — | 0480-tools-1.js |
| toolKeep | 32588 | 1 | — | 0480-tools-1.js |
| toolMemo | 32590 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32591 | 1 | — | 0480-tools-1.js |
| itApi | 32592 | 8 | — | 0480-tools-1.js |
| loadCAD | 32601 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32607 | 4 | — | 0480-tools-1.js |
| cadApi | 32611 | 12 | — | 0480-tools-1.js |
| openCAD | 32623 | 4 | — | 0480-tools-1.js |
| pickCad | 32629 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32654 | 8 | — | 0480-tools-1.js |
| cadArrived | 32662 | 26 | — | 0480-tools-1.js |
| loadAR | 32689 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32692 | 4 | — | 0480-tools-1.js |
| arApi | 32698 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32705 | 3 | — | 0480-tools-1.js |
| loadTech | 32711 | 4 | — | 0480-tools-1.js |
| jsonOf | 32715 | 1 | — | 0480-tools-1.js |
| techApi | 32716 | 23 | — | 0480-tools-1.js |
| openTech | 32739 | 3 | — | 0480-tools-1.js |
| openToolLine | 32743 | 1 | — | 0480-tools-1.js |
| itKindOf | 32748 | 15 | — | 0480-tools-1.js |
| itWork | 32763 | 4 | — | 0480-tools-1.js |
| itPreview | 32768 | 8 | — | 0480-tools-1.js |
| itCommit | 32777 | 11 | — | 0480-tools-1.js |
| updateItBand | 32791 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32807 | 3 | — | 0480-tools-1.js |
| useTool | 32810 | 11 | — | 0480-tools-1.js |
| toolRow | 32821 | 5 | — | 0480-tools-1.js |
| openTools | 32826 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32892 | 2 | — | 0480-tools-1.js |
| PV | 32895 | 23 | — | 0480-tools-1.js |
| PHYS | 32920 | 144 | — | 0480-tools-1.js |
| sigDigits | 33065 | 8 | — | 0480-tools-1.js |
| sigRound | 33075 | 13 | — | 0480-tools-1.js |
| unitShow | 33089 | 1 | — | 0480-tools-1.js |
| supNum | 33090 | 1 | — | 0480-tools-1.js |
| unitDim | 33093 | 8 | — | 0480-tools-1.js |
| closedExpr | 33104 | 1 | — | 0480-tools-1.js |
| physValue | 33105 | 16 | — | 0480-tools-1.js |
| physParse | 33122 | 6 | — | 0480-tools-1.js |
| physSolve | 33129 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33171 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33366 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33367 | 1 | — | 0480-tools-1.js |
| prRng | 33370 | 5 | — | 0480-tools-1.js |
| prGcd | 33375 | 1 | — | 0480-tools-1.js |
| prQ | 33376 | 1 | — | 0480-tools-1.js |
| prQtext | 33377 | 1 | — | 0480-tools-1.js |
| prPoly | 33380 | 9 | — | 0480-tools-1.js |
| prMake | 33390 | 75 | — | 0480-tools-1.js |
| prSteps | 33466 | 1 | — | 0480-tools-1.js |
| prAsk | 33467 | 6 | — | 0480-tools-1.js |
| prAnswer | 33474 | 8 | — | 0480-tools-1.js |
| prParts | 33483 | 7 | — | 0480-tools-1.js |
| prJudge | 33491 | 23 | — | 0480-tools-1.js |
| prHint | 33515 | 11 | — | 0480-tools-1.js |
| prRedo | 33526 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33527 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33528 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33532 | 2 | — | 0480-tools-1.js |
| prIsIT | 33534 | 1 | — | 0480-tools-1.js |
| prSub | 33535 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33536 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33537 | 76 | — | 0480-tools-1.js |
| prAskIT | 33613 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33639 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33651 | 18 | — | 0480-tools-1.js |
| prHintIT | 33670 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33698 | 32 | — | 0480-tools-1.js |
| itGoName | 33846 | 6 | — | 0490-tools-2.js |
| itGo | 33852 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33857 | 23 | — | 0490-tools-2.js |
| openITIndex | 33880 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33894 | 13 | — | 0490-tools-2.js |
| prPrint | 33907 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33917 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34027 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34111 | 1 | — | 0490-tools-2.js |
| cardOf | 34120 | 1 | — | 0490-tools-2.js |
| levelName | 34121 | 1 | — | 0490-tools-2.js |
| openLearn | 34122 | 30 | — | 0490-tools-2.js |
| cardGraph | 34153 | 37 | — | 0490-tools-2.js |
| cardExample | 34194 | 18 | — | 0490-tools-2.js |
| cardSection | 34212 | 1 | — | 0490-tools-2.js |
| symLearned | 34229 | 1 | — | 0490-tools-2.js |
| symDictInto | 34230 | 26 | — | 0490-tools-2.js |
| symExample | 34260 | 7 | — | 0490-tools-2.js |
| symSlider | 34268 | 28 | — | 0490-tools-2.js |
| openSymCard | 34297 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34324 | 33 | — | 0490-tools-2.js |
| openCard | 34358 | 34 | — | 0490-tools-2.js |
| autoArgs | 34393 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34403 | 27 | — | 0490-tools-2.js |
| keyWhere | 34434 | 8 | — | 0490-tools-2.js |
| howShown | 34442 | 1 | — | 0490-tools-2.js |
| howGo | 34443 | 1 | — | 0490-tools-2.js |
| howRow | 34444 | 9 | — | 0490-tools-2.js |
| cardForLine | 34454 | 24 | — | 0490-tools-2.js |
| cardKeys | 34479 | 1 | — | 0490-tools-2.js |
| cardHow | 34484 | 7 | — | 0490-tools-2.js |
| lsE | 34492 | 1 | — | 0490-tools-2.js |
| lsS | 34493 | 1 | — | 0490-tools-2.js |
| ownText | 34495 | 1 | — | 0490-tools-2.js |
| lessonFill | 34506 | 10 | — | 0490-tools-2.js |
| prHow | 34518 | 1 | — | 0490-tools-2.js |
| unitSheet | 34521 | 10 | — | 0490-tools-2.js |
| newestLine | 34534 | 1 | — | 0490-tools-2.js |
| openToolId | 34535 | 1 | — | 0490-tools-2.js |
| open3dTry | 34536 | 7 | — | 0490-tools-2.js |
| needLine | 34543 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34544 | 36 | — | 0490-tools-2.js |
| openAppCard | 34580 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34599 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34604 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34612 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34624 | 8 | — | 0500-lists.js |
| openLists | 34632 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34642 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34709 | 2 | — | 0510-result-actions.js |
| copyActs | 34711 | 1 | — | 0510-result-actions.js |
| valueSheet | 34712 | 6 | — | 0510-result-actions.js |
| resultSheet | 34726 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34739 | 7 | — | 0510-result-actions.js |
| keepResult | 34753 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34927 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35135 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35177 | 1 | — | 0520-settings.js |
| updateChips | 35178 | 12 | — | 0520-settings.js |
| fitBar | 35198 | 6 | — | 0520-settings.js |
| fitEntry | 35218 | 15 | — | 0520-settings.js |
| fieldInSight | 35234 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35244 | 10 | — | 0520-settings.js |
| precisionOther | 35255 | 6 | — | 0520-settings.js |
| cycle | 35261 | 7 | — | 0520-settings.js |
| quickNow | 35272 | 1 | — | 0520-settings.js |
| quickSheet | 35273 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35295 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35317 | 5 | — | 0530-about.js |
| shareApp | 35323 | 6 | — | 0530-about.js |
| sendFeedback | 35331 | 9 | — | 0530-about.js |
| openAbout | 35340 | 51 | — | 0530-about.js |
| loadLicenses | 35392 | 10 | — | 0530-about.js |
| openLicenses | 35402 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35432 | 1 | — | 0540-pro.js |
| proPrompt | 35438 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35475 | 5 | — | 0540-pro.js |
| openTerms | 35483 | 1 | — | 0540-pro.js |
| cautionLine | 35489 | 4 | — | 0540-pro.js |
| joinSentences | 35494 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35499 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35511 | 1 | — | 0540-pro.js |
| PRO_LINE | 35513 | 24 | — | 0540-pro.js |
| PRO_INFO | 35538 | 32 | — | 0540-pro.js |
| proFeatures | 35574 | 7 | — | 0540-pro.js |
| proIco | 35604 | 6 | — | 0540-pro.js |
| freeFeatures | 35611 | 6 | — | 0540-pro.js |
| openPro | 35617 | 7 | — | 0540-pro.js |
| proStrip | 35628 | 18 | — | 0540-pro.js |
| fillPro | 35646 | 78 | — | 0540-pro.js |
| buyPro | 35724 | 4 | — | 0540-pro.js |
| restorePro | 35728 | 5 | — | 0540-pro.js |
| proChanged | 35734 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35750 | 30 | — | 0550-export.js |
| plainNumber | 35785 | 4 | — | 0550-export.js |
| clearHistImport | 35797 | 4 | histImport | 0550-export.js |
| importHistory | 35801 | 6 | histImport | 0550-export.js |
| csvContext | 35822 | 6 | — | 0550-export.js |
| readContext | 35828 | 13 | — | 0550-export.js |
| mapSnapshot | 35841 | 1 | — | 0550-export.js |
| fitFormOk | 35846 | 1 | — | 0550-export.js |
| histArith | 35847 | 1 | — | 0550-export.js |
| histValueOk | 35848 | 1 | — | 0550-export.js |
| saysExact | 35851 | 1 | — | 0550-export.js |
| keptValueOk | 35852 | 1 | — | 0550-export.js |
| histDec | 35860 | 1 | — | 0550-export.js |
| histKindCell | 35868 | 1 | — | 0550-export.js |
| histValueCell | 35876 | 1 | — | 0550-export.js |
| histSolFits | 35879 | 9 | — | 0550-export.js |
| histValueFits | 35891 | 21 | — | 0550-export.js |
| histToolFromFile | 35916 | 15 | — | 0550-export.js |
| exprForm | 35935 | 1 | — | 0550-export.js |
| histKeyExpr | 35936 | 1 | — | 0550-export.js |
| histFromComma | 35938 | 7 | — | 0550-export.js |
| histFromFile | 35949 | 6 | — | 0550-export.js |
| histExprFromFile | 35958 | 4 | — | 0550-export.js |
| histMinute | 35964 | 1 | — | 0550-export.js |
| histFileSame | 35977 | 23 | — | 0550-export.js |
| histAnswerKey | 36003 | 6 | — | 0550-export.js |
| histSameLine | 36012 | 2 | — | 0550-export.js |
| renumberRead | 36018 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36033 | 6 | — | 0550-export.js |
| parseHistoryFile | 36040 | 94 | — | 0550-export.js |
| histCsvKey | 36159 | 1 | — | 0550-export.js |
| readHistoryFile | 36168 | 85 | histPinned | 0550-export.js |
| historyFileText | 36257 | 1 | — | 0550-export.js |
| exportHistory | 36260 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36291 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36296 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36304 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36314 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36320 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36329 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36347 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36377 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36400 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36407 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36443 | 7 | — | 0570-back-pause.js |
| resetKeys | 36454 | 5 | — | 0570-back-pause.js |
| resetSheet | 36459 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36484 | 12 | — | 0570-back-pause.js |
| undoReady | 36498 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36502 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36504 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36507 | 7 | — | 0570-back-pause.js |
| resetAll | 36514 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36544 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36553 | 23 | — | 0570-back-pause.js |
| defsOf | 36576 | 1 | — | 0570-back-pause.js |
| namesGone | 36578 | 10 | — | 0570-back-pause.js |
| putBackLater | 36591 | 7 | — | 0570-back-pause.js |
| lostSheet | 36600 | 10 | — | 0570-back-pause.js |
| resetUndo | 36610 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36671 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36680 | 4 | — | 0570-back-pause.js |
| plainObj | 36684 | 1 | — | 0570-back-pause.js |
| keptInner | 36686 | 1 | — | 0570-back-pause.js |
| nameOk | 36688 | 1 | — | 0570-back-pause.js |
| textOk | 36689 | 1 | — | 0570-back-pause.js |
| defVarOk | 36690 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36691 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36694 | 2 | — | 0570-back-pause.js |
| backupValue | 36697 | 57 | — | 0570-back-pause.js |
| backupCheck | 36757 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36806 | 4 | — | 0570-back-pause.js |
| utf8Size | 36831 | 10 | — | 0570-back-pause.js |
| megabytes | 36841 | 1 | — | 0570-back-pause.js |
| groupedInt | 36842 | 1 | — | 0570-back-pause.js |
| backupOver | 36844 | 35 | — | 0570-back-pause.js |
| backupData | 36880 | 24 | — | 0570-back-pause.js |
| backupExport | 36904 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36941 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36955 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36973 | 13 | — | 0570-back-pause.js |
| backupArrived | 36987 | 7 | — | 0570-back-pause.js |
| backupSheet | 36995 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37025 | 1 | — | 0570-back-pause.js |
| defineEach | 37027 | 13 | — | 0570-back-pause.js |
| backupApply | 37040 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37091 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37092 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37125 | 3 | — | 0580-boot.js |
| activeSkin | 37128 | 1 | — | 0580-boot.js |
| skinFace | 37130 | 6 | — | 0580-boot.js |
| openSettingAt | 37137 | 8 | — | 0580-boot.js |
| openThemes | 37146 | 5 | — | 0580-boot.js |
| closeSkinTip | 37156 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37157 | 21 | skinTip | 0580-boot.js |
| tellBars | 37181 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37191 | 7 | — | 0580-boot.js |
| addKeyHint | 37199 | 4 | — | 0580-boot.js |
| syncKeyHints | 37203 | 6 | — | 0580-boot.js |
| fitKeyHints | 37211 | 13 | — | 0580-boot.js |
| applyTheme | 37225 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37256 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37280 | 19 | — | 0580-boot.js |
| chooseLanguage | 37302 | 5 | — | 0580-boot.js |
| langAutoLabel | 37308 | 5 | — | 0580-boot.js |
| langAutoNote | 37313 | 1 | — | 0580-boot.js |
| setLanguage | 37314 | 25 | — | 0580-boot.js |
| boot | 37363 | 29 | — | 0580-boot.js |
| startupMark | 37397 | 8 | — | 0580-boot.js |
| startEngine | 37405 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
