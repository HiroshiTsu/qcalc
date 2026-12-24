# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,458、ページの関数の一番上の関数 1,673、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23432 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31354 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30385 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24823 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5397 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23176 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26261 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28253 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| buildConverter | 32110 | 215 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13972 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34913 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16899 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25475 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22261 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9243 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33157 | 187 | tools | 0480-tools-1.js |
| build3d | 19570 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21254 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20339 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17122 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22053 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11640 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29985 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26614 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32908 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16642 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17685 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4870 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16394 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14674 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11808 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28487 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10982 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2554 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26786 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8361 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26914 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30258 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12795 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37086 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5361 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5361 | 3 | 2 | commit, commitWork |
| skinTip | 37151 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5361 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12193 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12795 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35790 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3489 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2273 | 4 | 1 | buildKeypad |
| digitsSeen | 27691 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35303 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2689 | 2 | 1 | rpnPaint |
| previewTimer | 3489 | 2 | 1 | exprChanged |
| busyTimer | 5361 | 2 | 1 | commitWork |
| flashTimer | 5684 | 2 | 1 | flashRecorded |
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
| buildKeypad | 2274 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2320 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2343 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2344 | 12 | — | 0080-elements-1.js |
| foldKeys | 2363 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2379 | 35 | — | 0080-elements-1.js |
| setPage | 2414 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2427 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2440 | 9 | — | 0080-elements-1.js |
| progOn | 2460 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2461 | 4 | — | 0080-elements-1.js |
| progType | 2466 | 7 | — | 0080-elements-1.js |
| progInt | 2474 | 5 | — | 0080-elements-1.js |
| progParts | 2479 | 11 | — | 0080-elements-1.js |
| progBand | 2491 | 10 | progEl | 0080-elements-1.js |
| progSave | 2501 | 1 | — | 0080-elements-1.js |
| rpnClean | 2517 | 10 | — | 0080-elements-1.js |
| rpnItem | 2528 | 8 | — | 0080-elements-1.js |
| rpnLine | 2537 | 1 | — | 0080-elements-1.js |
| rpnFill | 2539 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2546 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2553 | 1 | — | 0080-elements-1.js |
| rpnSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2556 | 1 | — | 0080-elements-1.js |
| rpnKey | 2560 | 7 | — | 0080-elements-1.js |
| rpnArg | 2570 | 14 | — | 0080-elements-1.js |
| rpnWork | 2587 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2597 | 1 | — | 0080-elements-1.js |
| rpnTake | 2598 | 15 | — | 0080-elements-1.js |
| rpnOp | 2613 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2638 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2649 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2660 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2666 | 7 | — | 0080-elements-1.js |
| rpnShown | 2677 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2690 | 29 | rpnEl | 0080-elements-1.js |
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
| kmBuild | 3364 | 11 | — | 0086-key-modes.js |
| kmTitle | 3375 | 1 | — | 0086-key-modes.js |
| kmChoose | 3376 | 5 | — | 0086-key-modes.js |
| kmSet | 3381 | 4 | — | 0086-key-modes.js |
| kmSync | 3386 | 22 | — | 0086-key-modes.js |
| kmLeave | 3409 | 1 | — | 0086-key-modes.js |
| focusExpr | 3410 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3423 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3442 | 9 | — | 0090-elements-2.js |
| givenExpr | 3458 | 21 | — | 0090-elements-2.js |
| normalizeField | 3479 | 7 | — | 0090-elements-2.js |
| noteField | 3496 | 9 | — | 0090-elements-2.js |
| stepField | 3505 | 13 | — | 0090-elements-2.js |
| syncTyping | 3520 | 1 | — | 0090-elements-2.js |
| exprChanged | 3521 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3542 | 1 | — | 0090-elements-2.js |
| asRead | 3543 | 1 | — | 0090-elements-2.js |
| treeProblem | 3545 | 17 | — | 0090-elements-2.js |
| isOpen | 3563 | 1 | — | 0090-elements-2.js |
| updateMathView | 3568 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3598 | 9 | — | 0090-elements-2.js |
| mathMarks | 3610 | 9 | — | 0090-elements-2.js |
| naturalSource | 3622 | 8 | — | 0090-elements-2.js |
| revealAt | 3630 | 10 | — | 0090-elements-2.js |
| revealIn | 3641 | 5 | — | 0090-elements-2.js |
| inputNotes | 3678 | 75 | — | 0090-elements-2.js |
| withNotes | 3755 | 10 | — | 0090-elements-2.js |
| previewFor | 3767 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3792 | 9 | — | 0090-elements-2.js |
| previewRefs | 3804 | 9 | — | 0090-elements-2.js |
| runPreview | 3813 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3850 | 16 | — | 0090-elements-2.js |
| shownText | 3867 | 6 | — | 0090-elements-2.js |
| displayResult | 3873 | 6 | — | 0090-elements-2.js |
| copyResultText | 3881 | 5 | — | 0090-elements-2.js |
| latexOf | 3889 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3923 | 20 | — | 0090-elements-2.js |
| ungroupText | 3945 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3951 | 4 | — | 0090-elements-2.js |
| resultText | 3955 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3966 | 40 | — | 0090-elements-2.js |
| supText | 4019 | 1 | — | 0090-elements-2.js |
| topApprox | 4021 | 13 | — | 0090-elements-2.js |
| resultLines | 4035 | 7 | — | 0090-elements-2.js |
| hasUnits | 4043 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4049 | 7 | — | 0090-elements-2.js |
| numberNodes | 4059 | 41 | — | 0090-elements-2.js |
| plainInto | 4101 | 14 | — | 0090-elements-2.js |
| groupText | 4121 | 14 | — | 0090-elements-2.js |
| mathWords | 4139 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4203 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4234 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4271 | 7 | — | 0090-elements-2.js |
| showResult | 4278 | 20 | — | 0090-elements-2.js |
| showReply | 4298 | 1 | — | 0090-elements-2.js |
| fitLines | 4301 | 33 | — | 0090-elements-2.js |
| isMathWord | 4337 | 1 | — | 0090-elements-2.js |
| mathResult | 4340 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4551 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4552 | 6 | — | 0090-elements-2.js |
| argNames | 4622 | 7 | — | 0090-elements-2.js |
| kindText | 4629 | 7 | — | 0090-elements-2.js |
| localMessage | 4638 | 16 | — | 0090-elements-2.js |
| sayable | 4662 | 1 | — | 0090-elements-2.js |
| POLE | 4663 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4664 | 1 | — | 0090-elements-2.js |
| typedCall | 4666 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4670 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4681 | 1 | — | 0100-giac-1.js |
| casKind | 4685 | 4 | — | 0100-giac-1.js |
| lateReply | 4689 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4691 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4702 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4703 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4713 | 7 | — | 0100-giac-1.js |
| casHint | 4721 | 13 | — | 0100-giac-1.js |
| casLoad | 4737 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4741 | 9 | — | 0100-giac-1.js |
| casFailText | 4752 | 1 | — | 0100-giac-1.js |
| casPlain | 4759 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4760 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4765 | 6 | — | 0100-giac-1.js |
| casChecks | 4774 | 1 | — | 0100-giac-1.js |
| casSame | 4775 | 1 | — | 0100-giac-1.js |
| casClose | 4775 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4776 | 1 | — | 0100-giac-1.js |
| casCheck | 4776 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4783 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4813 | 21 | — | 0100-giac-1.js |
| casAngled | 4839 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4845 | 12 | — | 0100-giac-1.js |
| casSigned | 4860 | 9 | — | 0100-giac-1.js |
| casTry | 4870 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5016 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5039 | 64 | — | 0100-giac-1.js |
| whyNone | 5104 | 6 | — | 0100-giac-1.js |
| topArgs | 5111 | 10 | — | 0100-giac-1.js |
| orderNote | 5123 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5126 | 1 | — | 0100-giac-1.js |
| engineForm | 5127 | 1 | — | 0100-giac-1.js |
| exactAgain | 5138 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5149 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5187 | 15 | — | 0100-giac-1.js |
| quantityName | 5202 | 1 | — | 0100-giac-1.js |
| dimText | 5204 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5216 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5221 | 25 | — | 0100-giac-1.js |
| showPreview | 5254 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5266 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5267 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5268 | 36 | — | 0100-giac-1.js |
| inchHint | 5307 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5318 | 1 | — | 0100-giac-1.js |
| symbolNote | 5321 | 21 | — | 0100-giac-1.js |
| inchNote | 5342 | 11 | — | 0100-giac-1.js |
| cutMessage | 5354 | 6 | — | 0100-giac-1.js |
| commit | 5378 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5394 | 3 | — | 0100-giac-1.js |
| commitWork | 5397 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5678 | 1 | — | 0100-giac-1.js |
| keptStale | 5679 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5681 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5685 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5694 | 12 | — | 0100-giac-1.js |
| keepLine | 5706 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5747 | 20 | — | 0100-giac-1.js |
| releaseKept | 5769 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5801 | 1 | — | 0100-giac-1.js |
| keptCut | 5808 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5859 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5884 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5894 | 16 | — | 0100-giac-1.js |
| definitionMade | 5910 | 24 | — | 0100-giac-1.js |
| setInput | 5934 | 12 | — | 0100-giac-1.js |
| hasAns | 5952 | 1 | — | 0110-giac-2.js |
| ansResolved | 5953 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5974 | 7 | — | 0110-giac-2.js |
| announce | 6006 | 7 | — | 0110-giac-2.js |
| formBoxes | 6039 | 1 | — | 0110-giac-2.js |
| cfRow | 6041 | 1 | — | 0110-giac-2.js |
| cfCol | 6042 | 1 | — | 0110-giac-2.js |
| cfOp | 6043 | 1 | — | 0110-giac-2.js |
| cfBig | 6044 | 1 | — | 0110-giac-2.js |
| cfT | 6045 | 1 | — | 0110-giac-2.js |
| cfLbl | 6046 | 1 | — | 0110-giac-2.js |
| textWidth | 6146 | 1 | — | 0110-giac-2.js |
| cfTeX | 6148 | 1 | — | 0110-giac-2.js |
| renderTeX | 6149 | 4 | — | 0110-giac-2.js |
| scanBox | 6157 | 11 | — | 0110-giac-2.js |
| boxText | 6169 | 5 | — | 0110-giac-2.js |
| asUnknown | 6177 | 5 | — | 0110-giac-2.js |
| formUnknown | 6185 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6187 | 9 | — | 0110-giac-2.js |
| formVar | 6197 | 5 | — | 0110-giac-2.js |
| formValue | 6202 | 10 | — | 0110-giac-2.js |
| eqNames | 6213 | 4 | — | 0110-giac-2.js |
| countEq | 6217 | 1 | — | 0110-giac-2.js |
| formProblems | 6219 | 36 | — | 0110-giac-2.js |
| formMissing | 6256 | 9 | — | 0110-giac-2.js |
| openForm | 6266 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6389 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6451 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6475 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6525 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6529 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6564 | 7 | — | 0110-giac-2.js |
| showCellPos | 6571 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6576 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6605 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6615 | 1 | — | 0110-giac-2.js |
| buildEquations | 6616 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6650 | 2 | — | 0110-giac-2.js |
| removeEquation | 6652 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6663 | 6 | — | 0110-giac-2.js |
| eqSide | 6670 | 5 | — | 0110-giac-2.js |
| solveExpr | 6675 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6689 | 4 | — | 0110-giac-2.js |
| closeForm | 6693 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6705 | 4 | — | 0110-giac-2.js |
| focusBox | 6712 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6721 | 11 | — | 0110-giac-2.js |
| formEnter | 6735 | 17 | — | 0110-giac-2.js |
| formChanged | 6752 | 68 | — | 0110-giac-2.js |
| revealResult | 6824 | 14 | — | 0110-giac-2.js |
| formInsert | 6839 | 17 | — | 0110-giac-2.js |
| formCalculate | 6856 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6889 | 8 | — | 0110-giac-2.js |
| formRestore | 6897 | 8 | — | 0110-giac-2.js |
| formRemember | 6906 | 19 | — | 0110-giac-2.js |
| keepDraft | 6928 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6933 | 5 | — | 0110-giac-2.js |
| formStep | 6939 | 14 | — | 0110-giac-2.js |
| formClear | 6953 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6964 | 23 | — | 0110-giac-2.js |
| matrixCells | 6988 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6998 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7011 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7028 | 11 | — | 0110-giac-2.js |
| pasteValue | 7041 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7049 | 10 | — | 0110-giac-2.js |
| pastedValues | 7060 | 12 | — | 0110-giac-2.js |
| pasteText | 7074 | 6 | — | 0110-giac-2.js |
| clipApi | 7083 | 1 | — | 0110-giac-2.js |
| clipShow | 7086 | 4 | — | 0110-giac-2.js |
| clipLook | 7090 | 8 | — | 0110-giac-2.js |
| clipPaste | 7098 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7111 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7178 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7187 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7216 | 27 | — | 0110-giac-2.js |
| parseBlock | 7243 | 17 | — | 0110-giac-2.js |
| formPaste | 7260 | 42 | — | 0110-giac-2.js |
| splitTop | 7304 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7315 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7358 | 9 | — | 0110-giac-2.js |
| hasX | 7373 | 1 | — | 0110-giac-2.js |
| r6 | 7374 | 1 | — | 0110-giac-2.js |
| eqVars | 7375 | 4 | — | 0110-giac-2.js |
| formGraphable | 7379 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7399 | 12 | — | 0110-giac-2.js |
| around | 7411 | 1 | — | 0110-giac-2.js |
| pairText | 7412 | 1 | — | 0110-giac-2.js |
| formGraph | 7413 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7497 | 11 | — | 0120-giac-3.js |
| plotSystem | 7509 | 15 | — | 0120-giac-3.js |
| matrixRows | 7535 | 15 | — | 0120-giac-3.js |
| graphRoute | 7550 | 39 | — | 0120-giac-3.js |
| graphOf | 7589 | 23 | — | 0120-giac-3.js |
| graphLabel | 7613 | 2 | — | 0120-giac-3.js |
| plottable | 7620 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7629 | 1 | — | 0120-giac-3.js |
| beforeClose | 7631 | 4 | — | 0120-giac-3.js |
| selectBox | 7637 | 17 | — | 0120-giac-3.js |
| firstPart | 7656 | 1 | — | 0120-giac-3.js |
| referenceParts | 7670 | 1 | — | 0120-giac-3.js |
| referenceText | 7671 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7672 | 1 | — | 0120-giac-3.js |
| lineRefs | 7674 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7675 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7702 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7723 | 22 | — | 0120-giac-3.js |
| putAns | 7749 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7760 | 1 | — | 0120-giac-3.js |
| isOwnName | 7771 | 1 | — | 0120-giac-3.js |
| ansApart | 7772 | 1 | — | 0120-giac-3.js |
| ansFixed | 7773 | 12 | — | 0120-giac-3.js |
| ansNot | 7785 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7799 | 1 | — | 0120-giac-3.js |
| hasConstant | 7830 | 4 | — | 0120-giac-3.js |
| rowValue | 7835 | 9 | — | 0120-giac-3.js |
| insertText | 7847 | 1 | — | 0120-giac-3.js |
| wrapValue | 7848 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7851 | 7 | — | 0120-giac-3.js |
| roundHowText | 7859 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7865 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7871 | 1 | — | 0120-giac-3.js |
| sureZeros | 7876 | 5 | — | 0120-giac-3.js |
| farFrom | 7882 | 8 | — | 0120-giac-3.js |
| halfUlp | 7891 | 1 | — | 0120-giac-3.js |
| keptValue | 7899 | 8 | — | 0120-giac-3.js |
| applyUnc | 7909 | 1 | — | 0120-giac-3.js |
| settlePM | 7914 | 1 | — | 0120-giac-3.js |
| settleUnc | 7919 | 23 | — | 0120-giac-3.js |
| pmRight | 7959 | 1 | — | 0120-giac-3.js |
| lossKind | 7960 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7975 | 1 | — | 0120-giac-3.js |
| lossFound | 7979 | 18 | — | 0120-giac-3.js |
| settleLoss | 7999 | 35 | — | 0120-giac-3.js |
| lossPreview | 8036 | 6 | — | 0120-giac-3.js |
| decParts | 8044 | 1 | — | 0120-giac-3.js |
| sigDigits | 8046 | 1 | — | 0120-giac-3.js |
| roundSig | 8048 | 1 | — | 0120-giac-3.js |
| decAgree | 8050 | 1 | — | 0120-giac-3.js |
| curPrecision | 8052 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8056 | 1 | — | 0120-giac-3.js |
| ansBack | 8072 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8090 | 1 | — | 0120-giac-3.js |
| bigGet | 8096 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8099 | 1 | — | 0120-giac-3.js |
| bigTried | 8100 | 1 | — | 0120-giac-3.js |
| hpGet | 8101 | 1 | — | 0120-giac-3.js |
| selUnc | 8105 | 5 | — | 0120-giac-3.js |
| lineUsable | 8111 | 1 | — | 0120-giac-3.js |
| refApprox | 8113 | 7 | — | 0120-giac-3.js |
| refineRefs | 8124 | 36 | — | 0120-giac-3.js |
| askExact | 8166 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8174 | 10 | — | 0120-giac-3.js |
| knowSure | 8186 | 26 | — | 0120-giac-3.js |
| sureRefs | 8213 | 6 | — | 0120-giac-3.js |
| lineAgain | 8224 | 1 | — | 0120-giac-3.js |
| ungrouped | 8225 | 1 | — | 0120-giac-3.js |
| bigExact | 8226 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8267 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8279 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8285 | 4 | — | 0120-giac-3.js |
| insertResult | 8290 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8328 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8337 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8339 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8345 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8346 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8354 | 1 | — | 0120-giac-3.js |
| renderHistory | 8362 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8401 | 4 | — | 0120-giac-3.js |
| drawOlder | 8405 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8420 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8424 | 12 | — | 0120-giac-3.js |
| historyItem | 8437 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8500 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8526 | 16 | — | 0120-giac-3.js |
| oneItems | 8548 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8549 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8550 | 11 | — | 0120-giac-3.js |
| oneLines | 8561 | 14 | — | 0120-giac-3.js |
| edgeFade | 8577 | 6 | — | 0120-giac-3.js |
| fadeSel | 8587 | 1 | — | 0120-giac-3.js |
| fadesIn | 8588 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8601 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8613 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8644 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8696 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8697 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8705 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8740 | 1 | — | 0120-giac-3.js |
| historyMenu | 8741 | 93 | — | 0120-giac-3.js |
| functionOfX | 8837 | 8 | — | 0120-giac-3.js |
| outerParens | 8846 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8865 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8924 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8934 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8944 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8957 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8961 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8973 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8975 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8988 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8991 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9011 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9017 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9018 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9025 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9055 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9056 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9060 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9078 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9196 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9243 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9434 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9496 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9531 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9552 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10666 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10680 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10683 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10689 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10690 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10707 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10711 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10712 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10724 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10734 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10796 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10836 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10966 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11008 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11015 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11016 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11028 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11029 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11030 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11031 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11037 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11063 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11073 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11088 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11154 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11196 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11205 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11214 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11223 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11233 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11247 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11263 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11268 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11280 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11281 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11283 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11286 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11292 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11305 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11306 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11308 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11315 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11333 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11344 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11349 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11363 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11379 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11386 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11394 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11395 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11444 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11446 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11490 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11508 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11516 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11537 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11538 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11551 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11567 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11601 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11615 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11622 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11623 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11635 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11640 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11800 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11810 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11828 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11837 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11858 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11864 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11885 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11891 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11901 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11916 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11948 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11953 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11992 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12022 | 4 | — | 0150-a-line-of-the.js |
| layers | 12026 | 17 | — | 0150-a-line-of-the.js |
| panel | 12045 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12090 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12165 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12173 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12194 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12199 | 14 | — | 0160-examples.js |
| runStarter | 12213 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12223 | 1 | — | 0160-examples.js |
| useExample | 12365 | 5 | — | 0160-examples.js |
| openExamples | 12370 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12404 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12444 | 7 | — | 0170-catalogs.js |
| catName | 12488 | 1 | — | 0170-catalogs.js |
| openCatalog | 12641 | 73 | — | 0170-catalogs.js |
| localName | 12719 | 8 | — | 0170-catalogs.js |
| catalogRow | 12727 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12768 | 11 | — | 0170-catalogs.js |
| useItem | 12779 | 5 | — | 0170-catalogs.js |
| unitText | 12821 | 5 | — | 0170-catalogs.js |
| loadSugData | 12826 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12833 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12861 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12877 | 15 | — | 0170-catalogs.js |
| unitsIn | 12894 | 14 | — | 0170-catalogs.js |
| unitNote | 12908 | 1 | — | 0170-catalogs.js |
| conversionChips | 12943 | 13 | — | 0170-catalogs.js |
| nameChips | 12958 | 40 | — | 0170-catalogs.js |
| unitCategory | 12999 | 4 | — | 0170-catalogs.js |
| showSuggest | 13003 | 11 | — | 0170-catalogs.js |
| applySuggest | 13015 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13036 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13078 | 62 | — | 0170-catalogs.js |
| argContext | 13146 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13165 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13201 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13229 | 1 | — | 0180-plot.js |
| topParts | 13231 | 12 | — | 0180-plot.js |
| topEquals | 13244 | 9 | — | 0180-plot.js |
| polarText | 13254 | 1 | — | 0180-plot.js |
| lineItems | 13256 | 28 | — | 0180-plot.js |
| equal2dKey | 13288 | 1 | — | 0180-plot.js |
| equal2dFor | 13289 | 9 | — | 0180-plot.js |
| plotItems | 13298 | 7 | — | 0180-plot.js |
| itemDefines | 13308 | 1 | — | 0180-plot.js |
| boxKind | 13323 | 1 | — | 0180-plot.js |
| tRange | 13325 | 1 | — | 0180-plot.js |
| sampleCurve | 13327 | 27 | — | 0180-plot.js |
| marchCells | 13356 | 48 | — | 0180-plot.js |
| gridAxis | 13404 | 1 | — | 0180-plot.js |
| computeImplicit | 13406 | 50 | — | 0180-plot.js |
| implicitWindow | 13457 | 8 | — | 0180-plot.js |
| shownExpr | 13468 | 1 | — | 0180-plot.js |
| setItems | 13469 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13509 | 1 | — | 0190-sliders.js |
| sliderLetters | 13511 | 10 | — | 0190-sliders.js |
| withSliders | 13522 | 4 | — | 0190-sliders.js |
| sliderOf | 13529 | 9 | — | 0190-sliders.js |
| sliderSet | 13538 | 5 | — | 0190-sliders.js |
| sliderValues | 13543 | 5 | — | 0190-sliders.js |
| sliderShown | 13548 | 1 | — | 0190-sliders.js |
| sliderBox | 13551 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13679 | 22 | — | 0190-sliders.js |
| sliderGif | 13703 | 39 | — | 0190-sliders.js |
| frameWithBand | 13743 | 12 | — | 0190-sliders.js |
| closedCurve | 13757 | 6 | — | 0190-sliders.js |
| selfCrossings | 13769 | 35 | — | 0190-sliders.js |
| crossesItself | 13804 | 38 | — | 0190-sliders.js |
| overlapShare | 13845 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13881 | 1 | — | 0190-sliders.js |
| curveValue | 13882 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13898 | 23 | — | 0190-sliders.js |
| computeCurves | 13921 | 12 | — | 0190-sliders.js |
| curvesBox | 13934 | 8 | — | 0190-sliders.js |
| drawCurves | 13942 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13962 | 10 | — | 0190-sliders.js |
| openPlot | 13972 | 211 | — | 0190-sliders.js |
| openPlotWith | 14191 | 30 | — | 0190-sliders.js |
| askEngine | 14226 | 4 | — | 0190-sliders.js |
| askNumber | 14235 | 4 | — | 0190-sliders.js |
| askText | 14241 | 1 | — | 0190-sliders.js |
| withoutC | 14245 | 8 | — | 0190-sliders.js |
| applyPending | 14254 | 45 | — | 0190-sliders.js |
| compute | 14299 | 98 | — | 0190-sliders.js |
| autoView | 14397 | 50 | — | 0190-sliders.js |
| ctlRoom | 14448 | 4 | — | 0190-sliders.js |
| withoutRoom | 14453 | 5 | — | 0190-sliders.js |
| gifRoom | 14459 | 5 | — | 0190-sliders.js |
| niceStep | 14464 | 6 | — | 0190-sliders.js |
| fmt | 14471 | 7 | — | 0190-sliders.js |
| gridValues | 14480 | 8 | — | 0190-sliders.js |
| viewOk | 14489 | 4 | — | 0190-sliders.js |
| draw | 14493 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14604 | 27 | — | 0190-sliders.js |
| shortValue | 14633 | 10 | — | 0190-sliders.js |
| zoom | 14643 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14674 | 134 | — | 0190-sliders.js |
| showPoint | 14808 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14834 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14882 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14883 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14888 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14904 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14908 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14909 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14924 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14953 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14963 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14984 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15036 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15040 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15041 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15047 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15058 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15069 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15079 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15105 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15121 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15142 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15149 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15156 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15175 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15195 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15208 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15237 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15242 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15263 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15265 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15285 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15308 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15314 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15321 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15340 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15371 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15383 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15396 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15398 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15403 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15409 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15410 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15412 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15413 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15420 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15431 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15459 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15527 | 62 | — | 0230-area.js |
| syncAreaBox | 15590 | 8 | — | 0230-area.js |
| setAreaOpen | 15600 | 11 | — | 0230-area.js |
| revToggled | 15613 | 11 | — | 0230-area.js |
| revFailed | 15632 | 6 | — | 0230-area.js |
| revLit | 15638 | 1 | — | 0230-area.js |
| revTo3d | 15639 | 25 | — | 0230-area.js |
| revHint | 15666 | 13 | — | 0230-area.js |
| revReady | 15681 | 7 | — | 0230-area.js |
| buildShapes | 15692 | 27 | — | 0230-area.js |
| buildShapes2d | 15719 | 1 | — | 0230-area.js |
| drawShape2d | 15722 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15734 | 23 | — | 0230-area.js |
| areaG | 15757 | 1 | — | 0230-area.js |
| areaTyped | 15761 | 1 | — | 0230-area.js |
| areaPairChanged | 15762 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15834 | 16 | — | 0230-area.js |
| findCrossings | 15854 | 35 | — | 0230-area.js |
| crossingsOver | 15892 | 12 | — | 0230-area.js |
| niceNumber | 15906 | 14 | — | 0230-area.js |
| short | 15920 | 1 | — | 0230-area.js |
| splitRoots | 15922 | 8 | — | 0230-area.js |
| computeArea | 15933 | 11 | — | 0230-area.js |
| areaNotDrawn | 15945 | 10 | — | 0230-area.js |
| areaKey | 15956 | 4 | — | 0230-area.js |
| showAreaMode | 15960 | 7 | — | 0230-area.js |
| setAreaMode | 15967 | 11 | — | 0230-area.js |
| revealArea | 15979 | 9 | — | 0230-area.js |
| computeAreaOnly | 15989 | 75 | — | 0230-area.js |
| seriesY | 16066 | 11 | — | 0230-area.js |
| drawArea | 16077 | 88 | — | 0230-area.js |
| fmtK | 16166 | 5 | — | 0230-area.js |
| revState | 16172 | 4 | — | 0230-area.js |
| revUndoable | 16176 | 12 | — | 0230-area.js |
| revRestore | 16188 | 7 | — | 0230-area.js |
| revOpen | 16196 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16215 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16216 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16218 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16223 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16235 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16238 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16253 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16287 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16294 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16302 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16323 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16333 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16337 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16392 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16394 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16532 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16559 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16642 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16788 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16820 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16833 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16849 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16850 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16852 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16864 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16877 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16884 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16888 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16899 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17105 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17122 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17287 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17305 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17308 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17332 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17352 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17359 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17384 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17397 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17463 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17576 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17611 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17624 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17654 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17676 | 1 | — | 0260-volume.js |
| shapeTo3d | 17678 | 7 | — | 0260-volume.js |
| buildVolume3d | 17685 | 143 | — | 0260-volume.js |
| volumeAuto | 17830 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17842 | 6 | — | 0260-volume.js |
| drawSphere | 17850 | 26 | — | 0260-volume.js |
| clearVolume | 17877 | 8 | — | 0260-volume.js |
| setVolumeShade | 17887 | 15 | — | 0260-volume.js |
| solidNow | 17910 | 7 | — | 0260-volume.js |
| showSolidValues | 17917 | 17 | — | 0260-volume.js |
| solidRefresh | 17935 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17940 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17947 | 30 | — | 0260-volume.js |
| volumeSetup | 17978 | 10 | — | 0260-volume.js |
| realRegion | 17998 | 10 | — | 0260-volume.js |
| findRealRegion | 18008 | 58 | — | 0260-volume.js |
| signChanges | 18067 | 9 | — | 0260-volume.js |
| polar | 18076 | 1 | — | 0260-volume.js |
| regionExpr | 18079 | 6 | — | 0260-volume.js |
| regionNumeric | 18087 | 10 | — | 0260-volume.js |
| regionDigits | 18098 | 1 | — | 0260-volume.js |
| regionExact | 18104 | 1 | — | 0260-volume.js |
| regionIntegral | 18107 | 9 | — | 0260-volume.js |
| aboutValue | 18117 | 1 | — | 0260-volume.js |
| computeVolume | 18120 | 32 | — | 0260-volume.js |
| encOffer | 18155 | 9 | — | 0260-volume.js |
| computeSurface | 18166 | 64 | — | 0260-volume.js |
| encD | 18253 | 1 | — | 0260-volume.js |
| encGrid | 18255 | 5 | — | 0260-volume.js |
| encParts | 18261 | 22 | — | 0260-volume.js |
| encEdge | 18285 | 14 | — | 0260-volume.js |
| nearSimples | 18300 | 12 | — | 0260-volume.js |
| nearSimple | 18312 | 1 | — | 0260-volume.js |
| shiftSq | 18314 | 1 | — | 0260-volume.js |
| encValues | 18316 | 1 | — | 0260-volume.js |
| encRound | 18318 | 39 | — | 0260-volume.js |
| encRect | 18359 | 33 | — | 0260-volume.js |
| encSum | 18394 | 28 | — | 0260-volume.js |
| encNumeric | 18424 | 6 | — | 0260-volume.js |
| encText | 18431 | 12 | — | 0260-volume.js |
| encExpr | 18445 | 13 | — | 0260-volume.js |
| encIntegral | 18460 | 20 | — | 0260-volume.js |
| encRegion | 18483 | 34 | — | 0260-volume.js |
| computeEnclosed | 18518 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18608 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18609 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18622 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18634 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18655 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18657 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18757 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18830 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18847 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18847 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18849 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18856 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18871 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18879 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18885 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18919 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18929 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18941 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19025 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19031 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19040 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19119 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19121 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19130 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19155 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19186 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19252 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19272 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19285 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19296 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19297 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19303 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19361 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19362 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19362 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19363 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19364 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19365 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19366 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19403 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19417 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19418 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19424 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19448 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19457 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19492 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19499 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19502 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19509 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19527 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19531 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19557 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19564 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19569 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19570 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19757 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19770 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19820 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19828 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19844 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19878 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19896 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19897 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19904 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19910 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19922 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19927 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19942 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19961 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19982 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20032 | 10 | — | 0290-3d-plot-1.js |
| labText | 20043 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20046 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20047 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20058 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20073 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20078 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20097 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20112 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20141 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20143 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20145 | 1 | — | 0290-3d-plot-1.js |
| digits | 20147 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20157 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20161 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20168 | 29 | — | 0290-3d-plot-1.js |
| digText | 20198 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20207 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20209 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20211 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20215 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20227 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20307 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20316 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20332 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20339 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20512 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20539 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20568 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20589 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20601 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20614 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20627 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20685 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20688 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20717 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20795 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20826 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20867 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20912 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20919 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20925 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20934 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20939 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20945 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20946 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20947 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20951 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20952 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20953 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20961 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21013 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21037 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21094 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21124 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21157 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21181 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21188 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21247 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21254 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21465 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21484 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21527 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21530 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21531 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21533 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21537 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21543 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21658 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21707 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21727 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21862 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21875 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21932 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22053 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22218 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22261 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22462 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22483 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22485 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22496 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22515 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22546 | 1 | — | 0310-3d-plot-3.js |
| pp | 22548 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22551 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22558 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22568 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22575 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22613 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22653 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22661 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22668 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22698 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22700 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22707 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22724 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22738 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22813 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22928 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22998 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23027 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23080 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23105 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23164 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23176 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23428 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23432 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24219 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24232 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24253 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24284 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24504 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24505 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24507 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24516 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24517 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24519 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24522 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24523 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24529 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24540 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24541 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24554 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24587 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24601 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24621 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24644 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24668 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24689 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24704 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24724 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24750 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24760 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24784 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24797 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24823 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25360 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25366 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25368 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25387 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25445 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25449 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25455 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25463 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25475 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25681 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25684 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25687 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25688 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25689 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25715 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25722 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25734 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25743 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25763 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25786 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25792 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25796 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25815 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25853 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25897 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25931 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25933 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25934 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25940 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25942 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25954 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25967 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25979 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25990 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26009 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26022 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26044 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26051 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26063 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26068 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26113 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26141 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26156 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26193 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26261 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26481 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26506 | 14 | — | 0380-user-definitions.js |
| noteNames | 26521 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26540 | 8 | — | 0380-user-definitions.js |
| noArgument | 26549 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26550 | 27 | — | 0380-user-definitions.js |
| renameDef | 26581 | 9 | — | 0380-user-definitions.js |
| defsNow | 26591 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26597 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26613 | 1 | — | 0380-user-definitions.js |
| openDefs | 26614 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26760 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26768 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26787 | 9 | — | 0390-exchange-rates.js |
| openRates | 26796 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26830 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26840 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26841 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26850 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26861 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26871 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26915 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26936 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26948 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26961 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26974 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26975 | 28 | — | 0400-history-search-selection.js |
| selKey | 27008 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27009 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27033 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27058 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27066 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27095 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27103 | 12 | — | 0400-history-search-selection.js |
| selMore | 27115 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27188 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27193 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27205 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27206 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27222 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27231 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27257 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27283 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27297 | 7 | — | 0410-memory-keys.js |
| showMemory | 27304 | 10 | — | 0410-memory-keys.js |
| memOp | 27320 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27338 | 3 | — | 0410-memory-keys.js |
| memAdd | 27343 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27411 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 27420 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27425 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27442 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27452 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27458 | 5 | — | 0420-what-is-new.js |
| closeNews | 27465 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27466 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27522 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27545 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27546 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27549 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27560 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27562 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27591 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27601 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27606 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27615 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27665 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27667 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27683 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27692 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27701 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27719 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27741 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27759 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27768 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27785 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27788 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27794 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27803 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27813 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27824 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27848 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27869 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27870 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27884 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27890 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27896 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27911 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28015 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28022 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28050 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28056 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28065 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28072 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28079 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28081 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28087 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28092 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28097 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28098 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28099 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28108 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28113 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28124 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28131 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28155 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28158 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28175 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28206 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28213 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28216 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28219 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28223 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28234 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28253 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28472 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28490 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28492 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28500 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28503 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28512 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28519 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28526 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28554 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28555 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28559 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28571 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28585 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28647 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28680 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28768 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28781 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28814 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28878 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28880 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28918 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28925 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28927 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28928 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28930 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28930 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28932 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28934 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28937 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28941 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28941 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28943 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28944 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28947 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28949 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28962 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28966 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28967 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28971 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29030 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29040 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29050 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29148 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29222 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29271 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29345 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29385 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29391 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29449 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29456 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29458 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29478 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29479 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29480 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29482 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29485 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29486 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29532 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29547 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29551 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29557 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29563 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29609 | 1 | — | 0450-conversion.js |
| fuelFrom | 29610 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29613 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29632 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29634 | 5 | — | 0460-statistics-1.js |
| statNum | 29640 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29655 | 5 | — | 0460-statistics-1.js |
| statVal | 29664 | 4 | — | 0460-statistics-1.js |
| statPlain | 29676 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29687 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29699 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29711 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29724 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29731 | 4 | — | 0460-statistics-1.js |
| statMedian | 29741 | 1 | — | 0460-statistics-1.js |
| statSum | 29745 | 5 | — | 0460-statistics-1.js |
| statOne | 29751 | 17 | — | 0460-statistics-1.js |
| allSame | 29771 | 1 | — | 0460-statistics-1.js |
| statLine | 29774 | 17 | — | 0460-statistics-1.js |
| statR2 | 29793 | 10 | — | 0460-statistics-1.js |
| statModels | 29804 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29921 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29934 | 21 | — | 0460-statistics-1.js |
| slipKey | 29983 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29985 | 155 | — | 0460-statistics-1.js |
| importDecode | 30155 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30172 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30193 | 7 | — | 0460-statistics-1.js |
| importParse | 30201 | 33 | — | 0460-statistics-1.js |
| importFailText | 30234 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30245 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30260 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30335 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30359 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30365 | 2 | — | 0460-statistics-1.js |
| noteWord | 30369 | 1 | — | 0460-statistics-1.js |
| noteUses | 30371 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30385 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31059 | 9 | — | 0460-statistics-1.js |
| DISTS | 31069 | 7 | — | 0460-statistics-1.js |
| distCheck | 31078 | 7 | — | 0460-statistics-1.js |
| distPdf | 31086 | 14 | — | 0460-statistics-1.js |
| distMoments | 31121 | 7 | — | 0470-statistics-2.js |
| distRange | 31128 | 8 | — | 0470-statistics-2.js |
| distExpr | 31142 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31159 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31202 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31230 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31246 | 8 | — | 0470-statistics-2.js |
| tickNum | 31254 | 1 | — | 0470-statistics-2.js |
| binStep | 31258 | 10 | — | 0470-statistics-2.js |
| statPoly | 31269 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31290 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31292 | 1 | — | 0470-statistics-2.js |
| statsNow | 31298 | 1 | — | 0470-statistics-2.js |
| statsWith | 31305 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31317 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31340 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31354 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32096 | 5 | — | 0470-statistics-2.js |
| convertPane | 32103 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32110 | 215 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32531 | 1 | — | 0480-tools-1.js |
| toolMatches | 32532 | 6 | — | 0480-tools-1.js |
| toolTexts | 32543 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32556 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32565 | 4 | — | 0480-tools-1.js |
| toolMoment | 32574 | 1 | — | 0480-tools-1.js |
| toolCopy | 32575 | 1 | — | 0480-tools-1.js |
| toolKeep | 32576 | 1 | — | 0480-tools-1.js |
| toolMemo | 32578 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32579 | 1 | — | 0480-tools-1.js |
| itApi | 32580 | 8 | — | 0480-tools-1.js |
| loadCAD | 32589 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32595 | 4 | — | 0480-tools-1.js |
| cadApi | 32599 | 12 | — | 0480-tools-1.js |
| openCAD | 32611 | 4 | — | 0480-tools-1.js |
| pickCad | 32617 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32642 | 8 | — | 0480-tools-1.js |
| cadArrived | 32650 | 26 | — | 0480-tools-1.js |
| loadAR | 32677 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32680 | 4 | — | 0480-tools-1.js |
| arApi | 32686 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32693 | 3 | — | 0480-tools-1.js |
| loadTech | 32699 | 4 | — | 0480-tools-1.js |
| jsonOf | 32703 | 1 | — | 0480-tools-1.js |
| techApi | 32704 | 23 | — | 0480-tools-1.js |
| openTech | 32727 | 3 | — | 0480-tools-1.js |
| openToolLine | 32731 | 1 | — | 0480-tools-1.js |
| itKindOf | 32736 | 15 | — | 0480-tools-1.js |
| itWork | 32751 | 4 | — | 0480-tools-1.js |
| itPreview | 32756 | 8 | — | 0480-tools-1.js |
| itCommit | 32765 | 11 | — | 0480-tools-1.js |
| updateItBand | 32779 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32795 | 3 | — | 0480-tools-1.js |
| useTool | 32798 | 11 | — | 0480-tools-1.js |
| toolRow | 32809 | 5 | — | 0480-tools-1.js |
| openTools | 32814 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32880 | 2 | — | 0480-tools-1.js |
| PV | 32883 | 23 | — | 0480-tools-1.js |
| PHYS | 32908 | 144 | — | 0480-tools-1.js |
| sigDigits | 33053 | 8 | — | 0480-tools-1.js |
| sigRound | 33063 | 13 | — | 0480-tools-1.js |
| unitShow | 33077 | 1 | — | 0480-tools-1.js |
| supNum | 33078 | 1 | — | 0480-tools-1.js |
| unitDim | 33081 | 8 | — | 0480-tools-1.js |
| closedExpr | 33092 | 1 | — | 0480-tools-1.js |
| physValue | 33093 | 15 | — | 0480-tools-1.js |
| physParse | 33109 | 6 | — | 0480-tools-1.js |
| physSolve | 33116 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 33157 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33352 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33353 | 1 | — | 0480-tools-1.js |
| prRng | 33356 | 5 | — | 0480-tools-1.js |
| prGcd | 33361 | 1 | — | 0480-tools-1.js |
| prQ | 33362 | 1 | — | 0480-tools-1.js |
| prQtext | 33363 | 1 | — | 0480-tools-1.js |
| prPoly | 33366 | 9 | — | 0480-tools-1.js |
| prMake | 33376 | 75 | — | 0480-tools-1.js |
| prSteps | 33452 | 1 | — | 0480-tools-1.js |
| prAsk | 33453 | 6 | — | 0480-tools-1.js |
| prAnswer | 33460 | 8 | — | 0480-tools-1.js |
| prParts | 33469 | 7 | — | 0480-tools-1.js |
| prJudge | 33477 | 23 | — | 0480-tools-1.js |
| prHint | 33501 | 11 | — | 0480-tools-1.js |
| prRedo | 33512 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33513 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33514 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33518 | 2 | — | 0480-tools-1.js |
| prIsIT | 33520 | 1 | — | 0480-tools-1.js |
| prSub | 33521 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33522 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33523 | 76 | — | 0480-tools-1.js |
| prAskIT | 33599 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33625 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33637 | 18 | — | 0480-tools-1.js |
| prHintIT | 33656 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33684 | 32 | — | 0480-tools-1.js |
| itGoName | 33832 | 6 | — | 0490-tools-2.js |
| itGo | 33838 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33843 | 23 | — | 0490-tools-2.js |
| openITIndex | 33866 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33880 | 13 | — | 0490-tools-2.js |
| prPrint | 33893 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33903 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34013 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34097 | 1 | — | 0490-tools-2.js |
| cardOf | 34106 | 1 | — | 0490-tools-2.js |
| levelName | 34107 | 1 | — | 0490-tools-2.js |
| openLearn | 34108 | 30 | — | 0490-tools-2.js |
| cardGraph | 34139 | 37 | — | 0490-tools-2.js |
| cardExample | 34180 | 18 | — | 0490-tools-2.js |
| cardSection | 34198 | 1 | — | 0490-tools-2.js |
| symLearned | 34215 | 1 | — | 0490-tools-2.js |
| symDictInto | 34216 | 26 | — | 0490-tools-2.js |
| symExample | 34246 | 7 | — | 0490-tools-2.js |
| symSlider | 34254 | 28 | — | 0490-tools-2.js |
| openSymCard | 34283 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34310 | 33 | — | 0490-tools-2.js |
| openCard | 34344 | 34 | — | 0490-tools-2.js |
| autoArgs | 34379 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34389 | 27 | — | 0490-tools-2.js |
| keyWhere | 34420 | 8 | — | 0490-tools-2.js |
| howShown | 34428 | 1 | — | 0490-tools-2.js |
| howGo | 34429 | 1 | — | 0490-tools-2.js |
| howRow | 34430 | 9 | — | 0490-tools-2.js |
| cardForLine | 34440 | 24 | — | 0490-tools-2.js |
| cardKeys | 34465 | 1 | — | 0490-tools-2.js |
| cardHow | 34470 | 7 | — | 0490-tools-2.js |
| lsE | 34478 | 1 | — | 0490-tools-2.js |
| lsS | 34479 | 1 | — | 0490-tools-2.js |
| ownText | 34481 | 1 | — | 0490-tools-2.js |
| lessonFill | 34492 | 10 | — | 0490-tools-2.js |
| prHow | 34504 | 1 | — | 0490-tools-2.js |
| unitSheet | 34507 | 10 | — | 0490-tools-2.js |
| newestLine | 34520 | 1 | — | 0490-tools-2.js |
| openToolId | 34521 | 1 | — | 0490-tools-2.js |
| open3dTry | 34522 | 7 | — | 0490-tools-2.js |
| needLine | 34529 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34530 | 36 | — | 0490-tools-2.js |
| openAppCard | 34566 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34585 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34590 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34598 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34610 | 8 | — | 0500-lists.js |
| openLists | 34618 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34628 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34695 | 2 | — | 0510-result-actions.js |
| copyActs | 34697 | 1 | — | 0510-result-actions.js |
| valueSheet | 34698 | 6 | — | 0510-result-actions.js |
| resultSheet | 34712 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34725 | 7 | — | 0510-result-actions.js |
| keepResult | 34739 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34913 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35121 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35163 | 1 | — | 0520-settings.js |
| updateChips | 35164 | 12 | — | 0520-settings.js |
| fitBar | 35184 | 6 | — | 0520-settings.js |
| fitEntry | 35204 | 15 | — | 0520-settings.js |
| fieldInSight | 35220 | 6 | — | 0520-settings.js |
| newScreen | 35230 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35240 | 10 | — | 0520-settings.js |
| precisionOther | 35251 | 6 | — | 0520-settings.js |
| cycle | 35257 | 7 | — | 0520-settings.js |
| quickNow | 35268 | 1 | — | 0520-settings.js |
| quickSheet | 35269 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35291 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35313 | 5 | — | 0530-about.js |
| shareApp | 35319 | 6 | — | 0530-about.js |
| sendFeedback | 35327 | 9 | — | 0530-about.js |
| openAbout | 35336 | 51 | — | 0530-about.js |
| loadLicenses | 35388 | 10 | — | 0530-about.js |
| openLicenses | 35398 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35428 | 1 | — | 0540-pro.js |
| proPrompt | 35434 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35471 | 5 | — | 0540-pro.js |
| openTerms | 35479 | 1 | — | 0540-pro.js |
| cautionLine | 35485 | 4 | — | 0540-pro.js |
| joinSentences | 35490 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35495 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35507 | 1 | — | 0540-pro.js |
| PRO_LINE | 35509 | 24 | — | 0540-pro.js |
| PRO_INFO | 35534 | 32 | — | 0540-pro.js |
| proFeatures | 35570 | 7 | — | 0540-pro.js |
| proIco | 35600 | 6 | — | 0540-pro.js |
| freeFeatures | 35607 | 6 | — | 0540-pro.js |
| openPro | 35613 | 7 | — | 0540-pro.js |
| proStrip | 35624 | 18 | — | 0540-pro.js |
| fillPro | 35642 | 78 | — | 0540-pro.js |
| buyPro | 35720 | 4 | — | 0540-pro.js |
| restorePro | 35724 | 5 | — | 0540-pro.js |
| proChanged | 35730 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35746 | 30 | — | 0550-export.js |
| plainNumber | 35781 | 4 | — | 0550-export.js |
| clearHistImport | 35793 | 4 | histImport | 0550-export.js |
| importHistory | 35797 | 6 | histImport | 0550-export.js |
| csvContext | 35818 | 6 | — | 0550-export.js |
| readContext | 35824 | 13 | — | 0550-export.js |
| mapSnapshot | 35837 | 1 | — | 0550-export.js |
| fitFormOk | 35842 | 1 | — | 0550-export.js |
| histArith | 35843 | 1 | — | 0550-export.js |
| histValueOk | 35844 | 1 | — | 0550-export.js |
| saysExact | 35847 | 1 | — | 0550-export.js |
| keptValueOk | 35848 | 1 | — | 0550-export.js |
| histDec | 35856 | 1 | — | 0550-export.js |
| histKindCell | 35864 | 1 | — | 0550-export.js |
| histValueCell | 35872 | 1 | — | 0550-export.js |
| histSolFits | 35875 | 9 | — | 0550-export.js |
| histValueFits | 35887 | 21 | — | 0550-export.js |
| histToolFromFile | 35912 | 15 | — | 0550-export.js |
| exprForm | 35931 | 1 | — | 0550-export.js |
| histKeyExpr | 35932 | 1 | — | 0550-export.js |
| histFromComma | 35934 | 7 | — | 0550-export.js |
| histFromFile | 35945 | 6 | — | 0550-export.js |
| histExprFromFile | 35954 | 4 | — | 0550-export.js |
| histMinute | 35960 | 1 | — | 0550-export.js |
| histFileSame | 35973 | 23 | — | 0550-export.js |
| histAnswerKey | 35999 | 6 | — | 0550-export.js |
| histSameLine | 36008 | 2 | — | 0550-export.js |
| renumberRead | 36014 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36029 | 6 | — | 0550-export.js |
| parseHistoryFile | 36036 | 94 | — | 0550-export.js |
| histCsvKey | 36155 | 1 | — | 0550-export.js |
| readHistoryFile | 36164 | 85 | histPinned | 0550-export.js |
| historyFileText | 36253 | 1 | — | 0550-export.js |
| exportHistory | 36256 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36287 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36292 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36300 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36310 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36316 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36325 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36343 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36373 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36396 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36403 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36439 | 7 | — | 0570-back-pause.js |
| resetKeys | 36450 | 5 | — | 0570-back-pause.js |
| resetSheet | 36455 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36480 | 12 | — | 0570-back-pause.js |
| undoReady | 36494 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36498 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36500 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36503 | 7 | — | 0570-back-pause.js |
| resetAll | 36510 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36540 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36549 | 23 | — | 0570-back-pause.js |
| defsOf | 36572 | 1 | — | 0570-back-pause.js |
| namesGone | 36574 | 10 | — | 0570-back-pause.js |
| putBackLater | 36587 | 7 | — | 0570-back-pause.js |
| lostSheet | 36596 | 10 | — | 0570-back-pause.js |
| resetUndo | 36606 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36667 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36676 | 4 | — | 0570-back-pause.js |
| plainObj | 36680 | 1 | — | 0570-back-pause.js |
| keptInner | 36682 | 1 | — | 0570-back-pause.js |
| nameOk | 36684 | 1 | — | 0570-back-pause.js |
| textOk | 36685 | 1 | — | 0570-back-pause.js |
| defVarOk | 36686 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36687 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36690 | 2 | — | 0570-back-pause.js |
| backupValue | 36693 | 57 | — | 0570-back-pause.js |
| backupCheck | 36753 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36802 | 4 | — | 0570-back-pause.js |
| utf8Size | 36827 | 10 | — | 0570-back-pause.js |
| megabytes | 36837 | 1 | — | 0570-back-pause.js |
| groupedInt | 36838 | 1 | — | 0570-back-pause.js |
| backupOver | 36840 | 35 | — | 0570-back-pause.js |
| backupData | 36876 | 24 | — | 0570-back-pause.js |
| backupExport | 36900 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36937 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36951 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36969 | 13 | — | 0570-back-pause.js |
| backupArrived | 36983 | 7 | — | 0570-back-pause.js |
| backupSheet | 36991 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37021 | 1 | — | 0570-back-pause.js |
| defineEach | 37023 | 13 | — | 0570-back-pause.js |
| backupApply | 37036 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37087 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37088 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37121 | 3 | — | 0580-boot.js |
| activeSkin | 37124 | 1 | — | 0580-boot.js |
| skinFace | 37126 | 6 | — | 0580-boot.js |
| openSettingAt | 37133 | 8 | — | 0580-boot.js |
| openThemes | 37142 | 5 | — | 0580-boot.js |
| closeSkinTip | 37152 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37153 | 21 | skinTip | 0580-boot.js |
| tellBars | 37177 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37187 | 7 | — | 0580-boot.js |
| addKeyHint | 37195 | 4 | — | 0580-boot.js |
| syncKeyHints | 37199 | 6 | — | 0580-boot.js |
| fitKeyHints | 37207 | 13 | — | 0580-boot.js |
| applyTheme | 37221 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37252 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37276 | 19 | — | 0580-boot.js |
| chooseLanguage | 37298 | 5 | — | 0580-boot.js |
| langAutoLabel | 37304 | 5 | — | 0580-boot.js |
| langAutoNote | 37309 | 1 | — | 0580-boot.js |
| setLanguage | 37310 | 25 | — | 0580-boot.js |
| boot | 37359 | 29 | — | 0580-boot.js |
| startupMark | 37393 | 8 | — | 0580-boot.js |
| startEngine | 37401 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
