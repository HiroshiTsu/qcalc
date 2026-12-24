# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,218、ページの関数の一番上の関数 1,666、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23199 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31103 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30134 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24590 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5209 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22943 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26028 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28002 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34670 | 208 | settings | 0520-settings.js |
| buildConverter | 31859 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13748 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16668 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25242 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22028 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9073 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32914 | 187 | tools | 0480-tools-1.js |
| build3d | 19339 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21021 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20106 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16891 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21820 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11453 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29734 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26381 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32665 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16411 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17454 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4682 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16163 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14443 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11621 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28236 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1659 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10812 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2314 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2550 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26553 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8195 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26681 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30007 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 52 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 7 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 12572 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 36846 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5173 | 4 | 2 | commit, commitWork |
| ansLater | 579 | 3 | 2 | ansAgain, ansBack |
| committing | 5173 | 3 | 2 | commit, commitWork |
| skinTip | 36911 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 366 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 828 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 909 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5173 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12006 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12572 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35551 | 1 | 2 | clearHistImport, importHistory |
| S | 877 | 81 | 1 | openSettings |
| NF | 948 | 44 | 1 | applyNumFmt |
| commaMode | 948 | 34 | 1 | applyNumFmt |
| engineReady | 3457 | 11 | 1 | startEngine |
| ansNos | 1677 | 10 | 1 | setAnsNos |
| PRO | 1223 | 6 | 1 | proChanged |
| keysFolded | 2358 | 6 | 1 | foldKeys |
| dualKeys | 2314 | 5 | 1 | applyDualKeys |
| histTouching | 1838 | 4 | 1 | histTouchEnd |
| rpnKeys | 2269 | 4 | 1 | buildKeypad |
| digitsSeen | 27440 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 35064 | 3 | 1 | startEngine |
| ansFromPage | 589 | 2 | 1 | setAnsFromPage |
| liveRes | 1823 | 2 | 1 | showPreview |
| progEl | 2486 | 2 | 1 | progBand |
| rpnEl | 2685 | 2 | 1 | rpnPaint |
| previewTimer | 3457 | 2 | 1 | exprChanged |
| busyTimer | 5173 | 2 | 1 | commitWork |
| flashTimer | 5496 | 2 | 1 | flashRecorded |
| heldTimer | 397 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 356 | 1 | — | 0020-helpers.js |
| trf | 359 | 1 | — | 0020-helpers.js |
| vibrate | 364 | 1 | — | 0020-helpers.js |
| toast | 369 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 398 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 403 | 7 | toastTimer | 0020-helpers.js |
| copyText | 412 | 4 | — | 0020-helpers.js |
| openUrl | 416 | 4 | — | 0020-helpers.js |
| manualLang | 430 | 1 | — | 0020-helpers.js |
| manualUrl | 431 | 1 | — | 0020-helpers.js |
| manualPdf | 432 | 1 | — | 0020-helpers.js |
| loadManual | 433 | 11 | — | 0020-helpers.js |
| openManualWeb | 445 | 4 | — | 0020-helpers.js |
| openManual | 450 | 13 | — | 0020-helpers.js |
| renderManual | 463 | 32 | — | 0020-helpers.js |
| manualGo | 495 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 595 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 806 | 1 | — | 0040-settings.js |
| clampText | 807 | 1 | — | 0040-settings.js |
| textFactor | 808 | 1 | — | 0040-settings.js |
| textScale | 809 | 1 | — | 0040-settings.js |
| histScale | 810 | 1 | — | 0040-settings.js |
| wrapMode | 818 | 1 | — | 0040-settings.js |
| wrapChars | 819 | 1 | — | 0040-settings.js |
| applyWrap | 820 | 5 | — | 0040-settings.js |
| applyTextSize | 829 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 845 | 5 | refitT | 0040-settings.js |
| setTextFactor | 852 | 8 | — | 0040-settings.js |
| saveSettings | 910 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 930 | 4 | — | 0050-number-format.js |
| localeFormat | 937 | 11 | — | 0050-number-format.js |
| groupLike | 955 | 14 | — | 0050-number-format.js |
| applyNumFmt | 970 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1002 | 14 | — | 0050-number-format.js |
| isDigit | 1016 | 1 | — | 0050-number-format.js |
| ungroupDots | 1022 | 5 | — | 0050-number-format.js |
| unApart | 1030 | 1 | — | 0050-number-format.js |
| toInternal | 1031 | 12 | — | 0050-number-format.js |
| basedPoint | 1044 | 1 | — | 0050-number-format.js |
| toDisplay | 1049 | 1 | — | 0050-number-format.js |
| answerDisplay | 1051 | 1 | — | 0050-number-format.js |
| withSigns | 1052 | 7 | — | 0050-number-format.js |
| displayed | 1059 | 8 | — | 0050-number-format.js |
| mathSource | 1084 | 13 | — | 0050-number-format.js |
| commaMath | 1098 | 17 | — | 0050-number-format.js |
| decSign | 1116 | 1 | — | 0050-number-format.js |
| digitSpaces | 1128 | 25 | — | 0050-number-format.js |
| groupedRun | 1156 | 11 | — | 0050-number-format.js |
| barsProblem | 1170 | 5 | — | 0050-number-format.js |
| formatProblem | 1176 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1224 | 8 | — | 0060-pro.js |
| proOffered | 1232 | 1 | — | 0060-pro.js |
| hasPro | 1233 | 1 | — | 0060-pro.js |
| proGate | 1304 | 6 | — | 0060-pro.js |
| maxPrecision | 1310 | 1 | — | 0060-pro.js |
| try3dLeft | 1320 | 4 | — | 0060-pro.js |
| can3d | 1324 | 1 | — | 0060-pro.js |
| may3d | 1326 | 1 | — | 0060-pro.js |
| open3dOk | 1328 | 6 | — | 0060-pro.js |
| startTry3d | 1334 | 6 | — | 0060-pro.js |
| endTry3d | 1341 | 7 | — | 0060-pro.js |
| showTry3d | 1348 | 1 | — | 0060-pro.js |
| trycadLeft | 1353 | 1 | — | 0060-pro.js |
| trycadMark | 1357 | 1 | — | 0060-pro.js |
| trycadWasOn | 1358 | 1 | — | 0060-pro.js |
| cadOk | 1359 | 12 | — | 0060-pro.js |
| endTrycad | 1371 | 6 | — | 0060-pro.js |
| left3d | 1379 | 6 | — | 0060-pro.js |
| reviewApi | 1409 | 4 | — | 0060-pro.js |
| reviewRec | 1413 | 1 | — | 0060-pro.js |
| installTime | 1421 | 6 | — | 0060-pro.js |
| reviewWhy | 1428 | 22 | — | 0060-pro.js |
| reviewMoment | 1451 | 6 | — | 0060-pro.js |
| askReview | 1457 | 6 | — | 0060-pro.js |
| reviewNote | 1463 | 1 | — | 0060-pro.js |
| noteUse | 1469 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1474 | 9 | — | 0060-pro.js |
| reviewDone | 1484 | 7 | — | 0060-pro.js |
| decimalsOnly | 1498 | 1 | — | 0060-pro.js |
| optsFor | 1499 | 4 | — | 0060-pro.js |
| addNotes | 1506 | 4 | — | 0060-pro.js |
| exactBeside | 1513 | 4 | — | 0060-pro.js |
| plainerForms | 1517 | 17 | — | 0060-pro.js |
| engineOpts | 1534 | 7 | — | 0060-pro.js |
| timeLimit | 1564 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1582 | 14 | — | 0070-history.js |
| histLineCheck | 1624 | 16 | — | 0070-history.js |
| validAnsNo | 1640 | 1 | — | 0070-history.js |
| histNoOf | 1658 | 1 | — | 0070-history.js |
| numberLines | 1661 | 6 | histNo | 0070-history.js |
| ansSkip | 1676 | 1 | — | 0070-history.js |
| setAnsNos | 1685 | 4 | ansNos | 0070-history.js |
| ansOf | 1691 | 13 | — | 0070-history.js |
| ansFollowHistory | 1706 | 9 | — | 0070-history.js |
| ansOfNow | 1716 | 7 | — | 0070-history.js |
| keepAsAns | 1725 | 15 | — | 0070-history.js |
| ansNowIndex | 1741 | 6 | — | 0070-history.js |
| ansNowAt | 1748 | 6 | — | 0070-history.js |
| toAsk | 1769 | 1 | — | 0070-history.js |
| askUses | 1770 | 16 | — | 0070-history.js |
| saveHistoryNow | 1787 | 1 | — | 0070-history.js |
| trimHistory | 1790 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1849 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1855 | 1 | — | 0080-elements-1.js |
| histUser | 1856 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1857 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1883 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1898 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1909 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1931 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1937 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1956 | 1 | — | 0080-elements-1.js |
| pinchApply | 1959 | 9 | — | 0080-elements-1.js |
| freezeLong | 1972 | 9 | — | 0080-elements-1.js |
| thawLong | 1981 | 1 | — | 0080-elements-1.js |
| bindPinch | 1982 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2092 | 1 | — | 0080-elements-1.js |
| makeKey | 2131 | 45 | — | 0080-elements-1.js |
| bindPress | 2179 | 26 | — | 0080-elements-1.js |
| openVarPop | 2208 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2220 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2226 | 1 | — | 0080-elements-1.js |
| symPage | 2230 | 23 | — | 0080-elements-1.js |
| symFields | 2254 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2270 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2316 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2339 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2340 | 12 | — | 0080-elements-1.js |
| foldKeys | 2359 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2375 | 35 | — | 0080-elements-1.js |
| setPage | 2410 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2423 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2436 | 9 | — | 0080-elements-1.js |
| progOn | 2456 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2457 | 4 | — | 0080-elements-1.js |
| progType | 2462 | 7 | — | 0080-elements-1.js |
| progInt | 2470 | 5 | — | 0080-elements-1.js |
| progParts | 2475 | 11 | — | 0080-elements-1.js |
| progBand | 2487 | 10 | progEl | 0080-elements-1.js |
| progSave | 2497 | 1 | — | 0080-elements-1.js |
| rpnClean | 2513 | 10 | — | 0080-elements-1.js |
| rpnItem | 2524 | 8 | — | 0080-elements-1.js |
| rpnLine | 2533 | 1 | — | 0080-elements-1.js |
| rpnFill | 2535 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2542 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2549 | 1 | — | 0080-elements-1.js |
| rpnSave | 2551 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2552 | 1 | — | 0080-elements-1.js |
| rpnKey | 2556 | 7 | — | 0080-elements-1.js |
| rpnArg | 2566 | 14 | — | 0080-elements-1.js |
| rpnWork | 2583 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2593 | 1 | — | 0080-elements-1.js |
| rpnTake | 2594 | 15 | — | 0080-elements-1.js |
| rpnOp | 2609 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2634 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2645 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2656 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2662 | 7 | — | 0080-elements-1.js |
| rpnShown | 2673 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2686 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2715 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2720 | 6 | — | 0080-elements-1.js |
| progRefresh | 2727 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2732 | 37 | — | 0080-elements-1.js |
| offerUndo | 2778 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2783 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2801 | 8 | — | 0080-elements-1.js |
| tgt | 2813 | 1 | — | 0080-elements-1.js |
| targetChanged | 2814 | 1 | — | 0080-elements-1.js |
| boxSelected | 2816 | 1 | — | 0080-elements-1.js |
| insert | 2817 | 32 | — | 0080-elements-1.js |
| naturalKey | 2854 | 17 | — | 0080-elements-1.js |
| naturalMove | 2873 | 11 | — | 0080-elements-1.js |
| mlOn | 2891 | 1 | — | 0080-elements-1.js |
| mlSetup | 2902 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2931 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2933 | 1 | — | 0080-elements-1.js |
| mlFromField | 2936 | 12 | — | 0080-elements-1.js |
| mlChanged | 2949 | 12 | — | 0080-elements-1.js |
| mlWords | 2962 | 5 | — | 0080-elements-1.js |
| mlTeX | 2972 | 15 | — | 0080-elements-1.js |
| mlInsert | 2988 | 11 | — | 0080-elements-1.js |
| mlAction | 3000 | 9 | — | 0080-elements-1.js |
| action | 3009 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3099 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3217 | 14 | — | 0080-elements-1.js |
| autosize | 3231 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3253 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3260 | 15 | — | 0080-elements-1.js |
| revealX | 3275 | 15 | — | 0080-elements-1.js |
| focusExpr | 3290 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3308 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3350 | 1 | — | 0086-key-modes.js |
| kmParen | 3352 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3358 | 5 | — | 0086-key-modes.js |
| kmBuild | 3363 | 11 | — | 0086-key-modes.js |
| kmTitle | 3374 | 1 | — | 0086-key-modes.js |
| kmChoose | 3375 | 5 | — | 0086-key-modes.js |
| kmSet | 3380 | 4 | — | 0086-key-modes.js |
| kmSync | 3385 | 22 | — | 0086-key-modes.js |
| kmLeave | 3408 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3412 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3430 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3441 | 6 | — | 0090-elements-2.js |
| normalizeField | 3447 | 7 | — | 0090-elements-2.js |
| noteField | 3464 | 9 | — | 0090-elements-2.js |
| stepField | 3473 | 13 | — | 0090-elements-2.js |
| syncTyping | 3488 | 1 | — | 0090-elements-2.js |
| exprChanged | 3489 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3510 | 1 | — | 0090-elements-2.js |
| asRead | 3511 | 1 | — | 0090-elements-2.js |
| treeProblem | 3513 | 17 | — | 0090-elements-2.js |
| isOpen | 3531 | 1 | — | 0090-elements-2.js |
| updateMathView | 3535 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3565 | 8 | — | 0090-elements-2.js |
| mathMarks | 3576 | 9 | — | 0090-elements-2.js |
| naturalSource | 3588 | 8 | — | 0090-elements-2.js |
| revealAt | 3596 | 10 | — | 0090-elements-2.js |
| revealIn | 3607 | 5 | — | 0090-elements-2.js |
| inputNotes | 3644 | 75 | — | 0090-elements-2.js |
| withNotes | 3721 | 10 | — | 0090-elements-2.js |
| previewFor | 3733 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3758 | 9 | — | 0090-elements-2.js |
| previewRefs | 3770 | 9 | — | 0090-elements-2.js |
| runPreview | 3779 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3816 | 16 | — | 0090-elements-2.js |
| shownText | 3833 | 6 | — | 0090-elements-2.js |
| displayResult | 3839 | 6 | — | 0090-elements-2.js |
| copyResultText | 3847 | 5 | — | 0090-elements-2.js |
| latexOf | 3855 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3889 | 20 | — | 0090-elements-2.js |
| ungroupText | 3911 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3917 | 4 | — | 0090-elements-2.js |
| resultText | 3921 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3932 | 40 | — | 0090-elements-2.js |
| supText | 3985 | 1 | — | 0090-elements-2.js |
| topApprox | 3987 | 13 | — | 0090-elements-2.js |
| resultLines | 4001 | 7 | — | 0090-elements-2.js |
| hasUnits | 4009 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4015 | 7 | — | 0090-elements-2.js |
| numberNodes | 4025 | 41 | — | 0090-elements-2.js |
| plainInto | 4067 | 14 | — | 0090-elements-2.js |
| groupText | 4087 | 14 | — | 0090-elements-2.js |
| mathWords | 4105 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4169 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4200 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4237 | 7 | — | 0090-elements-2.js |
| showResult | 4244 | 20 | — | 0090-elements-2.js |
| showReply | 4264 | 1 | — | 0090-elements-2.js |
| fitLines | 4267 | 33 | — | 0090-elements-2.js |
| isMathWord | 4303 | 1 | — | 0090-elements-2.js |
| mathResult | 4306 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4446 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4447 | 6 | — | 0090-elements-2.js |
| localMessage | 4453 | 13 | — | 0090-elements-2.js |
| sayable | 4474 | 1 | — | 0090-elements-2.js |
| POLE | 4475 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4476 | 1 | — | 0090-elements-2.js |
| typedCall | 4478 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4482 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4493 | 1 | — | 0100-giac-1.js |
| casKind | 4497 | 4 | — | 0100-giac-1.js |
| lateReply | 4501 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4503 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4514 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4515 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4525 | 7 | — | 0100-giac-1.js |
| casHint | 4533 | 13 | — | 0100-giac-1.js |
| casLoad | 4549 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4553 | 9 | — | 0100-giac-1.js |
| casFailText | 4564 | 1 | — | 0100-giac-1.js |
| casPlain | 4571 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4572 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4577 | 6 | — | 0100-giac-1.js |
| casChecks | 4586 | 1 | — | 0100-giac-1.js |
| casSame | 4587 | 1 | — | 0100-giac-1.js |
| casClose | 4587 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4588 | 1 | — | 0100-giac-1.js |
| casCheck | 4588 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4595 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4625 | 21 | — | 0100-giac-1.js |
| casAngled | 4651 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4657 | 12 | — | 0100-giac-1.js |
| casSigned | 4672 | 9 | — | 0100-giac-1.js |
| casTry | 4682 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4828 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4851 | 64 | — | 0100-giac-1.js |
| whyNone | 4916 | 6 | — | 0100-giac-1.js |
| topArgs | 4923 | 10 | — | 0100-giac-1.js |
| orderNote | 4935 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4938 | 1 | — | 0100-giac-1.js |
| engineForm | 4939 | 1 | — | 0100-giac-1.js |
| exactAgain | 4950 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4961 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4999 | 15 | — | 0100-giac-1.js |
| quantityName | 5014 | 1 | — | 0100-giac-1.js |
| dimText | 5016 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5028 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5033 | 25 | — | 0100-giac-1.js |
| showPreview | 5066 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5078 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5079 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5080 | 36 | — | 0100-giac-1.js |
| inchHint | 5119 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5130 | 1 | — | 0100-giac-1.js |
| symbolNote | 5133 | 21 | — | 0100-giac-1.js |
| inchNote | 5154 | 11 | — | 0100-giac-1.js |
| cutMessage | 5166 | 6 | — | 0100-giac-1.js |
| commit | 5190 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5206 | 3 | — | 0100-giac-1.js |
| commitWork | 5209 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5490 | 1 | — | 0100-giac-1.js |
| keptStale | 5491 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5493 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5497 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5506 | 12 | — | 0100-giac-1.js |
| keepLine | 5518 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5559 | 20 | — | 0100-giac-1.js |
| releaseKept | 5581 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5613 | 1 | — | 0100-giac-1.js |
| keptCut | 5620 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5671 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5696 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5706 | 16 | — | 0100-giac-1.js |
| definitionMade | 5722 | 24 | — | 0100-giac-1.js |
| setInput | 5746 | 12 | — | 0100-giac-1.js |
| hasAns | 5764 | 1 | — | 0110-giac-2.js |
| ansResolved | 5765 | 14 | — | 0110-giac-2.js |
| ansAgain | 5784 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5808 | 7 | — | 0110-giac-2.js |
| announce | 5840 | 7 | — | 0110-giac-2.js |
| formBoxes | 5873 | 1 | — | 0110-giac-2.js |
| cfRow | 5875 | 1 | — | 0110-giac-2.js |
| cfCol | 5876 | 1 | — | 0110-giac-2.js |
| cfOp | 5877 | 1 | — | 0110-giac-2.js |
| cfBig | 5878 | 1 | — | 0110-giac-2.js |
| cfT | 5879 | 1 | — | 0110-giac-2.js |
| cfLbl | 5880 | 1 | — | 0110-giac-2.js |
| textWidth | 5980 | 1 | — | 0110-giac-2.js |
| cfTeX | 5982 | 1 | — | 0110-giac-2.js |
| renderTeX | 5983 | 4 | — | 0110-giac-2.js |
| scanBox | 5991 | 11 | — | 0110-giac-2.js |
| boxText | 6003 | 5 | — | 0110-giac-2.js |
| asUnknown | 6011 | 5 | — | 0110-giac-2.js |
| formUnknown | 6019 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6021 | 9 | — | 0110-giac-2.js |
| formVar | 6031 | 5 | — | 0110-giac-2.js |
| formValue | 6036 | 10 | — | 0110-giac-2.js |
| eqNames | 6047 | 4 | — | 0110-giac-2.js |
| countEq | 6051 | 1 | — | 0110-giac-2.js |
| formProblems | 6053 | 36 | — | 0110-giac-2.js |
| formMissing | 6090 | 9 | — | 0110-giac-2.js |
| openForm | 6100 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6223 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6285 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6309 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6359 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6363 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6398 | 7 | — | 0110-giac-2.js |
| showCellPos | 6405 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6410 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6439 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6449 | 1 | — | 0110-giac-2.js |
| buildEquations | 6450 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6484 | 2 | — | 0110-giac-2.js |
| removeEquation | 6486 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6497 | 6 | — | 0110-giac-2.js |
| eqSide | 6504 | 5 | — | 0110-giac-2.js |
| solveExpr | 6509 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6523 | 4 | — | 0110-giac-2.js |
| closeForm | 6527 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6539 | 4 | — | 0110-giac-2.js |
| focusBox | 6546 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6555 | 11 | — | 0110-giac-2.js |
| formEnter | 6569 | 17 | — | 0110-giac-2.js |
| formChanged | 6586 | 68 | — | 0110-giac-2.js |
| revealResult | 6658 | 14 | — | 0110-giac-2.js |
| formInsert | 6673 | 17 | — | 0110-giac-2.js |
| formCalculate | 6690 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6723 | 8 | — | 0110-giac-2.js |
| formRestore | 6731 | 8 | — | 0110-giac-2.js |
| formRemember | 6740 | 19 | — | 0110-giac-2.js |
| keepDraft | 6762 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6767 | 5 | — | 0110-giac-2.js |
| formStep | 6773 | 14 | — | 0110-giac-2.js |
| formClear | 6787 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6798 | 23 | — | 0110-giac-2.js |
| matrixCells | 6822 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6832 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6845 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6862 | 11 | — | 0110-giac-2.js |
| pasteValue | 6875 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6883 | 10 | — | 0110-giac-2.js |
| pastedValues | 6894 | 12 | — | 0110-giac-2.js |
| pasteText | 6908 | 6 | — | 0110-giac-2.js |
| clipApi | 6917 | 1 | — | 0110-giac-2.js |
| clipShow | 6920 | 4 | — | 0110-giac-2.js |
| clipLook | 6924 | 8 | — | 0110-giac-2.js |
| clipPaste | 6932 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6945 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7012 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7021 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7050 | 27 | — | 0110-giac-2.js |
| parseBlock | 7077 | 17 | — | 0110-giac-2.js |
| formPaste | 7094 | 42 | — | 0110-giac-2.js |
| splitTop | 7138 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7149 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7192 | 9 | — | 0110-giac-2.js |
| hasX | 7207 | 1 | — | 0110-giac-2.js |
| r6 | 7208 | 1 | — | 0110-giac-2.js |
| eqVars | 7209 | 4 | — | 0110-giac-2.js |
| formGraphable | 7213 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7233 | 12 | — | 0110-giac-2.js |
| around | 7245 | 1 | — | 0110-giac-2.js |
| pairText | 7246 | 1 | — | 0110-giac-2.js |
| formGraph | 7247 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7331 | 11 | — | 0120-giac-3.js |
| plotSystem | 7343 | 15 | — | 0120-giac-3.js |
| matrixRows | 7369 | 15 | — | 0120-giac-3.js |
| graphRoute | 7384 | 39 | — | 0120-giac-3.js |
| graphOf | 7423 | 23 | — | 0120-giac-3.js |
| graphLabel | 7447 | 2 | — | 0120-giac-3.js |
| plottable | 7454 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7463 | 1 | — | 0120-giac-3.js |
| beforeClose | 7465 | 4 | — | 0120-giac-3.js |
| selectBox | 7471 | 17 | — | 0120-giac-3.js |
| firstPart | 7490 | 1 | — | 0120-giac-3.js |
| referenceParts | 7504 | 1 | — | 0120-giac-3.js |
| referenceText | 7505 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7506 | 1 | — | 0120-giac-3.js |
| lineRefs | 7508 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7509 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7536 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7557 | 22 | — | 0120-giac-3.js |
| putAns | 7583 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7594 | 1 | — | 0120-giac-3.js |
| isOwnName | 7605 | 1 | — | 0120-giac-3.js |
| ansApart | 7606 | 1 | — | 0120-giac-3.js |
| ansFixed | 7607 | 12 | — | 0120-giac-3.js |
| ansNot | 7619 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7633 | 1 | — | 0120-giac-3.js |
| hasConstant | 7664 | 4 | — | 0120-giac-3.js |
| rowValue | 7669 | 9 | — | 0120-giac-3.js |
| insertText | 7681 | 1 | — | 0120-giac-3.js |
| wrapValue | 7682 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7685 | 7 | — | 0120-giac-3.js |
| roundHowText | 7693 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7699 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7705 | 1 | — | 0120-giac-3.js |
| sureZeros | 7710 | 5 | — | 0120-giac-3.js |
| farFrom | 7716 | 8 | — | 0120-giac-3.js |
| halfUlp | 7725 | 1 | — | 0120-giac-3.js |
| keptValue | 7733 | 8 | — | 0120-giac-3.js |
| applyUnc | 7743 | 1 | — | 0120-giac-3.js |
| settlePM | 7748 | 1 | — | 0120-giac-3.js |
| settleUnc | 7753 | 23 | — | 0120-giac-3.js |
| pmRight | 7793 | 1 | — | 0120-giac-3.js |
| lossKind | 7794 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7809 | 1 | — | 0120-giac-3.js |
| lossFound | 7813 | 18 | — | 0120-giac-3.js |
| settleLoss | 7833 | 35 | — | 0120-giac-3.js |
| lossPreview | 7870 | 6 | — | 0120-giac-3.js |
| decParts | 7878 | 1 | — | 0120-giac-3.js |
| sigDigits | 7880 | 1 | — | 0120-giac-3.js |
| roundSig | 7882 | 1 | — | 0120-giac-3.js |
| decAgree | 7884 | 1 | — | 0120-giac-3.js |
| curPrecision | 7886 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7890 | 1 | — | 0120-giac-3.js |
| ansBack | 7906 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7924 | 1 | — | 0120-giac-3.js |
| bigGet | 7930 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7933 | 1 | — | 0120-giac-3.js |
| bigTried | 7934 | 1 | — | 0120-giac-3.js |
| hpGet | 7935 | 1 | — | 0120-giac-3.js |
| selUnc | 7939 | 5 | — | 0120-giac-3.js |
| lineUsable | 7945 | 1 | — | 0120-giac-3.js |
| refApprox | 7947 | 7 | — | 0120-giac-3.js |
| refineRefs | 7958 | 36 | — | 0120-giac-3.js |
| askExact | 8000 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8008 | 10 | — | 0120-giac-3.js |
| knowSure | 8020 | 26 | — | 0120-giac-3.js |
| sureRefs | 8047 | 6 | — | 0120-giac-3.js |
| lineAgain | 8058 | 1 | — | 0120-giac-3.js |
| ungrouped | 8059 | 1 | — | 0120-giac-3.js |
| bigExact | 8060 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8101 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8113 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8119 | 4 | — | 0120-giac-3.js |
| insertResult | 8124 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8162 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8171 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8173 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8179 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8180 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8188 | 1 | — | 0120-giac-3.js |
| renderHistory | 8196 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8235 | 4 | — | 0120-giac-3.js |
| drawOlder | 8239 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8254 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8258 | 12 | — | 0120-giac-3.js |
| historyItem | 8271 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8334 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8360 | 16 | — | 0120-giac-3.js |
| oneItems | 8382 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8383 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8384 | 11 | — | 0120-giac-3.js |
| oneLines | 8395 | 14 | — | 0120-giac-3.js |
| edgeFade | 8411 | 6 | — | 0120-giac-3.js |
| fadeSel | 8421 | 1 | — | 0120-giac-3.js |
| fadesIn | 8422 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8435 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8444 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8474 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8526 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8527 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8535 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8570 | 1 | — | 0120-giac-3.js |
| historyMenu | 8571 | 93 | — | 0120-giac-3.js |
| functionOfX | 8667 | 8 | — | 0120-giac-3.js |
| outerParens | 8676 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8695 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8754 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8764 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8774 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8787 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8791 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8803 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8805 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8818 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8821 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8841 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8847 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8848 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8855 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8885 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8886 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8890 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8908 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9026 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9073 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9264 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9326 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9361 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9382 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10496 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10510 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10513 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10519 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10520 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10537 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10541 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10542 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10554 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10564 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10626 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10666 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10796 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10838 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10845 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10846 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10858 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10859 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10860 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10861 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10867 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10893 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10901 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10967 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11009 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11018 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11027 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11036 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11046 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11060 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11076 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11081 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11093 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11094 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11096 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11099 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11105 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11118 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11119 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11121 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11128 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11146 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11157 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11162 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11176 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11192 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11199 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11207 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11208 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11257 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11259 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11303 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11321 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11329 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11350 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11351 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11364 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11380 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11414 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11428 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11435 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11436 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11448 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11453 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11613 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11623 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11641 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11650 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11671 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11677 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11698 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11704 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11714 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11729 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11761 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11766 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11805 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11835 | 4 | — | 0150-a-line-of-the.js |
| layers | 11839 | 17 | — | 0150-a-line-of-the.js |
| panel | 11858 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11903 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 11978 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11986 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12007 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12012 | 14 | — | 0160-examples.js |
| runStarter | 12026 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12036 | 1 | — | 0160-examples.js |
| useExample | 12178 | 5 | — | 0160-examples.js |
| openExamples | 12183 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12217 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12257 | 7 | — | 0170-catalogs.js |
| catName | 12301 | 1 | — | 0170-catalogs.js |
| openCatalog | 12420 | 73 | — | 0170-catalogs.js |
| localName | 12498 | 6 | — | 0170-catalogs.js |
| catalogRow | 12504 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12545 | 11 | — | 0170-catalogs.js |
| useItem | 12556 | 5 | — | 0170-catalogs.js |
| unitText | 12598 | 5 | — | 0170-catalogs.js |
| loadSugData | 12603 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12610 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12638 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12654 | 15 | — | 0170-catalogs.js |
| unitsIn | 12671 | 14 | — | 0170-catalogs.js |
| unitNote | 12685 | 1 | — | 0170-catalogs.js |
| conversionChips | 12720 | 13 | — | 0170-catalogs.js |
| nameChips | 12735 | 40 | — | 0170-catalogs.js |
| unitCategory | 12776 | 4 | — | 0170-catalogs.js |
| showSuggest | 12780 | 11 | — | 0170-catalogs.js |
| applySuggest | 12792 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12813 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12855 | 62 | — | 0170-catalogs.js |
| argContext | 12923 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12941 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12977 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13005 | 1 | — | 0180-plot.js |
| topParts | 13007 | 12 | — | 0180-plot.js |
| topEquals | 13020 | 9 | — | 0180-plot.js |
| polarText | 13030 | 1 | — | 0180-plot.js |
| lineItems | 13032 | 28 | — | 0180-plot.js |
| equal2dKey | 13064 | 1 | — | 0180-plot.js |
| equal2dFor | 13065 | 9 | — | 0180-plot.js |
| plotItems | 13074 | 7 | — | 0180-plot.js |
| itemDefines | 13084 | 1 | — | 0180-plot.js |
| boxKind | 13099 | 1 | — | 0180-plot.js |
| tRange | 13101 | 1 | — | 0180-plot.js |
| sampleCurve | 13103 | 27 | — | 0180-plot.js |
| marchCells | 13132 | 48 | — | 0180-plot.js |
| gridAxis | 13180 | 1 | — | 0180-plot.js |
| computeImplicit | 13182 | 50 | — | 0180-plot.js |
| implicitWindow | 13233 | 8 | — | 0180-plot.js |
| shownExpr | 13244 | 1 | — | 0180-plot.js |
| setItems | 13245 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13285 | 1 | — | 0190-sliders.js |
| sliderLetters | 13287 | 10 | — | 0190-sliders.js |
| withSliders | 13298 | 4 | — | 0190-sliders.js |
| sliderOf | 13305 | 9 | — | 0190-sliders.js |
| sliderSet | 13314 | 5 | — | 0190-sliders.js |
| sliderValues | 13319 | 5 | — | 0190-sliders.js |
| sliderShown | 13324 | 1 | — | 0190-sliders.js |
| sliderBox | 13327 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13455 | 22 | — | 0190-sliders.js |
| sliderGif | 13479 | 39 | — | 0190-sliders.js |
| frameWithBand | 13519 | 12 | — | 0190-sliders.js |
| closedCurve | 13533 | 6 | — | 0190-sliders.js |
| selfCrossings | 13545 | 35 | — | 0190-sliders.js |
| crossesItself | 13580 | 38 | — | 0190-sliders.js |
| overlapShare | 13621 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13657 | 1 | — | 0190-sliders.js |
| curveValue | 13658 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13674 | 23 | — | 0190-sliders.js |
| computeCurves | 13697 | 12 | — | 0190-sliders.js |
| curvesBox | 13710 | 8 | — | 0190-sliders.js |
| drawCurves | 13718 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13738 | 10 | — | 0190-sliders.js |
| openPlot | 13748 | 204 | — | 0190-sliders.js |
| openPlotWith | 13960 | 30 | — | 0190-sliders.js |
| askEngine | 13995 | 4 | — | 0190-sliders.js |
| askNumber | 14004 | 4 | — | 0190-sliders.js |
| askText | 14010 | 1 | — | 0190-sliders.js |
| withoutC | 14014 | 8 | — | 0190-sliders.js |
| applyPending | 14023 | 45 | — | 0190-sliders.js |
| compute | 14068 | 98 | — | 0190-sliders.js |
| autoView | 14166 | 50 | — | 0190-sliders.js |
| ctlRoom | 14217 | 4 | — | 0190-sliders.js |
| withoutRoom | 14222 | 5 | — | 0190-sliders.js |
| gifRoom | 14228 | 5 | — | 0190-sliders.js |
| niceStep | 14233 | 6 | — | 0190-sliders.js |
| fmt | 14240 | 7 | — | 0190-sliders.js |
| gridValues | 14249 | 8 | — | 0190-sliders.js |
| viewOk | 14258 | 4 | — | 0190-sliders.js |
| draw | 14262 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14373 | 27 | — | 0190-sliders.js |
| shortValue | 14402 | 10 | — | 0190-sliders.js |
| zoom | 14412 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14443 | 134 | — | 0190-sliders.js |
| showPoint | 14577 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14603 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14651 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14652 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14657 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14673 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14677 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14678 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14693 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14722 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14732 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14753 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14805 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14809 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14810 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14812 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14816 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14827 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14838 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14848 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14874 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14890 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14911 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14925 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14944 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14962 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14964 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14977 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15004 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15006 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15011 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15024 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15032 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15034 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15054 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15077 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15083 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15090 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15109 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15140 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15152 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15165 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15167 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15172 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15178 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15179 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15181 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15182 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15189 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15200 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15228 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15296 | 62 | — | 0230-area.js |
| syncAreaBox | 15359 | 8 | — | 0230-area.js |
| setAreaOpen | 15369 | 11 | — | 0230-area.js |
| revToggled | 15382 | 11 | — | 0230-area.js |
| revFailed | 15401 | 6 | — | 0230-area.js |
| revLit | 15407 | 1 | — | 0230-area.js |
| revTo3d | 15408 | 25 | — | 0230-area.js |
| revHint | 15435 | 13 | — | 0230-area.js |
| revReady | 15450 | 7 | — | 0230-area.js |
| buildShapes | 15461 | 27 | — | 0230-area.js |
| buildShapes2d | 15488 | 1 | — | 0230-area.js |
| drawShape2d | 15491 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15503 | 23 | — | 0230-area.js |
| areaG | 15526 | 1 | — | 0230-area.js |
| areaTyped | 15530 | 1 | — | 0230-area.js |
| areaPairChanged | 15531 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15603 | 16 | — | 0230-area.js |
| findCrossings | 15623 | 35 | — | 0230-area.js |
| crossingsOver | 15661 | 12 | — | 0230-area.js |
| niceNumber | 15675 | 14 | — | 0230-area.js |
| short | 15689 | 1 | — | 0230-area.js |
| splitRoots | 15691 | 8 | — | 0230-area.js |
| computeArea | 15702 | 11 | — | 0230-area.js |
| areaNotDrawn | 15714 | 10 | — | 0230-area.js |
| areaKey | 15725 | 4 | — | 0230-area.js |
| showAreaMode | 15729 | 7 | — | 0230-area.js |
| setAreaMode | 15736 | 11 | — | 0230-area.js |
| revealArea | 15748 | 9 | — | 0230-area.js |
| computeAreaOnly | 15758 | 75 | — | 0230-area.js |
| seriesY | 15835 | 11 | — | 0230-area.js |
| drawArea | 15846 | 88 | — | 0230-area.js |
| fmtK | 15935 | 5 | — | 0230-area.js |
| revState | 15941 | 4 | — | 0230-area.js |
| revUndoable | 15945 | 12 | — | 0230-area.js |
| revRestore | 15957 | 7 | — | 0230-area.js |
| revOpen | 15965 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15984 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15985 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15987 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15992 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16004 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16007 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16022 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16056 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16063 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16071 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16092 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16102 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16106 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16161 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16163 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16301 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16328 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16411 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16557 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16589 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16602 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16618 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16619 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16621 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16633 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16646 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16653 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16657 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16668 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16874 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16891 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17056 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17074 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17077 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17101 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17121 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17128 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17153 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17166 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17232 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17345 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17380 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17393 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17423 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17445 | 1 | — | 0260-volume.js |
| shapeTo3d | 17447 | 7 | — | 0260-volume.js |
| buildVolume3d | 17454 | 143 | — | 0260-volume.js |
| volumeAuto | 17599 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17611 | 6 | — | 0260-volume.js |
| drawSphere | 17619 | 26 | — | 0260-volume.js |
| clearVolume | 17646 | 8 | — | 0260-volume.js |
| setVolumeShade | 17656 | 15 | — | 0260-volume.js |
| solidNow | 17679 | 7 | — | 0260-volume.js |
| showSolidValues | 17686 | 17 | — | 0260-volume.js |
| solidRefresh | 17704 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17709 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17716 | 30 | — | 0260-volume.js |
| volumeSetup | 17747 | 10 | — | 0260-volume.js |
| realRegion | 17767 | 10 | — | 0260-volume.js |
| findRealRegion | 17777 | 58 | — | 0260-volume.js |
| signChanges | 17836 | 9 | — | 0260-volume.js |
| polar | 17845 | 1 | — | 0260-volume.js |
| regionExpr | 17848 | 6 | — | 0260-volume.js |
| regionNumeric | 17856 | 10 | — | 0260-volume.js |
| regionDigits | 17867 | 1 | — | 0260-volume.js |
| regionExact | 17873 | 1 | — | 0260-volume.js |
| regionIntegral | 17876 | 9 | — | 0260-volume.js |
| aboutValue | 17886 | 1 | — | 0260-volume.js |
| computeVolume | 17889 | 32 | — | 0260-volume.js |
| encOffer | 17924 | 9 | — | 0260-volume.js |
| computeSurface | 17935 | 64 | — | 0260-volume.js |
| encD | 18022 | 1 | — | 0260-volume.js |
| encGrid | 18024 | 5 | — | 0260-volume.js |
| encParts | 18030 | 22 | — | 0260-volume.js |
| encEdge | 18054 | 14 | — | 0260-volume.js |
| nearSimples | 18069 | 12 | — | 0260-volume.js |
| nearSimple | 18081 | 1 | — | 0260-volume.js |
| shiftSq | 18083 | 1 | — | 0260-volume.js |
| encValues | 18085 | 1 | — | 0260-volume.js |
| encRound | 18087 | 39 | — | 0260-volume.js |
| encRect | 18128 | 33 | — | 0260-volume.js |
| encSum | 18163 | 28 | — | 0260-volume.js |
| encNumeric | 18193 | 6 | — | 0260-volume.js |
| encText | 18200 | 12 | — | 0260-volume.js |
| encExpr | 18214 | 13 | — | 0260-volume.js |
| encIntegral | 18229 | 20 | — | 0260-volume.js |
| encRegion | 18252 | 34 | — | 0260-volume.js |
| computeEnclosed | 18287 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18377 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18378 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18391 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18403 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18424 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18426 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18526 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18599 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18616 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18616 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18618 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18625 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18640 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18648 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18654 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18688 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18698 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18710 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18794 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18800 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18809 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18888 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18890 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18899 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18924 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18955 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19021 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19041 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19054 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19065 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19066 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19072 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19130 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19131 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19131 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19132 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19133 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19134 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19135 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19172 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19186 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19187 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19193 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19217 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19226 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19261 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19268 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19271 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19278 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19296 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19300 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19326 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19333 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19338 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19339 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19524 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19537 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19587 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19595 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19611 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19645 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19663 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19664 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19671 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19677 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19689 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19694 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19709 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19728 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19749 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19799 | 10 | — | 0290-3d-plot-1.js |
| labText | 19810 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19813 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19814 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19825 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19840 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19845 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19864 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19879 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19908 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19910 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19912 | 1 | — | 0290-3d-plot-1.js |
| digits | 19914 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19924 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19928 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19935 | 29 | — | 0290-3d-plot-1.js |
| digText | 19965 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19974 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19976 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19978 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19982 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19994 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20074 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20083 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20099 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20106 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20279 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20306 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20335 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20356 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20368 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20381 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20394 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20452 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20455 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20484 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20562 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20593 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20634 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20679 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20686 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20692 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20701 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20706 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20712 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20713 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20714 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20718 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20719 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20720 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20728 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20780 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20804 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20861 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20891 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20924 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20948 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20955 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21014 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21021 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21232 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21251 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21294 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21297 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21298 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21300 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21304 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21310 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21425 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21474 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21494 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21629 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21642 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21699 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21820 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21985 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22028 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22229 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22250 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22252 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22263 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22282 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22313 | 1 | — | 0310-3d-plot-3.js |
| pp | 22315 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22318 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22325 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22335 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22342 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22380 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22420 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22428 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22435 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22465 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22467 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22474 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22491 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22505 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22580 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22695 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22765 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22794 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22847 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22872 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22931 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22943 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23195 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23199 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23986 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23999 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24020 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24051 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24271 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24272 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24274 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24283 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24284 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24286 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24289 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24290 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24296 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24307 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24308 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24321 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24354 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24368 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24388 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24411 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24435 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24456 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24471 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24491 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24517 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24527 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24551 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24564 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24590 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25127 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25133 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25135 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25154 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25212 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25216 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25222 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25230 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25242 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25448 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25451 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25454 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25455 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25456 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25482 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25489 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25501 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25510 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25530 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25553 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25559 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25563 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25582 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25620 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25664 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25698 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25700 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25701 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25707 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25709 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25721 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25734 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25746 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25757 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25776 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25789 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25811 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25818 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25830 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25835 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25880 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25908 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25923 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25960 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26028 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26248 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26273 | 14 | — | 0380-user-definitions.js |
| noteNames | 26288 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26307 | 8 | — | 0380-user-definitions.js |
| noArgument | 26316 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26317 | 27 | — | 0380-user-definitions.js |
| renameDef | 26348 | 9 | — | 0380-user-definitions.js |
| defsNow | 26358 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26364 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26380 | 1 | — | 0380-user-definitions.js |
| openDefs | 26381 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26527 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26535 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26554 | 9 | — | 0390-exchange-rates.js |
| openRates | 26563 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26597 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26607 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26608 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26617 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26628 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26638 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26682 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26703 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26715 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26728 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26741 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26742 | 28 | — | 0400-history-search-selection.js |
| selKey | 26775 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26776 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26800 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26825 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26833 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26862 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26870 | 12 | — | 0400-history-search-selection.js |
| selMore | 26882 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26955 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26960 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26972 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26973 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26989 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26998 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27023 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27048 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27062 | 7 | — | 0410-memory-keys.js |
| showMemory | 27069 | 10 | — | 0410-memory-keys.js |
| memOp | 27085 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27103 | 3 | — | 0410-memory-keys.js |
| memAdd | 27108 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27174 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27179 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27196 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27206 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27212 | 5 | — | 0420-what-is-new.js |
| closeNews | 27219 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27220 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27271 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27294 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27295 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27298 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27309 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27311 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27340 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27350 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27355 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27364 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27414 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27416 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27432 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27441 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27450 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27468 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27490 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27508 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27517 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27534 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27537 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27543 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27552 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27562 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27573 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27597 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27618 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27619 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27633 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27639 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27645 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27660 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27764 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27771 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27799 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27805 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27814 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27821 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27828 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27830 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27836 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27841 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27846 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27847 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27848 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27857 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27862 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27873 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27880 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27904 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27907 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27924 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27955 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27962 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27965 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27968 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27972 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27983 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28002 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28221 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28239 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28241 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28249 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28252 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28261 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28268 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28275 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28303 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28304 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28308 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28320 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28334 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28396 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28429 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28517 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28530 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28563 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28627 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28629 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28667 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28674 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28676 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28677 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28679 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28679 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28692 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28693 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28694 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28696 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28698 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28711 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28715 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28716 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28720 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28779 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28789 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28799 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28897 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28971 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29020 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29094 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29134 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29140 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29198 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29205 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29207 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29227 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29228 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29229 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29231 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29234 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29235 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29281 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29296 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29300 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29306 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29312 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29358 | 1 | — | 0450-conversion.js |
| fuelFrom | 29359 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29362 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29381 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29383 | 5 | — | 0460-statistics-1.js |
| statNum | 29389 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29404 | 5 | — | 0460-statistics-1.js |
| statVal | 29413 | 4 | — | 0460-statistics-1.js |
| statPlain | 29425 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29436 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29448 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29460 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29473 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29480 | 4 | — | 0460-statistics-1.js |
| statMedian | 29490 | 1 | — | 0460-statistics-1.js |
| statSum | 29494 | 5 | — | 0460-statistics-1.js |
| statOne | 29500 | 17 | — | 0460-statistics-1.js |
| allSame | 29520 | 1 | — | 0460-statistics-1.js |
| statLine | 29523 | 17 | — | 0460-statistics-1.js |
| statR2 | 29542 | 10 | — | 0460-statistics-1.js |
| statModels | 29553 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29670 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29683 | 21 | — | 0460-statistics-1.js |
| slipKey | 29732 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29734 | 155 | — | 0460-statistics-1.js |
| importDecode | 29904 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29921 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29942 | 7 | — | 0460-statistics-1.js |
| importParse | 29950 | 33 | — | 0460-statistics-1.js |
| importFailText | 29983 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29994 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30009 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30084 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30108 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30114 | 2 | — | 0460-statistics-1.js |
| noteWord | 30118 | 1 | — | 0460-statistics-1.js |
| noteUses | 30120 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30134 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30808 | 9 | — | 0460-statistics-1.js |
| DISTS | 30818 | 7 | — | 0460-statistics-1.js |
| distCheck | 30827 | 7 | — | 0460-statistics-1.js |
| distPdf | 30835 | 14 | — | 0460-statistics-1.js |
| distMoments | 30870 | 7 | — | 0470-statistics-2.js |
| distRange | 30877 | 8 | — | 0470-statistics-2.js |
| distExpr | 30891 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30908 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30951 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30979 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30995 | 8 | — | 0470-statistics-2.js |
| tickNum | 31003 | 1 | — | 0470-statistics-2.js |
| binStep | 31007 | 10 | — | 0470-statistics-2.js |
| statPoly | 31018 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31039 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31041 | 1 | — | 0470-statistics-2.js |
| statsNow | 31047 | 1 | — | 0470-statistics-2.js |
| statsWith | 31054 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31066 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31089 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31103 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31845 | 5 | — | 0470-statistics-2.js |
| convertPane | 31852 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31859 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32272 | 1 | — | 0480-tools-1.js |
| toolMatches | 32273 | 6 | — | 0480-tools-1.js |
| toolTexts | 32284 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32297 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32306 | 4 | — | 0480-tools-1.js |
| toolMoment | 32315 | 1 | — | 0480-tools-1.js |
| toolCopy | 32316 | 1 | — | 0480-tools-1.js |
| toolKeep | 32317 | 1 | — | 0480-tools-1.js |
| toolMemo | 32319 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32320 | 1 | — | 0480-tools-1.js |
| itApi | 32321 | 8 | — | 0480-tools-1.js |
| loadCAD | 32330 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32336 | 4 | — | 0480-tools-1.js |
| cadApi | 32340 | 12 | — | 0480-tools-1.js |
| openCAD | 32352 | 4 | — | 0480-tools-1.js |
| pickCad | 32358 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32383 | 8 | — | 0480-tools-1.js |
| cadArrived | 32391 | 26 | — | 0480-tools-1.js |
| loadAR | 32418 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32421 | 4 | — | 0480-tools-1.js |
| arApi | 32427 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32434 | 3 | — | 0480-tools-1.js |
| loadTech | 32440 | 4 | — | 0480-tools-1.js |
| jsonOf | 32444 | 1 | — | 0480-tools-1.js |
| techApi | 32445 | 23 | — | 0480-tools-1.js |
| openTech | 32468 | 3 | — | 0480-tools-1.js |
| addToolLine | 32473 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32488 | 1 | — | 0480-tools-1.js |
| itKindOf | 32493 | 15 | — | 0480-tools-1.js |
| itWork | 32508 | 4 | — | 0480-tools-1.js |
| itPreview | 32513 | 8 | — | 0480-tools-1.js |
| itCommit | 32522 | 11 | — | 0480-tools-1.js |
| updateItBand | 32536 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32552 | 3 | — | 0480-tools-1.js |
| useTool | 32555 | 11 | — | 0480-tools-1.js |
| toolRow | 32566 | 5 | — | 0480-tools-1.js |
| openTools | 32571 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32637 | 2 | — | 0480-tools-1.js |
| PV | 32640 | 23 | — | 0480-tools-1.js |
| PHYS | 32665 | 144 | — | 0480-tools-1.js |
| sigDigits | 32810 | 8 | — | 0480-tools-1.js |
| sigRound | 32820 | 13 | — | 0480-tools-1.js |
| unitShow | 32834 | 1 | — | 0480-tools-1.js |
| supNum | 32835 | 1 | — | 0480-tools-1.js |
| unitDim | 32838 | 8 | — | 0480-tools-1.js |
| closedExpr | 32849 | 1 | — | 0480-tools-1.js |
| physValue | 32850 | 15 | — | 0480-tools-1.js |
| physParse | 32866 | 6 | — | 0480-tools-1.js |
| physSolve | 32873 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32914 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33109 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33110 | 1 | — | 0480-tools-1.js |
| prRng | 33113 | 5 | — | 0480-tools-1.js |
| prGcd | 33118 | 1 | — | 0480-tools-1.js |
| prQ | 33119 | 1 | — | 0480-tools-1.js |
| prQtext | 33120 | 1 | — | 0480-tools-1.js |
| prPoly | 33123 | 9 | — | 0480-tools-1.js |
| prMake | 33133 | 75 | — | 0480-tools-1.js |
| prSteps | 33209 | 1 | — | 0480-tools-1.js |
| prAsk | 33210 | 6 | — | 0480-tools-1.js |
| prAnswer | 33217 | 8 | — | 0480-tools-1.js |
| prParts | 33226 | 7 | — | 0480-tools-1.js |
| prJudge | 33234 | 23 | — | 0480-tools-1.js |
| prHint | 33258 | 11 | — | 0480-tools-1.js |
| prRedo | 33269 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33270 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33271 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33275 | 2 | — | 0480-tools-1.js |
| prIsIT | 33277 | 1 | — | 0480-tools-1.js |
| prSub | 33278 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33279 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33280 | 76 | — | 0480-tools-1.js |
| prAskIT | 33356 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33382 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33394 | 18 | — | 0480-tools-1.js |
| prHintIT | 33413 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33441 | 32 | — | 0480-tools-1.js |
| itGoName | 33589 | 6 | — | 0490-tools-2.js |
| itGo | 33595 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33600 | 23 | — | 0490-tools-2.js |
| openITIndex | 33623 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33637 | 13 | — | 0490-tools-2.js |
| prPrint | 33650 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33660 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33770 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33854 | 1 | — | 0490-tools-2.js |
| cardOf | 33863 | 1 | — | 0490-tools-2.js |
| levelName | 33864 | 1 | — | 0490-tools-2.js |
| openLearn | 33865 | 30 | — | 0490-tools-2.js |
| cardGraph | 33896 | 37 | — | 0490-tools-2.js |
| cardExample | 33937 | 18 | — | 0490-tools-2.js |
| cardSection | 33955 | 1 | — | 0490-tools-2.js |
| symLearned | 33972 | 1 | — | 0490-tools-2.js |
| symDictInto | 33973 | 26 | — | 0490-tools-2.js |
| symExample | 34003 | 7 | — | 0490-tools-2.js |
| symSlider | 34011 | 28 | — | 0490-tools-2.js |
| openSymCard | 34040 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34067 | 33 | — | 0490-tools-2.js |
| openCard | 34101 | 34 | — | 0490-tools-2.js |
| autoArgs | 34136 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34146 | 27 | — | 0490-tools-2.js |
| keyWhere | 34177 | 8 | — | 0490-tools-2.js |
| howShown | 34185 | 1 | — | 0490-tools-2.js |
| howGo | 34186 | 1 | — | 0490-tools-2.js |
| howRow | 34187 | 9 | — | 0490-tools-2.js |
| cardForLine | 34197 | 24 | — | 0490-tools-2.js |
| cardKeys | 34222 | 1 | — | 0490-tools-2.js |
| cardHow | 34227 | 7 | — | 0490-tools-2.js |
| lsE | 34235 | 1 | — | 0490-tools-2.js |
| lsS | 34236 | 1 | — | 0490-tools-2.js |
| ownText | 34238 | 1 | — | 0490-tools-2.js |
| lessonFill | 34249 | 10 | — | 0490-tools-2.js |
| prHow | 34261 | 1 | — | 0490-tools-2.js |
| unitSheet | 34264 | 10 | — | 0490-tools-2.js |
| newestLine | 34277 | 1 | — | 0490-tools-2.js |
| openToolId | 34278 | 1 | — | 0490-tools-2.js |
| open3dTry | 34279 | 7 | — | 0490-tools-2.js |
| needLine | 34286 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34287 | 36 | — | 0490-tools-2.js |
| openAppCard | 34323 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34342 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34347 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34355 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34367 | 8 | — | 0500-lists.js |
| openLists | 34375 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34385 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34452 | 2 | — | 0510-result-actions.js |
| copyActs | 34454 | 1 | — | 0510-result-actions.js |
| valueSheet | 34455 | 6 | — | 0510-result-actions.js |
| resultSheet | 34469 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34482 | 7 | — | 0510-result-actions.js |
| keepResult | 34496 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34670 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34878 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34920 | 1 | — | 0520-settings.js |
| updateChips | 34921 | 12 | — | 0520-settings.js |
| fitBar | 34941 | 6 | — | 0520-settings.js |
| fitEntry | 34961 | 15 | — | 0520-settings.js |
| fieldInSight | 34977 | 6 | — | 0520-settings.js |
| newScreen | 34987 | 9 | — | 0520-settings.js |
| setPrecisionNow | 35001 | 10 | — | 0520-settings.js |
| precisionOther | 35012 | 6 | — | 0520-settings.js |
| cycle | 35018 | 7 | — | 0520-settings.js |
| quickNow | 35029 | 1 | — | 0520-settings.js |
| quickSheet | 35030 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35052 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35074 | 5 | — | 0530-about.js |
| shareApp | 35080 | 6 | — | 0530-about.js |
| sendFeedback | 35088 | 9 | — | 0530-about.js |
| openAbout | 35097 | 51 | — | 0530-about.js |
| loadLicenses | 35149 | 10 | — | 0530-about.js |
| openLicenses | 35159 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35189 | 1 | — | 0540-pro.js |
| proPrompt | 35195 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35232 | 5 | — | 0540-pro.js |
| openTerms | 35240 | 1 | — | 0540-pro.js |
| cautionLine | 35246 | 4 | — | 0540-pro.js |
| joinSentences | 35251 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35256 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35268 | 1 | — | 0540-pro.js |
| PRO_LINE | 35270 | 24 | — | 0540-pro.js |
| PRO_INFO | 35295 | 32 | — | 0540-pro.js |
| proFeatures | 35331 | 7 | — | 0540-pro.js |
| proIco | 35361 | 6 | — | 0540-pro.js |
| freeFeatures | 35368 | 6 | — | 0540-pro.js |
| openPro | 35374 | 7 | — | 0540-pro.js |
| proStrip | 35385 | 18 | — | 0540-pro.js |
| fillPro | 35403 | 78 | — | 0540-pro.js |
| buyPro | 35481 | 4 | — | 0540-pro.js |
| restorePro | 35485 | 5 | — | 0540-pro.js |
| proChanged | 35491 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35507 | 30 | — | 0550-export.js |
| plainNumber | 35542 | 4 | — | 0550-export.js |
| clearHistImport | 35554 | 4 | histImport | 0550-export.js |
| importHistory | 35558 | 6 | histImport | 0550-export.js |
| csvContext | 35579 | 6 | — | 0550-export.js |
| readContext | 35585 | 13 | — | 0550-export.js |
| mapSnapshot | 35598 | 1 | — | 0550-export.js |
| fitFormOk | 35603 | 1 | — | 0550-export.js |
| histArith | 35604 | 1 | — | 0550-export.js |
| histValueOk | 35605 | 1 | — | 0550-export.js |
| saysExact | 35608 | 1 | — | 0550-export.js |
| keptValueOk | 35609 | 1 | — | 0550-export.js |
| histDec | 35617 | 1 | — | 0550-export.js |
| histKindCell | 35625 | 1 | — | 0550-export.js |
| histValueCell | 35633 | 1 | — | 0550-export.js |
| histSolFits | 35636 | 9 | — | 0550-export.js |
| histValueFits | 35648 | 21 | — | 0550-export.js |
| histToolFromFile | 35673 | 15 | — | 0550-export.js |
| exprForm | 35692 | 1 | — | 0550-export.js |
| histKeyExpr | 35693 | 1 | — | 0550-export.js |
| histFromComma | 35695 | 7 | — | 0550-export.js |
| histFromFile | 35706 | 6 | — | 0550-export.js |
| histExprFromFile | 35715 | 4 | — | 0550-export.js |
| histMinute | 35721 | 1 | — | 0550-export.js |
| histFileSame | 35734 | 23 | — | 0550-export.js |
| histAnswerKey | 35760 | 6 | — | 0550-export.js |
| histSameLine | 35769 | 2 | — | 0550-export.js |
| renumberRead | 35775 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35790 | 6 | — | 0550-export.js |
| parseHistoryFile | 35797 | 94 | — | 0550-export.js |
| histCsvKey | 35916 | 1 | — | 0550-export.js |
| readHistoryFile | 35925 | 85 | histPinned | 0550-export.js |
| historyFileText | 36014 | 1 | — | 0550-export.js |
| exportHistory | 36017 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36048 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36053 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36061 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36071 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36077 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36086 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36104 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36134 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36157 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36164 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36199 | 7 | — | 0570-back-pause.js |
| resetKeys | 36210 | 5 | — | 0570-back-pause.js |
| resetSheet | 36215 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36240 | 12 | — | 0570-back-pause.js |
| undoReady | 36254 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36258 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36260 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36263 | 7 | — | 0570-back-pause.js |
| resetAll | 36270 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36300 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36309 | 23 | — | 0570-back-pause.js |
| defsOf | 36332 | 1 | — | 0570-back-pause.js |
| namesGone | 36334 | 10 | — | 0570-back-pause.js |
| putBackLater | 36347 | 7 | — | 0570-back-pause.js |
| lostSheet | 36356 | 10 | — | 0570-back-pause.js |
| resetUndo | 36366 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36427 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36436 | 4 | — | 0570-back-pause.js |
| plainObj | 36440 | 1 | — | 0570-back-pause.js |
| keptInner | 36442 | 1 | — | 0570-back-pause.js |
| nameOk | 36444 | 1 | — | 0570-back-pause.js |
| textOk | 36445 | 1 | — | 0570-back-pause.js |
| defVarOk | 36446 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36447 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36450 | 2 | — | 0570-back-pause.js |
| backupValue | 36453 | 57 | — | 0570-back-pause.js |
| backupCheck | 36513 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36562 | 4 | — | 0570-back-pause.js |
| utf8Size | 36587 | 10 | — | 0570-back-pause.js |
| megabytes | 36597 | 1 | — | 0570-back-pause.js |
| groupedInt | 36598 | 1 | — | 0570-back-pause.js |
| backupOver | 36600 | 35 | — | 0570-back-pause.js |
| backupData | 36636 | 24 | — | 0570-back-pause.js |
| backupExport | 36660 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36697 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36711 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36729 | 13 | — | 0570-back-pause.js |
| backupArrived | 36743 | 7 | — | 0570-back-pause.js |
| backupSheet | 36751 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36781 | 1 | — | 0570-back-pause.js |
| defineEach | 36783 | 13 | — | 0570-back-pause.js |
| backupApply | 36796 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36847 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36848 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36881 | 3 | — | 0580-boot.js |
| activeSkin | 36884 | 1 | — | 0580-boot.js |
| skinFace | 36886 | 6 | — | 0580-boot.js |
| openSettingAt | 36893 | 8 | — | 0580-boot.js |
| openThemes | 36902 | 5 | — | 0580-boot.js |
| closeSkinTip | 36912 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36913 | 21 | skinTip | 0580-boot.js |
| tellBars | 36937 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36947 | 7 | — | 0580-boot.js |
| addKeyHint | 36955 | 4 | — | 0580-boot.js |
| syncKeyHints | 36959 | 6 | — | 0580-boot.js |
| fitKeyHints | 36967 | 13 | — | 0580-boot.js |
| applyTheme | 36981 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37012 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37036 | 19 | — | 0580-boot.js |
| chooseLanguage | 37058 | 5 | — | 0580-boot.js |
| langAutoLabel | 37064 | 5 | — | 0580-boot.js |
| langAutoNote | 37069 | 1 | — | 0580-boot.js |
| setLanguage | 37070 | 25 | — | 0580-boot.js |
| boot | 37119 | 29 | — | 0580-boot.js |
| startupMark | 37153 | 8 | — | 0580-boot.js |
| startEngine | 37161 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
