# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,221、ページの関数の一番上の関数 1,666、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23202 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31106 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30137 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24593 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5209 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22946 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26031 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28005 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34673 | 208 | settings | 0520-settings.js |
| buildConverter | 31862 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13751 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16671 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25245 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22031 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9076 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32917 | 187 | tools | 0480-tools-1.js |
| build3d | 19342 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21024 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20109 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16894 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21823 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11456 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29737 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26384 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32668 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16414 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17457 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4682 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16166 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14446 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11624 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28239 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1659 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10815 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2314 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2550 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26556 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8195 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26684 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30010 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 52 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 7 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 12575 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 36849 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5173 | 4 | 2 | commit, commitWork |
| ansLater | 579 | 3 | 2 | ansAgain, ansBack |
| committing | 5173 | 3 | 2 | commit, commitWork |
| skinTip | 36914 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 366 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 828 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 909 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5173 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12009 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12575 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35554 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27443 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 35067 | 3 | 1 | startEngine |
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
| bindLongPress | 8447 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8477 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8529 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8530 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8538 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8573 | 1 | — | 0120-giac-3.js |
| historyMenu | 8574 | 93 | — | 0120-giac-3.js |
| functionOfX | 8670 | 8 | — | 0120-giac-3.js |
| outerParens | 8679 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8698 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8757 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8767 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8777 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8790 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8794 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8806 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8808 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8821 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8824 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8844 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8850 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8851 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8858 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8888 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8889 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8893 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8911 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9029 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9076 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9267 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9329 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9364 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9385 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10499 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10513 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10516 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10522 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10523 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10540 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10544 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10545 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10557 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10567 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10629 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10669 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10799 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10841 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10848 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10849 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10861 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10862 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10863 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10864 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10870 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10896 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10904 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10970 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11012 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11021 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11030 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11039 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11049 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11063 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11079 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11084 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11096 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11097 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11099 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11102 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11108 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11121 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11122 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11124 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11131 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11149 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11160 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11165 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11179 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11195 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11202 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11210 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11211 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11260 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11262 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11306 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11324 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11332 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11353 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11354 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11367 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11383 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11417 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11431 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11438 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11439 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11451 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11456 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11616 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11626 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11644 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11653 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11674 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11680 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11701 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11707 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11717 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11732 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11764 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11769 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11808 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11838 | 4 | — | 0150-a-line-of-the.js |
| layers | 11842 | 17 | — | 0150-a-line-of-the.js |
| panel | 11861 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11906 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 11981 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11989 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12010 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12015 | 14 | — | 0160-examples.js |
| runStarter | 12029 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12039 | 1 | — | 0160-examples.js |
| useExample | 12181 | 5 | — | 0160-examples.js |
| openExamples | 12186 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12220 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12260 | 7 | — | 0170-catalogs.js |
| catName | 12304 | 1 | — | 0170-catalogs.js |
| openCatalog | 12423 | 73 | — | 0170-catalogs.js |
| localName | 12501 | 6 | — | 0170-catalogs.js |
| catalogRow | 12507 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12548 | 11 | — | 0170-catalogs.js |
| useItem | 12559 | 5 | — | 0170-catalogs.js |
| unitText | 12601 | 5 | — | 0170-catalogs.js |
| loadSugData | 12606 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12613 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12641 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12657 | 15 | — | 0170-catalogs.js |
| unitsIn | 12674 | 14 | — | 0170-catalogs.js |
| unitNote | 12688 | 1 | — | 0170-catalogs.js |
| conversionChips | 12723 | 13 | — | 0170-catalogs.js |
| nameChips | 12738 | 40 | — | 0170-catalogs.js |
| unitCategory | 12779 | 4 | — | 0170-catalogs.js |
| showSuggest | 12783 | 11 | — | 0170-catalogs.js |
| applySuggest | 12795 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12816 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12858 | 62 | — | 0170-catalogs.js |
| argContext | 12926 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12944 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12980 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13008 | 1 | — | 0180-plot.js |
| topParts | 13010 | 12 | — | 0180-plot.js |
| topEquals | 13023 | 9 | — | 0180-plot.js |
| polarText | 13033 | 1 | — | 0180-plot.js |
| lineItems | 13035 | 28 | — | 0180-plot.js |
| equal2dKey | 13067 | 1 | — | 0180-plot.js |
| equal2dFor | 13068 | 9 | — | 0180-plot.js |
| plotItems | 13077 | 7 | — | 0180-plot.js |
| itemDefines | 13087 | 1 | — | 0180-plot.js |
| boxKind | 13102 | 1 | — | 0180-plot.js |
| tRange | 13104 | 1 | — | 0180-plot.js |
| sampleCurve | 13106 | 27 | — | 0180-plot.js |
| marchCells | 13135 | 48 | — | 0180-plot.js |
| gridAxis | 13183 | 1 | — | 0180-plot.js |
| computeImplicit | 13185 | 50 | — | 0180-plot.js |
| implicitWindow | 13236 | 8 | — | 0180-plot.js |
| shownExpr | 13247 | 1 | — | 0180-plot.js |
| setItems | 13248 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13288 | 1 | — | 0190-sliders.js |
| sliderLetters | 13290 | 10 | — | 0190-sliders.js |
| withSliders | 13301 | 4 | — | 0190-sliders.js |
| sliderOf | 13308 | 9 | — | 0190-sliders.js |
| sliderSet | 13317 | 5 | — | 0190-sliders.js |
| sliderValues | 13322 | 5 | — | 0190-sliders.js |
| sliderShown | 13327 | 1 | — | 0190-sliders.js |
| sliderBox | 13330 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13458 | 22 | — | 0190-sliders.js |
| sliderGif | 13482 | 39 | — | 0190-sliders.js |
| frameWithBand | 13522 | 12 | — | 0190-sliders.js |
| closedCurve | 13536 | 6 | — | 0190-sliders.js |
| selfCrossings | 13548 | 35 | — | 0190-sliders.js |
| crossesItself | 13583 | 38 | — | 0190-sliders.js |
| overlapShare | 13624 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13660 | 1 | — | 0190-sliders.js |
| curveValue | 13661 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13677 | 23 | — | 0190-sliders.js |
| computeCurves | 13700 | 12 | — | 0190-sliders.js |
| curvesBox | 13713 | 8 | — | 0190-sliders.js |
| drawCurves | 13721 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13741 | 10 | — | 0190-sliders.js |
| openPlot | 13751 | 204 | — | 0190-sliders.js |
| openPlotWith | 13963 | 30 | — | 0190-sliders.js |
| askEngine | 13998 | 4 | — | 0190-sliders.js |
| askNumber | 14007 | 4 | — | 0190-sliders.js |
| askText | 14013 | 1 | — | 0190-sliders.js |
| withoutC | 14017 | 8 | — | 0190-sliders.js |
| applyPending | 14026 | 45 | — | 0190-sliders.js |
| compute | 14071 | 98 | — | 0190-sliders.js |
| autoView | 14169 | 50 | — | 0190-sliders.js |
| ctlRoom | 14220 | 4 | — | 0190-sliders.js |
| withoutRoom | 14225 | 5 | — | 0190-sliders.js |
| gifRoom | 14231 | 5 | — | 0190-sliders.js |
| niceStep | 14236 | 6 | — | 0190-sliders.js |
| fmt | 14243 | 7 | — | 0190-sliders.js |
| gridValues | 14252 | 8 | — | 0190-sliders.js |
| viewOk | 14261 | 4 | — | 0190-sliders.js |
| draw | 14265 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14376 | 27 | — | 0190-sliders.js |
| shortValue | 14405 | 10 | — | 0190-sliders.js |
| zoom | 14415 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14446 | 134 | — | 0190-sliders.js |
| showPoint | 14580 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14606 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14654 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14655 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14660 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14676 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14680 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14681 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14696 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14725 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14735 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14756 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14808 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14812 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14813 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14815 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14819 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14830 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14841 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14851 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14877 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14893 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14914 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14921 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14928 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14947 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14965 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14967 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14980 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15007 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15009 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15014 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15027 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15035 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15037 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15057 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15080 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15086 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15093 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15112 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15143 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15155 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15168 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15170 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15175 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15181 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15182 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15184 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15185 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15192 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15203 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15231 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15299 | 62 | — | 0230-area.js |
| syncAreaBox | 15362 | 8 | — | 0230-area.js |
| setAreaOpen | 15372 | 11 | — | 0230-area.js |
| revToggled | 15385 | 11 | — | 0230-area.js |
| revFailed | 15404 | 6 | — | 0230-area.js |
| revLit | 15410 | 1 | — | 0230-area.js |
| revTo3d | 15411 | 25 | — | 0230-area.js |
| revHint | 15438 | 13 | — | 0230-area.js |
| revReady | 15453 | 7 | — | 0230-area.js |
| buildShapes | 15464 | 27 | — | 0230-area.js |
| buildShapes2d | 15491 | 1 | — | 0230-area.js |
| drawShape2d | 15494 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15506 | 23 | — | 0230-area.js |
| areaG | 15529 | 1 | — | 0230-area.js |
| areaTyped | 15533 | 1 | — | 0230-area.js |
| areaPairChanged | 15534 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15606 | 16 | — | 0230-area.js |
| findCrossings | 15626 | 35 | — | 0230-area.js |
| crossingsOver | 15664 | 12 | — | 0230-area.js |
| niceNumber | 15678 | 14 | — | 0230-area.js |
| short | 15692 | 1 | — | 0230-area.js |
| splitRoots | 15694 | 8 | — | 0230-area.js |
| computeArea | 15705 | 11 | — | 0230-area.js |
| areaNotDrawn | 15717 | 10 | — | 0230-area.js |
| areaKey | 15728 | 4 | — | 0230-area.js |
| showAreaMode | 15732 | 7 | — | 0230-area.js |
| setAreaMode | 15739 | 11 | — | 0230-area.js |
| revealArea | 15751 | 9 | — | 0230-area.js |
| computeAreaOnly | 15761 | 75 | — | 0230-area.js |
| seriesY | 15838 | 11 | — | 0230-area.js |
| drawArea | 15849 | 88 | — | 0230-area.js |
| fmtK | 15938 | 5 | — | 0230-area.js |
| revState | 15944 | 4 | — | 0230-area.js |
| revUndoable | 15948 | 12 | — | 0230-area.js |
| revRestore | 15960 | 7 | — | 0230-area.js |
| revOpen | 15968 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15987 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15988 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15990 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15995 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16007 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16010 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16025 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16059 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16066 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16074 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16095 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16105 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16109 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16164 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16166 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16304 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16331 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16414 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16560 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16592 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16605 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16621 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16622 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16624 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16636 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16649 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16656 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16660 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16671 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16877 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16894 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17059 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17077 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17080 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17104 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17124 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17131 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17156 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17169 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17235 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17348 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17383 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17396 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17426 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17448 | 1 | — | 0260-volume.js |
| shapeTo3d | 17450 | 7 | — | 0260-volume.js |
| buildVolume3d | 17457 | 143 | — | 0260-volume.js |
| volumeAuto | 17602 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17614 | 6 | — | 0260-volume.js |
| drawSphere | 17622 | 26 | — | 0260-volume.js |
| clearVolume | 17649 | 8 | — | 0260-volume.js |
| setVolumeShade | 17659 | 15 | — | 0260-volume.js |
| solidNow | 17682 | 7 | — | 0260-volume.js |
| showSolidValues | 17689 | 17 | — | 0260-volume.js |
| solidRefresh | 17707 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17712 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17719 | 30 | — | 0260-volume.js |
| volumeSetup | 17750 | 10 | — | 0260-volume.js |
| realRegion | 17770 | 10 | — | 0260-volume.js |
| findRealRegion | 17780 | 58 | — | 0260-volume.js |
| signChanges | 17839 | 9 | — | 0260-volume.js |
| polar | 17848 | 1 | — | 0260-volume.js |
| regionExpr | 17851 | 6 | — | 0260-volume.js |
| regionNumeric | 17859 | 10 | — | 0260-volume.js |
| regionDigits | 17870 | 1 | — | 0260-volume.js |
| regionExact | 17876 | 1 | — | 0260-volume.js |
| regionIntegral | 17879 | 9 | — | 0260-volume.js |
| aboutValue | 17889 | 1 | — | 0260-volume.js |
| computeVolume | 17892 | 32 | — | 0260-volume.js |
| encOffer | 17927 | 9 | — | 0260-volume.js |
| computeSurface | 17938 | 64 | — | 0260-volume.js |
| encD | 18025 | 1 | — | 0260-volume.js |
| encGrid | 18027 | 5 | — | 0260-volume.js |
| encParts | 18033 | 22 | — | 0260-volume.js |
| encEdge | 18057 | 14 | — | 0260-volume.js |
| nearSimples | 18072 | 12 | — | 0260-volume.js |
| nearSimple | 18084 | 1 | — | 0260-volume.js |
| shiftSq | 18086 | 1 | — | 0260-volume.js |
| encValues | 18088 | 1 | — | 0260-volume.js |
| encRound | 18090 | 39 | — | 0260-volume.js |
| encRect | 18131 | 33 | — | 0260-volume.js |
| encSum | 18166 | 28 | — | 0260-volume.js |
| encNumeric | 18196 | 6 | — | 0260-volume.js |
| encText | 18203 | 12 | — | 0260-volume.js |
| encExpr | 18217 | 13 | — | 0260-volume.js |
| encIntegral | 18232 | 20 | — | 0260-volume.js |
| encRegion | 18255 | 34 | — | 0260-volume.js |
| computeEnclosed | 18290 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18380 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18381 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18394 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18406 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18427 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18429 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18529 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18602 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18619 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18619 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18621 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18628 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18643 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18651 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18657 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18691 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18701 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18713 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18797 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18803 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18812 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18891 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18893 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18902 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18927 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18958 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19024 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19044 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19057 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19068 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19069 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19075 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19133 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19134 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19134 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19135 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19136 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19137 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19138 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19175 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19189 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19190 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19196 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19220 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19229 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19264 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19271 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19274 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19281 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19299 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19303 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19329 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19336 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19341 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19342 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19527 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19540 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19590 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19598 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19614 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19648 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19666 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19667 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19674 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19680 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19692 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19697 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19712 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19731 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19752 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19802 | 10 | — | 0290-3d-plot-1.js |
| labText | 19813 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19816 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19817 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19828 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19843 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19848 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19867 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19882 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19911 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19913 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19915 | 1 | — | 0290-3d-plot-1.js |
| digits | 19917 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19927 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19931 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19938 | 29 | — | 0290-3d-plot-1.js |
| digText | 19968 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19977 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19979 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19981 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19985 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19997 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20077 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20086 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20102 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20109 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20282 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20309 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20338 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20359 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20371 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20384 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20397 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20455 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20458 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20487 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20565 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20596 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20637 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20682 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20689 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20695 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20704 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20709 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20715 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20716 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20717 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20721 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20722 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20723 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20731 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20783 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20807 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20864 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20894 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20927 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20951 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20958 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21017 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21024 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21235 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21254 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21297 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21300 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21301 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21303 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21307 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21313 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21428 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21477 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21497 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21632 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21645 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21702 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21823 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21988 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22031 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22232 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22253 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22255 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22266 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22285 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22316 | 1 | — | 0310-3d-plot-3.js |
| pp | 22318 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22321 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22328 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22338 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22345 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22383 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22423 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22431 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22438 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22468 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22470 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22477 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22494 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22508 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22583 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22698 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22768 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22797 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22850 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22875 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22934 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22946 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23198 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23202 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23989 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24002 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24023 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24054 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24274 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24275 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24277 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24286 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24287 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24289 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24292 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24293 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24299 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24310 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24311 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24324 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24357 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24371 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24391 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24414 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24438 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24459 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24474 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24494 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24520 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24530 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24554 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24567 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24593 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25130 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25136 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25138 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25157 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25215 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25219 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25225 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25233 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25245 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25451 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25454 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25457 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25458 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25459 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25485 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25492 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25504 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25513 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25533 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25556 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25562 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25566 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25585 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25623 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25667 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25701 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25703 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25704 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25710 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25712 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25724 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25737 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25749 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25760 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25779 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25792 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25814 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25821 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25833 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25838 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25883 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25911 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25926 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25963 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26031 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26251 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26276 | 14 | — | 0380-user-definitions.js |
| noteNames | 26291 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26310 | 8 | — | 0380-user-definitions.js |
| noArgument | 26319 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26320 | 27 | — | 0380-user-definitions.js |
| renameDef | 26351 | 9 | — | 0380-user-definitions.js |
| defsNow | 26361 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26367 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26383 | 1 | — | 0380-user-definitions.js |
| openDefs | 26384 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26530 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26538 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26557 | 9 | — | 0390-exchange-rates.js |
| openRates | 26566 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26600 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26610 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26611 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26620 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26631 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26641 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26685 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26706 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26718 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26731 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26744 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26745 | 28 | — | 0400-history-search-selection.js |
| selKey | 26778 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26779 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26803 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26828 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26836 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26865 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26873 | 12 | — | 0400-history-search-selection.js |
| selMore | 26885 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26958 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26963 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26975 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26976 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26992 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27001 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27026 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27051 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27065 | 7 | — | 0410-memory-keys.js |
| showMemory | 27072 | 10 | — | 0410-memory-keys.js |
| memOp | 27088 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27106 | 3 | — | 0410-memory-keys.js |
| memAdd | 27111 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27177 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27182 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27199 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27209 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27215 | 5 | — | 0420-what-is-new.js |
| closeNews | 27222 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27223 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27274 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27297 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27298 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27301 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27312 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27314 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27343 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27353 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27358 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27367 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27417 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27419 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27435 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27444 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27453 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27471 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27493 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27511 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27520 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27537 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27540 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27546 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27555 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27565 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27576 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27600 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27621 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27622 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27636 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27642 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27648 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27663 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27767 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27774 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27802 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27808 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27817 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27824 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27831 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27833 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27839 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27844 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27849 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27850 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27851 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27860 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27865 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27876 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27883 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27907 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27910 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27927 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27958 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27965 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27968 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27971 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27975 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27986 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28005 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28224 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28242 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28244 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28252 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28255 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28264 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28271 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28278 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28306 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28307 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28311 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28323 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28337 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28399 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28432 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28520 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28533 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28566 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28630 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28632 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28670 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28677 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28679 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28680 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28682 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28682 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28684 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28689 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28693 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28693 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28696 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28697 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28699 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28701 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28714 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28718 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28719 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28723 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28782 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28792 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28802 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28900 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28974 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29023 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29097 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29137 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29143 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29201 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29208 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29210 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29230 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29231 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29232 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29234 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29237 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29238 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29284 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29299 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29303 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29309 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29315 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29361 | 1 | — | 0450-conversion.js |
| fuelFrom | 29362 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29365 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29384 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29386 | 5 | — | 0460-statistics-1.js |
| statNum | 29392 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29407 | 5 | — | 0460-statistics-1.js |
| statVal | 29416 | 4 | — | 0460-statistics-1.js |
| statPlain | 29428 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29439 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29451 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29463 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29476 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29483 | 4 | — | 0460-statistics-1.js |
| statMedian | 29493 | 1 | — | 0460-statistics-1.js |
| statSum | 29497 | 5 | — | 0460-statistics-1.js |
| statOne | 29503 | 17 | — | 0460-statistics-1.js |
| allSame | 29523 | 1 | — | 0460-statistics-1.js |
| statLine | 29526 | 17 | — | 0460-statistics-1.js |
| statR2 | 29545 | 10 | — | 0460-statistics-1.js |
| statModels | 29556 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29673 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29686 | 21 | — | 0460-statistics-1.js |
| slipKey | 29735 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29737 | 155 | — | 0460-statistics-1.js |
| importDecode | 29907 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29924 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29945 | 7 | — | 0460-statistics-1.js |
| importParse | 29953 | 33 | — | 0460-statistics-1.js |
| importFailText | 29986 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29997 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30012 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30087 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30111 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30117 | 2 | — | 0460-statistics-1.js |
| noteWord | 30121 | 1 | — | 0460-statistics-1.js |
| noteUses | 30123 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30137 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30811 | 9 | — | 0460-statistics-1.js |
| DISTS | 30821 | 7 | — | 0460-statistics-1.js |
| distCheck | 30830 | 7 | — | 0460-statistics-1.js |
| distPdf | 30838 | 14 | — | 0460-statistics-1.js |
| distMoments | 30873 | 7 | — | 0470-statistics-2.js |
| distRange | 30880 | 8 | — | 0470-statistics-2.js |
| distExpr | 30894 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30911 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30954 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30982 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30998 | 8 | — | 0470-statistics-2.js |
| tickNum | 31006 | 1 | — | 0470-statistics-2.js |
| binStep | 31010 | 10 | — | 0470-statistics-2.js |
| statPoly | 31021 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31042 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31044 | 1 | — | 0470-statistics-2.js |
| statsNow | 31050 | 1 | — | 0470-statistics-2.js |
| statsWith | 31057 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31069 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31092 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31106 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31848 | 5 | — | 0470-statistics-2.js |
| convertPane | 31855 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31862 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32275 | 1 | — | 0480-tools-1.js |
| toolMatches | 32276 | 6 | — | 0480-tools-1.js |
| toolTexts | 32287 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32300 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32309 | 4 | — | 0480-tools-1.js |
| toolMoment | 32318 | 1 | — | 0480-tools-1.js |
| toolCopy | 32319 | 1 | — | 0480-tools-1.js |
| toolKeep | 32320 | 1 | — | 0480-tools-1.js |
| toolMemo | 32322 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32323 | 1 | — | 0480-tools-1.js |
| itApi | 32324 | 8 | — | 0480-tools-1.js |
| loadCAD | 32333 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32339 | 4 | — | 0480-tools-1.js |
| cadApi | 32343 | 12 | — | 0480-tools-1.js |
| openCAD | 32355 | 4 | — | 0480-tools-1.js |
| pickCad | 32361 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32386 | 8 | — | 0480-tools-1.js |
| cadArrived | 32394 | 26 | — | 0480-tools-1.js |
| loadAR | 32421 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32424 | 4 | — | 0480-tools-1.js |
| arApi | 32430 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32437 | 3 | — | 0480-tools-1.js |
| loadTech | 32443 | 4 | — | 0480-tools-1.js |
| jsonOf | 32447 | 1 | — | 0480-tools-1.js |
| techApi | 32448 | 23 | — | 0480-tools-1.js |
| openTech | 32471 | 3 | — | 0480-tools-1.js |
| addToolLine | 32476 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32491 | 1 | — | 0480-tools-1.js |
| itKindOf | 32496 | 15 | — | 0480-tools-1.js |
| itWork | 32511 | 4 | — | 0480-tools-1.js |
| itPreview | 32516 | 8 | — | 0480-tools-1.js |
| itCommit | 32525 | 11 | — | 0480-tools-1.js |
| updateItBand | 32539 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32555 | 3 | — | 0480-tools-1.js |
| useTool | 32558 | 11 | — | 0480-tools-1.js |
| toolRow | 32569 | 5 | — | 0480-tools-1.js |
| openTools | 32574 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32640 | 2 | — | 0480-tools-1.js |
| PV | 32643 | 23 | — | 0480-tools-1.js |
| PHYS | 32668 | 144 | — | 0480-tools-1.js |
| sigDigits | 32813 | 8 | — | 0480-tools-1.js |
| sigRound | 32823 | 13 | — | 0480-tools-1.js |
| unitShow | 32837 | 1 | — | 0480-tools-1.js |
| supNum | 32838 | 1 | — | 0480-tools-1.js |
| unitDim | 32841 | 8 | — | 0480-tools-1.js |
| closedExpr | 32852 | 1 | — | 0480-tools-1.js |
| physValue | 32853 | 15 | — | 0480-tools-1.js |
| physParse | 32869 | 6 | — | 0480-tools-1.js |
| physSolve | 32876 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32917 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33112 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33113 | 1 | — | 0480-tools-1.js |
| prRng | 33116 | 5 | — | 0480-tools-1.js |
| prGcd | 33121 | 1 | — | 0480-tools-1.js |
| prQ | 33122 | 1 | — | 0480-tools-1.js |
| prQtext | 33123 | 1 | — | 0480-tools-1.js |
| prPoly | 33126 | 9 | — | 0480-tools-1.js |
| prMake | 33136 | 75 | — | 0480-tools-1.js |
| prSteps | 33212 | 1 | — | 0480-tools-1.js |
| prAsk | 33213 | 6 | — | 0480-tools-1.js |
| prAnswer | 33220 | 8 | — | 0480-tools-1.js |
| prParts | 33229 | 7 | — | 0480-tools-1.js |
| prJudge | 33237 | 23 | — | 0480-tools-1.js |
| prHint | 33261 | 11 | — | 0480-tools-1.js |
| prRedo | 33272 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33273 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33274 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33278 | 2 | — | 0480-tools-1.js |
| prIsIT | 33280 | 1 | — | 0480-tools-1.js |
| prSub | 33281 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33282 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33283 | 76 | — | 0480-tools-1.js |
| prAskIT | 33359 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33385 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33397 | 18 | — | 0480-tools-1.js |
| prHintIT | 33416 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33444 | 32 | — | 0480-tools-1.js |
| itGoName | 33592 | 6 | — | 0490-tools-2.js |
| itGo | 33598 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33603 | 23 | — | 0490-tools-2.js |
| openITIndex | 33626 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33640 | 13 | — | 0490-tools-2.js |
| prPrint | 33653 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33663 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33773 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33857 | 1 | — | 0490-tools-2.js |
| cardOf | 33866 | 1 | — | 0490-tools-2.js |
| levelName | 33867 | 1 | — | 0490-tools-2.js |
| openLearn | 33868 | 30 | — | 0490-tools-2.js |
| cardGraph | 33899 | 37 | — | 0490-tools-2.js |
| cardExample | 33940 | 18 | — | 0490-tools-2.js |
| cardSection | 33958 | 1 | — | 0490-tools-2.js |
| symLearned | 33975 | 1 | — | 0490-tools-2.js |
| symDictInto | 33976 | 26 | — | 0490-tools-2.js |
| symExample | 34006 | 7 | — | 0490-tools-2.js |
| symSlider | 34014 | 28 | — | 0490-tools-2.js |
| openSymCard | 34043 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34070 | 33 | — | 0490-tools-2.js |
| openCard | 34104 | 34 | — | 0490-tools-2.js |
| autoArgs | 34139 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34149 | 27 | — | 0490-tools-2.js |
| keyWhere | 34180 | 8 | — | 0490-tools-2.js |
| howShown | 34188 | 1 | — | 0490-tools-2.js |
| howGo | 34189 | 1 | — | 0490-tools-2.js |
| howRow | 34190 | 9 | — | 0490-tools-2.js |
| cardForLine | 34200 | 24 | — | 0490-tools-2.js |
| cardKeys | 34225 | 1 | — | 0490-tools-2.js |
| cardHow | 34230 | 7 | — | 0490-tools-2.js |
| lsE | 34238 | 1 | — | 0490-tools-2.js |
| lsS | 34239 | 1 | — | 0490-tools-2.js |
| ownText | 34241 | 1 | — | 0490-tools-2.js |
| lessonFill | 34252 | 10 | — | 0490-tools-2.js |
| prHow | 34264 | 1 | — | 0490-tools-2.js |
| unitSheet | 34267 | 10 | — | 0490-tools-2.js |
| newestLine | 34280 | 1 | — | 0490-tools-2.js |
| openToolId | 34281 | 1 | — | 0490-tools-2.js |
| open3dTry | 34282 | 7 | — | 0490-tools-2.js |
| needLine | 34289 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34290 | 36 | — | 0490-tools-2.js |
| openAppCard | 34326 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34345 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34350 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34358 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34370 | 8 | — | 0500-lists.js |
| openLists | 34378 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34388 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34455 | 2 | — | 0510-result-actions.js |
| copyActs | 34457 | 1 | — | 0510-result-actions.js |
| valueSheet | 34458 | 6 | — | 0510-result-actions.js |
| resultSheet | 34472 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34485 | 7 | — | 0510-result-actions.js |
| keepResult | 34499 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34673 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34881 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34923 | 1 | — | 0520-settings.js |
| updateChips | 34924 | 12 | — | 0520-settings.js |
| fitBar | 34944 | 6 | — | 0520-settings.js |
| fitEntry | 34964 | 15 | — | 0520-settings.js |
| fieldInSight | 34980 | 6 | — | 0520-settings.js |
| newScreen | 34990 | 9 | — | 0520-settings.js |
| setPrecisionNow | 35004 | 10 | — | 0520-settings.js |
| precisionOther | 35015 | 6 | — | 0520-settings.js |
| cycle | 35021 | 7 | — | 0520-settings.js |
| quickNow | 35032 | 1 | — | 0520-settings.js |
| quickSheet | 35033 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35055 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35077 | 5 | — | 0530-about.js |
| shareApp | 35083 | 6 | — | 0530-about.js |
| sendFeedback | 35091 | 9 | — | 0530-about.js |
| openAbout | 35100 | 51 | — | 0530-about.js |
| loadLicenses | 35152 | 10 | — | 0530-about.js |
| openLicenses | 35162 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35192 | 1 | — | 0540-pro.js |
| proPrompt | 35198 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35235 | 5 | — | 0540-pro.js |
| openTerms | 35243 | 1 | — | 0540-pro.js |
| cautionLine | 35249 | 4 | — | 0540-pro.js |
| joinSentences | 35254 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35259 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35271 | 1 | — | 0540-pro.js |
| PRO_LINE | 35273 | 24 | — | 0540-pro.js |
| PRO_INFO | 35298 | 32 | — | 0540-pro.js |
| proFeatures | 35334 | 7 | — | 0540-pro.js |
| proIco | 35364 | 6 | — | 0540-pro.js |
| freeFeatures | 35371 | 6 | — | 0540-pro.js |
| openPro | 35377 | 7 | — | 0540-pro.js |
| proStrip | 35388 | 18 | — | 0540-pro.js |
| fillPro | 35406 | 78 | — | 0540-pro.js |
| buyPro | 35484 | 4 | — | 0540-pro.js |
| restorePro | 35488 | 5 | — | 0540-pro.js |
| proChanged | 35494 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35510 | 30 | — | 0550-export.js |
| plainNumber | 35545 | 4 | — | 0550-export.js |
| clearHistImport | 35557 | 4 | histImport | 0550-export.js |
| importHistory | 35561 | 6 | histImport | 0550-export.js |
| csvContext | 35582 | 6 | — | 0550-export.js |
| readContext | 35588 | 13 | — | 0550-export.js |
| mapSnapshot | 35601 | 1 | — | 0550-export.js |
| fitFormOk | 35606 | 1 | — | 0550-export.js |
| histArith | 35607 | 1 | — | 0550-export.js |
| histValueOk | 35608 | 1 | — | 0550-export.js |
| saysExact | 35611 | 1 | — | 0550-export.js |
| keptValueOk | 35612 | 1 | — | 0550-export.js |
| histDec | 35620 | 1 | — | 0550-export.js |
| histKindCell | 35628 | 1 | — | 0550-export.js |
| histValueCell | 35636 | 1 | — | 0550-export.js |
| histSolFits | 35639 | 9 | — | 0550-export.js |
| histValueFits | 35651 | 21 | — | 0550-export.js |
| histToolFromFile | 35676 | 15 | — | 0550-export.js |
| exprForm | 35695 | 1 | — | 0550-export.js |
| histKeyExpr | 35696 | 1 | — | 0550-export.js |
| histFromComma | 35698 | 7 | — | 0550-export.js |
| histFromFile | 35709 | 6 | — | 0550-export.js |
| histExprFromFile | 35718 | 4 | — | 0550-export.js |
| histMinute | 35724 | 1 | — | 0550-export.js |
| histFileSame | 35737 | 23 | — | 0550-export.js |
| histAnswerKey | 35763 | 6 | — | 0550-export.js |
| histSameLine | 35772 | 2 | — | 0550-export.js |
| renumberRead | 35778 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35793 | 6 | — | 0550-export.js |
| parseHistoryFile | 35800 | 94 | — | 0550-export.js |
| histCsvKey | 35919 | 1 | — | 0550-export.js |
| readHistoryFile | 35928 | 85 | histPinned | 0550-export.js |
| historyFileText | 36017 | 1 | — | 0550-export.js |
| exportHistory | 36020 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36051 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36056 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36064 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36074 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36080 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36089 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36107 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36137 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36160 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36167 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36202 | 7 | — | 0570-back-pause.js |
| resetKeys | 36213 | 5 | — | 0570-back-pause.js |
| resetSheet | 36218 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36243 | 12 | — | 0570-back-pause.js |
| undoReady | 36257 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36261 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36263 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36266 | 7 | — | 0570-back-pause.js |
| resetAll | 36273 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36303 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36312 | 23 | — | 0570-back-pause.js |
| defsOf | 36335 | 1 | — | 0570-back-pause.js |
| namesGone | 36337 | 10 | — | 0570-back-pause.js |
| putBackLater | 36350 | 7 | — | 0570-back-pause.js |
| lostSheet | 36359 | 10 | — | 0570-back-pause.js |
| resetUndo | 36369 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36430 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36439 | 4 | — | 0570-back-pause.js |
| plainObj | 36443 | 1 | — | 0570-back-pause.js |
| keptInner | 36445 | 1 | — | 0570-back-pause.js |
| nameOk | 36447 | 1 | — | 0570-back-pause.js |
| textOk | 36448 | 1 | — | 0570-back-pause.js |
| defVarOk | 36449 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36450 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36453 | 2 | — | 0570-back-pause.js |
| backupValue | 36456 | 57 | — | 0570-back-pause.js |
| backupCheck | 36516 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36565 | 4 | — | 0570-back-pause.js |
| utf8Size | 36590 | 10 | — | 0570-back-pause.js |
| megabytes | 36600 | 1 | — | 0570-back-pause.js |
| groupedInt | 36601 | 1 | — | 0570-back-pause.js |
| backupOver | 36603 | 35 | — | 0570-back-pause.js |
| backupData | 36639 | 24 | — | 0570-back-pause.js |
| backupExport | 36663 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36700 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36714 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36732 | 13 | — | 0570-back-pause.js |
| backupArrived | 36746 | 7 | — | 0570-back-pause.js |
| backupSheet | 36754 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36784 | 1 | — | 0570-back-pause.js |
| defineEach | 36786 | 13 | — | 0570-back-pause.js |
| backupApply | 36799 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36850 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36851 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36884 | 3 | — | 0580-boot.js |
| activeSkin | 36887 | 1 | — | 0580-boot.js |
| skinFace | 36889 | 6 | — | 0580-boot.js |
| openSettingAt | 36896 | 8 | — | 0580-boot.js |
| openThemes | 36905 | 5 | — | 0580-boot.js |
| closeSkinTip | 36915 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36916 | 21 | skinTip | 0580-boot.js |
| tellBars | 36940 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36950 | 7 | — | 0580-boot.js |
| addKeyHint | 36958 | 4 | — | 0580-boot.js |
| syncKeyHints | 36962 | 6 | — | 0580-boot.js |
| fitKeyHints | 36970 | 13 | — | 0580-boot.js |
| applyTheme | 36984 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37015 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37039 | 19 | — | 0580-boot.js |
| chooseLanguage | 37061 | 5 | — | 0580-boot.js |
| langAutoLabel | 37067 | 5 | — | 0580-boot.js |
| langAutoNote | 37072 | 1 | — | 0580-boot.js |
| setLanguage | 37073 | 25 | — | 0580-boot.js |
| boot | 37122 | 29 | — | 0580-boot.js |
| startupMark | 37156 | 8 | — | 0580-boot.js |
| startEngine | 37164 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
