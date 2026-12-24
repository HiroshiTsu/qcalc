# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,235、ページの関数の一番上の関数 1,666、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23208 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31112 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30143 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24599 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5213 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22952 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26037 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28011 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34679 | 208 | settings | 0520-settings.js |
| buildConverter | 31868 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13757 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16677 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25251 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22037 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9080 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32923 | 187 | tools | 0480-tools-1.js |
| build3d | 19348 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21030 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20115 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16900 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21829 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11461 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29743 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26390 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32674 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16420 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17463 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4686 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16172 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14452 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11629 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1798 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2796 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28245 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10819 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1805 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2297 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2533 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26562 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8199 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2761 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26690 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30016 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1802 | 52 | 2 | keepLine, releaseKept |
| histSel | 1780 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1807 | 7 | 2 | liveCell, liveCellOff |
| page | 2089 | 7 | 2 | setPage, settingsChanged |
| sugData | 12580 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1782 | 5 | 2 | memAdd, memOp |
| backupTip | 36862 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1780 | 4 | 2 | closeNews, showNews |
| fromBand | 1808 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5177 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5177 | 3 | 2 | commit, commitWork |
| skinTip | 36927 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1780 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1807 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1878 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1806 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5177 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12014 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12580 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35567 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 82 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3460 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2341 | 6 | 1 | foldKeys |
| dualKeys | 2297 | 5 | 1 | applyDualKeys |
| histTouching | 1821 | 4 | 1 | histTouchEnd |
| rpnKeys | 2252 | 4 | 1 | buildKeypad |
| digitsSeen | 27449 | 4 | 1 | digitsMark |
| histReveal | 1811 | 3 | 1 | revealHistLine |
| pinch | 1938 | 3 | 1 | bindPinch |
| engineName | 35080 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1806 | 2 | 1 | showPreview |
| progEl | 2469 | 2 | 1 | progBand |
| rpnEl | 2668 | 2 | 1 | rpnPaint |
| previewTimer | 3460 | 2 | 1 | exprChanged |
| busyTimer | 5177 | 2 | 1 | commitWork |
| flashTimer | 5500 | 2 | 1 | flashRecorded |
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
| ansNowIndex | 1724 | 6 | — | 0070-history.js |
| ansNowAt | 1731 | 6 | — | 0070-history.js |
| toAsk | 1752 | 1 | — | 0070-history.js |
| askUses | 1753 | 16 | — | 0070-history.js |
| saveHistoryNow | 1770 | 1 | — | 0070-history.js |
| trimHistory | 1773 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1832 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1838 | 1 | — | 0080-elements-1.js |
| histUser | 1839 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1840 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1866 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1881 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1892 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1914 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1920 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1939 | 1 | — | 0080-elements-1.js |
| pinchApply | 1942 | 9 | — | 0080-elements-1.js |
| freezeLong | 1955 | 9 | — | 0080-elements-1.js |
| thawLong | 1964 | 1 | — | 0080-elements-1.js |
| bindPinch | 1965 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2075 | 1 | — | 0080-elements-1.js |
| makeKey | 2114 | 45 | — | 0080-elements-1.js |
| bindPress | 2162 | 26 | — | 0080-elements-1.js |
| openVarPop | 2191 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2203 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2209 | 1 | — | 0080-elements-1.js |
| symPage | 2213 | 23 | — | 0080-elements-1.js |
| symFields | 2237 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2253 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2299 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2322 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2323 | 12 | — | 0080-elements-1.js |
| foldKeys | 2342 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2358 | 35 | — | 0080-elements-1.js |
| setPage | 2393 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2406 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2419 | 9 | — | 0080-elements-1.js |
| progOn | 2439 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2440 | 4 | — | 0080-elements-1.js |
| progType | 2445 | 7 | — | 0080-elements-1.js |
| progInt | 2453 | 5 | — | 0080-elements-1.js |
| progParts | 2458 | 11 | — | 0080-elements-1.js |
| progBand | 2470 | 10 | progEl | 0080-elements-1.js |
| progSave | 2480 | 1 | — | 0080-elements-1.js |
| rpnClean | 2496 | 10 | — | 0080-elements-1.js |
| rpnItem | 2507 | 8 | — | 0080-elements-1.js |
| rpnLine | 2516 | 1 | — | 0080-elements-1.js |
| rpnFill | 2518 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2525 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2532 | 1 | — | 0080-elements-1.js |
| rpnSave | 2534 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2535 | 1 | — | 0080-elements-1.js |
| rpnKey | 2539 | 7 | — | 0080-elements-1.js |
| rpnArg | 2549 | 14 | — | 0080-elements-1.js |
| rpnWork | 2566 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2576 | 1 | — | 0080-elements-1.js |
| rpnTake | 2577 | 15 | — | 0080-elements-1.js |
| rpnOp | 2592 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2617 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2628 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2639 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2645 | 7 | — | 0080-elements-1.js |
| rpnShown | 2656 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2669 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2699 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2704 | 6 | — | 0080-elements-1.js |
| progRefresh | 2711 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2716 | 37 | — | 0080-elements-1.js |
| offerUndo | 2762 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2767 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2785 | 8 | — | 0080-elements-1.js |
| tgt | 2797 | 1 | — | 0080-elements-1.js |
| targetChanged | 2798 | 1 | — | 0080-elements-1.js |
| boxSelected | 2800 | 1 | — | 0080-elements-1.js |
| insert | 2801 | 32 | — | 0080-elements-1.js |
| naturalKey | 2838 | 17 | — | 0080-elements-1.js |
| naturalMove | 2857 | 11 | — | 0080-elements-1.js |
| mlOn | 2875 | 1 | — | 0080-elements-1.js |
| mlSetup | 2886 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2915 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2917 | 1 | — | 0080-elements-1.js |
| mlFromField | 2920 | 12 | — | 0080-elements-1.js |
| mlChanged | 2933 | 12 | — | 0080-elements-1.js |
| mlWords | 2946 | 5 | — | 0080-elements-1.js |
| mlTeX | 2956 | 15 | — | 0080-elements-1.js |
| mlInsert | 2972 | 11 | — | 0080-elements-1.js |
| mlAction | 2984 | 9 | — | 0080-elements-1.js |
| action | 2993 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3083 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3201 | 14 | — | 0080-elements-1.js |
| autosize | 3215 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3237 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3244 | 15 | — | 0080-elements-1.js |
| revealX | 3259 | 15 | — | 0080-elements-1.js |
| focusExpr | 3274 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3292 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3332 | 1 | — | 0086-key-modes.js |
| kmParen | 3334 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3340 | 5 | — | 0086-key-modes.js |
| kmPlace | 3347 | 4 | — | 0086-key-modes.js |
| kmBuild | 3351 | 15 | — | 0086-key-modes.js |
| kmSet | 3366 | 4 | — | 0086-key-modes.js |
| kmSync | 3371 | 18 | — | 0086-key-modes.js |
| kmLeave | 3390 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3394 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3413 | 9 | — | 0090-elements-2.js |
| givenExpr | 3429 | 21 | — | 0090-elements-2.js |
| normalizeField | 3450 | 7 | — | 0090-elements-2.js |
| noteField | 3467 | 9 | — | 0090-elements-2.js |
| stepField | 3476 | 13 | — | 0090-elements-2.js |
| syncTyping | 3491 | 1 | — | 0090-elements-2.js |
| exprChanged | 3492 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3513 | 1 | — | 0090-elements-2.js |
| asRead | 3514 | 1 | — | 0090-elements-2.js |
| treeProblem | 3516 | 17 | — | 0090-elements-2.js |
| isOpen | 3534 | 1 | — | 0090-elements-2.js |
| updateMathView | 3539 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3569 | 8 | — | 0090-elements-2.js |
| mathMarks | 3580 | 9 | — | 0090-elements-2.js |
| naturalSource | 3592 | 8 | — | 0090-elements-2.js |
| revealAt | 3600 | 10 | — | 0090-elements-2.js |
| revealIn | 3611 | 5 | — | 0090-elements-2.js |
| inputNotes | 3648 | 75 | — | 0090-elements-2.js |
| withNotes | 3725 | 10 | — | 0090-elements-2.js |
| previewFor | 3737 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3762 | 9 | — | 0090-elements-2.js |
| previewRefs | 3774 | 9 | — | 0090-elements-2.js |
| runPreview | 3783 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3820 | 16 | — | 0090-elements-2.js |
| shownText | 3837 | 6 | — | 0090-elements-2.js |
| displayResult | 3843 | 6 | — | 0090-elements-2.js |
| copyResultText | 3851 | 5 | — | 0090-elements-2.js |
| latexOf | 3859 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3893 | 20 | — | 0090-elements-2.js |
| ungroupText | 3915 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3921 | 4 | — | 0090-elements-2.js |
| resultText | 3925 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3936 | 40 | — | 0090-elements-2.js |
| supText | 3989 | 1 | — | 0090-elements-2.js |
| topApprox | 3991 | 13 | — | 0090-elements-2.js |
| resultLines | 4005 | 7 | — | 0090-elements-2.js |
| hasUnits | 4013 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4019 | 7 | — | 0090-elements-2.js |
| numberNodes | 4029 | 41 | — | 0090-elements-2.js |
| plainInto | 4071 | 14 | — | 0090-elements-2.js |
| groupText | 4091 | 14 | — | 0090-elements-2.js |
| mathWords | 4109 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4173 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4204 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4241 | 7 | — | 0090-elements-2.js |
| showResult | 4248 | 20 | — | 0090-elements-2.js |
| showReply | 4268 | 1 | — | 0090-elements-2.js |
| fitLines | 4271 | 33 | — | 0090-elements-2.js |
| isMathWord | 4307 | 1 | — | 0090-elements-2.js |
| mathResult | 4310 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4450 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4451 | 6 | — | 0090-elements-2.js |
| localMessage | 4457 | 13 | — | 0090-elements-2.js |
| sayable | 4478 | 1 | — | 0090-elements-2.js |
| POLE | 4479 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4480 | 1 | — | 0090-elements-2.js |
| typedCall | 4482 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4486 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4497 | 1 | — | 0100-giac-1.js |
| casKind | 4501 | 4 | — | 0100-giac-1.js |
| lateReply | 4505 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4507 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4518 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4519 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4529 | 7 | — | 0100-giac-1.js |
| casHint | 4537 | 13 | — | 0100-giac-1.js |
| casLoad | 4553 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4557 | 9 | — | 0100-giac-1.js |
| casFailText | 4568 | 1 | — | 0100-giac-1.js |
| casPlain | 4575 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4576 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4581 | 6 | — | 0100-giac-1.js |
| casChecks | 4590 | 1 | — | 0100-giac-1.js |
| casSame | 4591 | 1 | — | 0100-giac-1.js |
| casClose | 4591 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4592 | 1 | — | 0100-giac-1.js |
| casCheck | 4592 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4599 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4629 | 21 | — | 0100-giac-1.js |
| casAngled | 4655 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4661 | 12 | — | 0100-giac-1.js |
| casSigned | 4676 | 9 | — | 0100-giac-1.js |
| casTry | 4686 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4832 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4855 | 64 | — | 0100-giac-1.js |
| whyNone | 4920 | 6 | — | 0100-giac-1.js |
| topArgs | 4927 | 10 | — | 0100-giac-1.js |
| orderNote | 4939 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4942 | 1 | — | 0100-giac-1.js |
| engineForm | 4943 | 1 | — | 0100-giac-1.js |
| exactAgain | 4954 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4965 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5003 | 15 | — | 0100-giac-1.js |
| quantityName | 5018 | 1 | — | 0100-giac-1.js |
| dimText | 5020 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5032 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5037 | 25 | — | 0100-giac-1.js |
| showPreview | 5070 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5082 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5083 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5084 | 36 | — | 0100-giac-1.js |
| inchHint | 5123 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5134 | 1 | — | 0100-giac-1.js |
| symbolNote | 5137 | 21 | — | 0100-giac-1.js |
| inchNote | 5158 | 11 | — | 0100-giac-1.js |
| cutMessage | 5170 | 6 | — | 0100-giac-1.js |
| commit | 5194 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5210 | 3 | — | 0100-giac-1.js |
| commitWork | 5213 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5494 | 1 | — | 0100-giac-1.js |
| keptStale | 5495 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5497 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5501 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5510 | 12 | — | 0100-giac-1.js |
| keepLine | 5522 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5563 | 20 | — | 0100-giac-1.js |
| releaseKept | 5585 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5617 | 1 | — | 0100-giac-1.js |
| keptCut | 5624 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5675 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5700 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5710 | 16 | — | 0100-giac-1.js |
| definitionMade | 5726 | 24 | — | 0100-giac-1.js |
| setInput | 5750 | 12 | — | 0100-giac-1.js |
| hasAns | 5768 | 1 | — | 0110-giac-2.js |
| ansResolved | 5769 | 14 | — | 0110-giac-2.js |
| ansAgain | 5788 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5812 | 7 | — | 0110-giac-2.js |
| announce | 5844 | 7 | — | 0110-giac-2.js |
| formBoxes | 5877 | 1 | — | 0110-giac-2.js |
| cfRow | 5879 | 1 | — | 0110-giac-2.js |
| cfCol | 5880 | 1 | — | 0110-giac-2.js |
| cfOp | 5881 | 1 | — | 0110-giac-2.js |
| cfBig | 5882 | 1 | — | 0110-giac-2.js |
| cfT | 5883 | 1 | — | 0110-giac-2.js |
| cfLbl | 5884 | 1 | — | 0110-giac-2.js |
| textWidth | 5984 | 1 | — | 0110-giac-2.js |
| cfTeX | 5986 | 1 | — | 0110-giac-2.js |
| renderTeX | 5987 | 4 | — | 0110-giac-2.js |
| scanBox | 5995 | 11 | — | 0110-giac-2.js |
| boxText | 6007 | 5 | — | 0110-giac-2.js |
| asUnknown | 6015 | 5 | — | 0110-giac-2.js |
| formUnknown | 6023 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6025 | 9 | — | 0110-giac-2.js |
| formVar | 6035 | 5 | — | 0110-giac-2.js |
| formValue | 6040 | 10 | — | 0110-giac-2.js |
| eqNames | 6051 | 4 | — | 0110-giac-2.js |
| countEq | 6055 | 1 | — | 0110-giac-2.js |
| formProblems | 6057 | 36 | — | 0110-giac-2.js |
| formMissing | 6094 | 9 | — | 0110-giac-2.js |
| openForm | 6104 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6227 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6289 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6313 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6363 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6367 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6402 | 7 | — | 0110-giac-2.js |
| showCellPos | 6409 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6414 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6443 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6453 | 1 | — | 0110-giac-2.js |
| buildEquations | 6454 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6488 | 2 | — | 0110-giac-2.js |
| removeEquation | 6490 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6501 | 6 | — | 0110-giac-2.js |
| eqSide | 6508 | 5 | — | 0110-giac-2.js |
| solveExpr | 6513 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6527 | 4 | — | 0110-giac-2.js |
| closeForm | 6531 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6543 | 4 | — | 0110-giac-2.js |
| focusBox | 6550 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6559 | 11 | — | 0110-giac-2.js |
| formEnter | 6573 | 17 | — | 0110-giac-2.js |
| formChanged | 6590 | 68 | — | 0110-giac-2.js |
| revealResult | 6662 | 14 | — | 0110-giac-2.js |
| formInsert | 6677 | 17 | — | 0110-giac-2.js |
| formCalculate | 6694 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6727 | 8 | — | 0110-giac-2.js |
| formRestore | 6735 | 8 | — | 0110-giac-2.js |
| formRemember | 6744 | 19 | — | 0110-giac-2.js |
| keepDraft | 6766 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6771 | 5 | — | 0110-giac-2.js |
| formStep | 6777 | 14 | — | 0110-giac-2.js |
| formClear | 6791 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6802 | 23 | — | 0110-giac-2.js |
| matrixCells | 6826 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6836 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6849 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6866 | 11 | — | 0110-giac-2.js |
| pasteValue | 6879 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6887 | 10 | — | 0110-giac-2.js |
| pastedValues | 6898 | 12 | — | 0110-giac-2.js |
| pasteText | 6912 | 6 | — | 0110-giac-2.js |
| clipApi | 6921 | 1 | — | 0110-giac-2.js |
| clipShow | 6924 | 4 | — | 0110-giac-2.js |
| clipLook | 6928 | 8 | — | 0110-giac-2.js |
| clipPaste | 6936 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6949 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7016 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7025 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7054 | 27 | — | 0110-giac-2.js |
| parseBlock | 7081 | 17 | — | 0110-giac-2.js |
| formPaste | 7098 | 42 | — | 0110-giac-2.js |
| splitTop | 7142 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7153 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7196 | 9 | — | 0110-giac-2.js |
| hasX | 7211 | 1 | — | 0110-giac-2.js |
| r6 | 7212 | 1 | — | 0110-giac-2.js |
| eqVars | 7213 | 4 | — | 0110-giac-2.js |
| formGraphable | 7217 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7237 | 12 | — | 0110-giac-2.js |
| around | 7249 | 1 | — | 0110-giac-2.js |
| pairText | 7250 | 1 | — | 0110-giac-2.js |
| formGraph | 7251 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7335 | 11 | — | 0120-giac-3.js |
| plotSystem | 7347 | 15 | — | 0120-giac-3.js |
| matrixRows | 7373 | 15 | — | 0120-giac-3.js |
| graphRoute | 7388 | 39 | — | 0120-giac-3.js |
| graphOf | 7427 | 23 | — | 0120-giac-3.js |
| graphLabel | 7451 | 2 | — | 0120-giac-3.js |
| plottable | 7458 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7467 | 1 | — | 0120-giac-3.js |
| beforeClose | 7469 | 4 | — | 0120-giac-3.js |
| selectBox | 7475 | 17 | — | 0120-giac-3.js |
| firstPart | 7494 | 1 | — | 0120-giac-3.js |
| referenceParts | 7508 | 1 | — | 0120-giac-3.js |
| referenceText | 7509 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7510 | 1 | — | 0120-giac-3.js |
| lineRefs | 7512 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7513 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7540 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7561 | 22 | — | 0120-giac-3.js |
| putAns | 7587 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7598 | 1 | — | 0120-giac-3.js |
| isOwnName | 7609 | 1 | — | 0120-giac-3.js |
| ansApart | 7610 | 1 | — | 0120-giac-3.js |
| ansFixed | 7611 | 12 | — | 0120-giac-3.js |
| ansNot | 7623 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7637 | 1 | — | 0120-giac-3.js |
| hasConstant | 7668 | 4 | — | 0120-giac-3.js |
| rowValue | 7673 | 9 | — | 0120-giac-3.js |
| insertText | 7685 | 1 | — | 0120-giac-3.js |
| wrapValue | 7686 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7689 | 7 | — | 0120-giac-3.js |
| roundHowText | 7697 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7703 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7709 | 1 | — | 0120-giac-3.js |
| sureZeros | 7714 | 5 | — | 0120-giac-3.js |
| farFrom | 7720 | 8 | — | 0120-giac-3.js |
| halfUlp | 7729 | 1 | — | 0120-giac-3.js |
| keptValue | 7737 | 8 | — | 0120-giac-3.js |
| applyUnc | 7747 | 1 | — | 0120-giac-3.js |
| settlePM | 7752 | 1 | — | 0120-giac-3.js |
| settleUnc | 7757 | 23 | — | 0120-giac-3.js |
| pmRight | 7797 | 1 | — | 0120-giac-3.js |
| lossKind | 7798 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7813 | 1 | — | 0120-giac-3.js |
| lossFound | 7817 | 18 | — | 0120-giac-3.js |
| settleLoss | 7837 | 35 | — | 0120-giac-3.js |
| lossPreview | 7874 | 6 | — | 0120-giac-3.js |
| decParts | 7882 | 1 | — | 0120-giac-3.js |
| sigDigits | 7884 | 1 | — | 0120-giac-3.js |
| roundSig | 7886 | 1 | — | 0120-giac-3.js |
| decAgree | 7888 | 1 | — | 0120-giac-3.js |
| curPrecision | 7890 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7894 | 1 | — | 0120-giac-3.js |
| ansBack | 7910 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7928 | 1 | — | 0120-giac-3.js |
| bigGet | 7934 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7937 | 1 | — | 0120-giac-3.js |
| bigTried | 7938 | 1 | — | 0120-giac-3.js |
| hpGet | 7939 | 1 | — | 0120-giac-3.js |
| selUnc | 7943 | 5 | — | 0120-giac-3.js |
| lineUsable | 7949 | 1 | — | 0120-giac-3.js |
| refApprox | 7951 | 7 | — | 0120-giac-3.js |
| refineRefs | 7962 | 36 | — | 0120-giac-3.js |
| askExact | 8004 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8012 | 10 | — | 0120-giac-3.js |
| knowSure | 8024 | 26 | — | 0120-giac-3.js |
| sureRefs | 8051 | 6 | — | 0120-giac-3.js |
| lineAgain | 8062 | 1 | — | 0120-giac-3.js |
| ungrouped | 8063 | 1 | — | 0120-giac-3.js |
| bigExact | 8064 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8105 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8117 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8123 | 4 | — | 0120-giac-3.js |
| insertResult | 8128 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8166 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8175 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8177 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8183 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8184 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8192 | 1 | — | 0120-giac-3.js |
| renderHistory | 8200 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8239 | 4 | — | 0120-giac-3.js |
| drawOlder | 8243 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8258 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8262 | 12 | — | 0120-giac-3.js |
| historyItem | 8275 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8338 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8364 | 16 | — | 0120-giac-3.js |
| oneItems | 8386 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8387 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8388 | 11 | — | 0120-giac-3.js |
| oneLines | 8399 | 14 | — | 0120-giac-3.js |
| edgeFade | 8415 | 6 | — | 0120-giac-3.js |
| fadeSel | 8425 | 1 | — | 0120-giac-3.js |
| fadesIn | 8426 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8439 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8451 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8481 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8533 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8534 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8542 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8577 | 1 | — | 0120-giac-3.js |
| historyMenu | 8578 | 93 | — | 0120-giac-3.js |
| functionOfX | 8674 | 8 | — | 0120-giac-3.js |
| outerParens | 8683 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8702 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8761 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8771 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8781 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8794 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8798 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8810 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8812 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8825 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8828 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8848 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8854 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8855 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8862 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8892 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8893 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8897 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8915 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9033 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9080 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9271 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9333 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9368 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9389 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10503 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10517 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10520 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10526 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10527 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10544 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10548 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10549 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10561 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10571 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10633 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10673 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10803 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10845 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10852 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10853 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10865 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10866 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10867 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10868 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10874 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10900 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10909 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10975 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11017 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11026 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11035 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11044 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11054 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11068 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11084 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11089 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11101 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11102 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11104 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11107 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11113 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11126 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11127 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11129 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11136 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11154 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11165 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11170 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11184 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11200 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11207 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11215 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11216 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11265 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11267 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11311 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11329 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11337 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11358 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11359 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11372 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11388 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11422 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11436 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11443 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11444 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11456 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11461 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11621 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11631 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11649 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11658 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11679 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11685 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11706 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11712 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11722 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11737 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11769 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11774 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11813 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11843 | 4 | — | 0150-a-line-of-the.js |
| layers | 11847 | 17 | — | 0150-a-line-of-the.js |
| panel | 11866 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11911 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 11986 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11994 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12015 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12020 | 14 | — | 0160-examples.js |
| runStarter | 12034 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12044 | 1 | — | 0160-examples.js |
| useExample | 12186 | 5 | — | 0160-examples.js |
| openExamples | 12191 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12225 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12265 | 7 | — | 0170-catalogs.js |
| catName | 12309 | 1 | — | 0170-catalogs.js |
| openCatalog | 12428 | 73 | — | 0170-catalogs.js |
| localName | 12506 | 6 | — | 0170-catalogs.js |
| catalogRow | 12512 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12553 | 11 | — | 0170-catalogs.js |
| useItem | 12564 | 5 | — | 0170-catalogs.js |
| unitText | 12606 | 5 | — | 0170-catalogs.js |
| loadSugData | 12611 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12618 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12646 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12662 | 15 | — | 0170-catalogs.js |
| unitsIn | 12679 | 14 | — | 0170-catalogs.js |
| unitNote | 12693 | 1 | — | 0170-catalogs.js |
| conversionChips | 12728 | 13 | — | 0170-catalogs.js |
| nameChips | 12743 | 40 | — | 0170-catalogs.js |
| unitCategory | 12784 | 4 | — | 0170-catalogs.js |
| showSuggest | 12788 | 11 | — | 0170-catalogs.js |
| applySuggest | 12800 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12821 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12863 | 62 | — | 0170-catalogs.js |
| argContext | 12931 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12950 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12986 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13014 | 1 | — | 0180-plot.js |
| topParts | 13016 | 12 | — | 0180-plot.js |
| topEquals | 13029 | 9 | — | 0180-plot.js |
| polarText | 13039 | 1 | — | 0180-plot.js |
| lineItems | 13041 | 28 | — | 0180-plot.js |
| equal2dKey | 13073 | 1 | — | 0180-plot.js |
| equal2dFor | 13074 | 9 | — | 0180-plot.js |
| plotItems | 13083 | 7 | — | 0180-plot.js |
| itemDefines | 13093 | 1 | — | 0180-plot.js |
| boxKind | 13108 | 1 | — | 0180-plot.js |
| tRange | 13110 | 1 | — | 0180-plot.js |
| sampleCurve | 13112 | 27 | — | 0180-plot.js |
| marchCells | 13141 | 48 | — | 0180-plot.js |
| gridAxis | 13189 | 1 | — | 0180-plot.js |
| computeImplicit | 13191 | 50 | — | 0180-plot.js |
| implicitWindow | 13242 | 8 | — | 0180-plot.js |
| shownExpr | 13253 | 1 | — | 0180-plot.js |
| setItems | 13254 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13294 | 1 | — | 0190-sliders.js |
| sliderLetters | 13296 | 10 | — | 0190-sliders.js |
| withSliders | 13307 | 4 | — | 0190-sliders.js |
| sliderOf | 13314 | 9 | — | 0190-sliders.js |
| sliderSet | 13323 | 5 | — | 0190-sliders.js |
| sliderValues | 13328 | 5 | — | 0190-sliders.js |
| sliderShown | 13333 | 1 | — | 0190-sliders.js |
| sliderBox | 13336 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13464 | 22 | — | 0190-sliders.js |
| sliderGif | 13488 | 39 | — | 0190-sliders.js |
| frameWithBand | 13528 | 12 | — | 0190-sliders.js |
| closedCurve | 13542 | 6 | — | 0190-sliders.js |
| selfCrossings | 13554 | 35 | — | 0190-sliders.js |
| crossesItself | 13589 | 38 | — | 0190-sliders.js |
| overlapShare | 13630 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13666 | 1 | — | 0190-sliders.js |
| curveValue | 13667 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13683 | 23 | — | 0190-sliders.js |
| computeCurves | 13706 | 12 | — | 0190-sliders.js |
| curvesBox | 13719 | 8 | — | 0190-sliders.js |
| drawCurves | 13727 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13747 | 10 | — | 0190-sliders.js |
| openPlot | 13757 | 204 | — | 0190-sliders.js |
| openPlotWith | 13969 | 30 | — | 0190-sliders.js |
| askEngine | 14004 | 4 | — | 0190-sliders.js |
| askNumber | 14013 | 4 | — | 0190-sliders.js |
| askText | 14019 | 1 | — | 0190-sliders.js |
| withoutC | 14023 | 8 | — | 0190-sliders.js |
| applyPending | 14032 | 45 | — | 0190-sliders.js |
| compute | 14077 | 98 | — | 0190-sliders.js |
| autoView | 14175 | 50 | — | 0190-sliders.js |
| ctlRoom | 14226 | 4 | — | 0190-sliders.js |
| withoutRoom | 14231 | 5 | — | 0190-sliders.js |
| gifRoom | 14237 | 5 | — | 0190-sliders.js |
| niceStep | 14242 | 6 | — | 0190-sliders.js |
| fmt | 14249 | 7 | — | 0190-sliders.js |
| gridValues | 14258 | 8 | — | 0190-sliders.js |
| viewOk | 14267 | 4 | — | 0190-sliders.js |
| draw | 14271 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14382 | 27 | — | 0190-sliders.js |
| shortValue | 14411 | 10 | — | 0190-sliders.js |
| zoom | 14421 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14452 | 134 | — | 0190-sliders.js |
| showPoint | 14586 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14612 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14660 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14661 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14666 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14682 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14686 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14687 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14702 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14731 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14741 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14762 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14814 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14818 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14819 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14821 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14825 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14836 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14847 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14857 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14883 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14899 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14920 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14927 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14934 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14953 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14973 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14986 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15013 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15015 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15020 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15033 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15041 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15043 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15063 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15086 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15092 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15099 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15118 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15149 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15161 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15174 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15176 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15181 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15187 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15188 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15190 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15191 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15198 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15209 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15237 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15305 | 62 | — | 0230-area.js |
| syncAreaBox | 15368 | 8 | — | 0230-area.js |
| setAreaOpen | 15378 | 11 | — | 0230-area.js |
| revToggled | 15391 | 11 | — | 0230-area.js |
| revFailed | 15410 | 6 | — | 0230-area.js |
| revLit | 15416 | 1 | — | 0230-area.js |
| revTo3d | 15417 | 25 | — | 0230-area.js |
| revHint | 15444 | 13 | — | 0230-area.js |
| revReady | 15459 | 7 | — | 0230-area.js |
| buildShapes | 15470 | 27 | — | 0230-area.js |
| buildShapes2d | 15497 | 1 | — | 0230-area.js |
| drawShape2d | 15500 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15512 | 23 | — | 0230-area.js |
| areaG | 15535 | 1 | — | 0230-area.js |
| areaTyped | 15539 | 1 | — | 0230-area.js |
| areaPairChanged | 15540 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15612 | 16 | — | 0230-area.js |
| findCrossings | 15632 | 35 | — | 0230-area.js |
| crossingsOver | 15670 | 12 | — | 0230-area.js |
| niceNumber | 15684 | 14 | — | 0230-area.js |
| short | 15698 | 1 | — | 0230-area.js |
| splitRoots | 15700 | 8 | — | 0230-area.js |
| computeArea | 15711 | 11 | — | 0230-area.js |
| areaNotDrawn | 15723 | 10 | — | 0230-area.js |
| areaKey | 15734 | 4 | — | 0230-area.js |
| showAreaMode | 15738 | 7 | — | 0230-area.js |
| setAreaMode | 15745 | 11 | — | 0230-area.js |
| revealArea | 15757 | 9 | — | 0230-area.js |
| computeAreaOnly | 15767 | 75 | — | 0230-area.js |
| seriesY | 15844 | 11 | — | 0230-area.js |
| drawArea | 15855 | 88 | — | 0230-area.js |
| fmtK | 15944 | 5 | — | 0230-area.js |
| revState | 15950 | 4 | — | 0230-area.js |
| revUndoable | 15954 | 12 | — | 0230-area.js |
| revRestore | 15966 | 7 | — | 0230-area.js |
| revOpen | 15974 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15993 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15994 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15996 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16001 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16013 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16016 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16031 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16065 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16072 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16080 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16101 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16111 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16115 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16170 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16172 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16310 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16337 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16420 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16566 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16598 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16611 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16627 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16628 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16630 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16642 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16655 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16662 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16666 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16677 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16883 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16900 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17065 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17083 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17086 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17110 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17130 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17137 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17162 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17175 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17241 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17354 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17389 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17402 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17432 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17454 | 1 | — | 0260-volume.js |
| shapeTo3d | 17456 | 7 | — | 0260-volume.js |
| buildVolume3d | 17463 | 143 | — | 0260-volume.js |
| volumeAuto | 17608 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17620 | 6 | — | 0260-volume.js |
| drawSphere | 17628 | 26 | — | 0260-volume.js |
| clearVolume | 17655 | 8 | — | 0260-volume.js |
| setVolumeShade | 17665 | 15 | — | 0260-volume.js |
| solidNow | 17688 | 7 | — | 0260-volume.js |
| showSolidValues | 17695 | 17 | — | 0260-volume.js |
| solidRefresh | 17713 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17718 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17725 | 30 | — | 0260-volume.js |
| volumeSetup | 17756 | 10 | — | 0260-volume.js |
| realRegion | 17776 | 10 | — | 0260-volume.js |
| findRealRegion | 17786 | 58 | — | 0260-volume.js |
| signChanges | 17845 | 9 | — | 0260-volume.js |
| polar | 17854 | 1 | — | 0260-volume.js |
| regionExpr | 17857 | 6 | — | 0260-volume.js |
| regionNumeric | 17865 | 10 | — | 0260-volume.js |
| regionDigits | 17876 | 1 | — | 0260-volume.js |
| regionExact | 17882 | 1 | — | 0260-volume.js |
| regionIntegral | 17885 | 9 | — | 0260-volume.js |
| aboutValue | 17895 | 1 | — | 0260-volume.js |
| computeVolume | 17898 | 32 | — | 0260-volume.js |
| encOffer | 17933 | 9 | — | 0260-volume.js |
| computeSurface | 17944 | 64 | — | 0260-volume.js |
| encD | 18031 | 1 | — | 0260-volume.js |
| encGrid | 18033 | 5 | — | 0260-volume.js |
| encParts | 18039 | 22 | — | 0260-volume.js |
| encEdge | 18063 | 14 | — | 0260-volume.js |
| nearSimples | 18078 | 12 | — | 0260-volume.js |
| nearSimple | 18090 | 1 | — | 0260-volume.js |
| shiftSq | 18092 | 1 | — | 0260-volume.js |
| encValues | 18094 | 1 | — | 0260-volume.js |
| encRound | 18096 | 39 | — | 0260-volume.js |
| encRect | 18137 | 33 | — | 0260-volume.js |
| encSum | 18172 | 28 | — | 0260-volume.js |
| encNumeric | 18202 | 6 | — | 0260-volume.js |
| encText | 18209 | 12 | — | 0260-volume.js |
| encExpr | 18223 | 13 | — | 0260-volume.js |
| encIntegral | 18238 | 20 | — | 0260-volume.js |
| encRegion | 18261 | 34 | — | 0260-volume.js |
| computeEnclosed | 18296 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18386 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18387 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18400 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18412 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18433 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18435 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18535 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18608 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18625 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18625 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18627 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18634 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18649 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18657 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18663 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18697 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18707 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18719 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18803 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18809 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18818 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18897 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18899 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18908 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18933 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18964 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19030 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19050 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19063 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19074 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19075 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19081 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19139 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19140 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19140 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19141 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19142 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19143 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19144 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19181 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19195 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19196 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19202 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19226 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19235 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19270 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19277 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19280 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19287 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19305 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19309 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19335 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19342 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19347 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19348 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19533 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19546 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19596 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19604 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19620 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19654 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19672 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19673 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19680 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19686 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19698 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19703 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19718 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19737 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19758 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19808 | 10 | — | 0290-3d-plot-1.js |
| labText | 19819 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19822 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19823 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19834 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19849 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19854 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19873 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19888 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19917 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19919 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19921 | 1 | — | 0290-3d-plot-1.js |
| digits | 19923 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19933 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19937 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19944 | 29 | — | 0290-3d-plot-1.js |
| digText | 19974 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19983 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19985 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19987 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19991 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20003 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20083 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20092 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20108 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20115 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20288 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20315 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20344 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20365 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20377 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20390 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20403 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20461 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20464 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20493 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20571 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20602 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20643 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20688 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20695 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20701 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20710 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20715 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20721 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20722 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20723 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20727 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20728 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20729 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20737 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20789 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20813 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20870 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20900 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20933 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20957 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20964 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21023 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21030 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21241 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21260 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21303 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21306 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21307 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21309 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21313 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21319 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21434 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21483 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21503 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21638 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21651 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21708 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21829 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21994 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22037 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22238 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22259 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22261 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22272 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22291 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22322 | 1 | — | 0310-3d-plot-3.js |
| pp | 22324 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22327 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22334 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22344 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22351 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22389 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22429 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22437 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22444 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22474 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22476 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22483 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22500 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22514 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22589 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22704 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22774 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22803 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22856 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22881 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22940 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22952 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23204 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23208 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23995 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24008 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24029 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24060 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24280 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24281 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24283 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24292 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24293 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24295 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24298 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24299 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24305 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24316 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24317 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24330 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24363 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24377 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24397 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24420 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24444 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24465 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24480 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24500 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24526 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24536 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24560 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24573 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24599 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25136 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25142 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25144 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25163 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25221 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25225 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25231 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25239 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25251 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25457 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25460 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25463 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25464 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25465 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25491 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25498 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25510 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25519 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25539 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25562 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25568 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25572 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25591 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25629 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25673 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25707 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25709 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25710 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25716 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25718 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25730 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25743 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25755 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25766 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25785 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25798 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25820 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25827 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25839 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25844 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25889 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25917 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25932 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25969 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26037 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26257 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26282 | 14 | — | 0380-user-definitions.js |
| noteNames | 26297 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26316 | 8 | — | 0380-user-definitions.js |
| noArgument | 26325 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26326 | 27 | — | 0380-user-definitions.js |
| renameDef | 26357 | 9 | — | 0380-user-definitions.js |
| defsNow | 26367 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26373 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26389 | 1 | — | 0380-user-definitions.js |
| openDefs | 26390 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26536 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26544 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26563 | 9 | — | 0390-exchange-rates.js |
| openRates | 26572 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26606 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26616 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26617 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26626 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26637 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26647 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26691 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26712 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26724 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26737 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26750 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26751 | 28 | — | 0400-history-search-selection.js |
| selKey | 26784 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26785 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26809 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26834 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26842 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26871 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26879 | 12 | — | 0400-history-search-selection.js |
| selMore | 26891 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26964 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26969 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26981 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26982 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26998 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27007 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27032 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27057 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27071 | 7 | — | 0410-memory-keys.js |
| showMemory | 27078 | 10 | — | 0410-memory-keys.js |
| memOp | 27094 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27112 | 3 | — | 0410-memory-keys.js |
| memAdd | 27117 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27183 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27188 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27205 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27215 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27221 | 5 | — | 0420-what-is-new.js |
| closeNews | 27228 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27229 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27280 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27303 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27304 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27307 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27318 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27320 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27349 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27359 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27364 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27373 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27423 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27425 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27441 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27450 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27459 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27477 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27499 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27517 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27526 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27543 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27546 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27552 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27561 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27571 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27582 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27606 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27627 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27628 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27642 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27648 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27654 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27669 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27773 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27780 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27808 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27814 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27823 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27830 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27837 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27839 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27845 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27850 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27855 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27856 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27857 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27866 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27871 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27882 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27889 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27913 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27916 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27933 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27964 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27971 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27974 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27977 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27981 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27992 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28011 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28230 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28248 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28250 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28258 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28261 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28270 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28277 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28284 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28312 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28313 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28317 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28329 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28343 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28405 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28438 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28526 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28539 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28572 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28636 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28638 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28676 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28685 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28692 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28699 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28699 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28701 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28702 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28703 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28705 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28707 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28720 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28724 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28725 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28729 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28788 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28798 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28808 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28906 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28980 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29029 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29103 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29143 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29149 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29207 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29214 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29216 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29236 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29237 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29238 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29240 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29243 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29244 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29290 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29305 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29309 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29315 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29321 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29367 | 1 | — | 0450-conversion.js |
| fuelFrom | 29368 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29371 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29390 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29392 | 5 | — | 0460-statistics-1.js |
| statNum | 29398 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29413 | 5 | — | 0460-statistics-1.js |
| statVal | 29422 | 4 | — | 0460-statistics-1.js |
| statPlain | 29434 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29445 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29457 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29469 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29482 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29489 | 4 | — | 0460-statistics-1.js |
| statMedian | 29499 | 1 | — | 0460-statistics-1.js |
| statSum | 29503 | 5 | — | 0460-statistics-1.js |
| statOne | 29509 | 17 | — | 0460-statistics-1.js |
| allSame | 29529 | 1 | — | 0460-statistics-1.js |
| statLine | 29532 | 17 | — | 0460-statistics-1.js |
| statR2 | 29551 | 10 | — | 0460-statistics-1.js |
| statModels | 29562 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29679 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29692 | 21 | — | 0460-statistics-1.js |
| slipKey | 29741 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29743 | 155 | — | 0460-statistics-1.js |
| importDecode | 29913 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29930 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29951 | 7 | — | 0460-statistics-1.js |
| importParse | 29959 | 33 | — | 0460-statistics-1.js |
| importFailText | 29992 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30003 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30018 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30093 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30117 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30123 | 2 | — | 0460-statistics-1.js |
| noteWord | 30127 | 1 | — | 0460-statistics-1.js |
| noteUses | 30129 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30143 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30817 | 9 | — | 0460-statistics-1.js |
| DISTS | 30827 | 7 | — | 0460-statistics-1.js |
| distCheck | 30836 | 7 | — | 0460-statistics-1.js |
| distPdf | 30844 | 14 | — | 0460-statistics-1.js |
| distMoments | 30879 | 7 | — | 0470-statistics-2.js |
| distRange | 30886 | 8 | — | 0470-statistics-2.js |
| distExpr | 30900 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30917 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30960 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30988 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31004 | 8 | — | 0470-statistics-2.js |
| tickNum | 31012 | 1 | — | 0470-statistics-2.js |
| binStep | 31016 | 10 | — | 0470-statistics-2.js |
| statPoly | 31027 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31048 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31050 | 1 | — | 0470-statistics-2.js |
| statsNow | 31056 | 1 | — | 0470-statistics-2.js |
| statsWith | 31063 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31075 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31098 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31112 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31854 | 5 | — | 0470-statistics-2.js |
| convertPane | 31861 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31868 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32281 | 1 | — | 0480-tools-1.js |
| toolMatches | 32282 | 6 | — | 0480-tools-1.js |
| toolTexts | 32293 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32306 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32315 | 4 | — | 0480-tools-1.js |
| toolMoment | 32324 | 1 | — | 0480-tools-1.js |
| toolCopy | 32325 | 1 | — | 0480-tools-1.js |
| toolKeep | 32326 | 1 | — | 0480-tools-1.js |
| toolMemo | 32328 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32329 | 1 | — | 0480-tools-1.js |
| itApi | 32330 | 8 | — | 0480-tools-1.js |
| loadCAD | 32339 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32345 | 4 | — | 0480-tools-1.js |
| cadApi | 32349 | 12 | — | 0480-tools-1.js |
| openCAD | 32361 | 4 | — | 0480-tools-1.js |
| pickCad | 32367 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32392 | 8 | — | 0480-tools-1.js |
| cadArrived | 32400 | 26 | — | 0480-tools-1.js |
| loadAR | 32427 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32430 | 4 | — | 0480-tools-1.js |
| arApi | 32436 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32443 | 3 | — | 0480-tools-1.js |
| loadTech | 32449 | 4 | — | 0480-tools-1.js |
| jsonOf | 32453 | 1 | — | 0480-tools-1.js |
| techApi | 32454 | 23 | — | 0480-tools-1.js |
| openTech | 32477 | 3 | — | 0480-tools-1.js |
| addToolLine | 32482 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32497 | 1 | — | 0480-tools-1.js |
| itKindOf | 32502 | 15 | — | 0480-tools-1.js |
| itWork | 32517 | 4 | — | 0480-tools-1.js |
| itPreview | 32522 | 8 | — | 0480-tools-1.js |
| itCommit | 32531 | 11 | — | 0480-tools-1.js |
| updateItBand | 32545 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32561 | 3 | — | 0480-tools-1.js |
| useTool | 32564 | 11 | — | 0480-tools-1.js |
| toolRow | 32575 | 5 | — | 0480-tools-1.js |
| openTools | 32580 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32646 | 2 | — | 0480-tools-1.js |
| PV | 32649 | 23 | — | 0480-tools-1.js |
| PHYS | 32674 | 144 | — | 0480-tools-1.js |
| sigDigits | 32819 | 8 | — | 0480-tools-1.js |
| sigRound | 32829 | 13 | — | 0480-tools-1.js |
| unitShow | 32843 | 1 | — | 0480-tools-1.js |
| supNum | 32844 | 1 | — | 0480-tools-1.js |
| unitDim | 32847 | 8 | — | 0480-tools-1.js |
| closedExpr | 32858 | 1 | — | 0480-tools-1.js |
| physValue | 32859 | 15 | — | 0480-tools-1.js |
| physParse | 32875 | 6 | — | 0480-tools-1.js |
| physSolve | 32882 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32923 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33118 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33119 | 1 | — | 0480-tools-1.js |
| prRng | 33122 | 5 | — | 0480-tools-1.js |
| prGcd | 33127 | 1 | — | 0480-tools-1.js |
| prQ | 33128 | 1 | — | 0480-tools-1.js |
| prQtext | 33129 | 1 | — | 0480-tools-1.js |
| prPoly | 33132 | 9 | — | 0480-tools-1.js |
| prMake | 33142 | 75 | — | 0480-tools-1.js |
| prSteps | 33218 | 1 | — | 0480-tools-1.js |
| prAsk | 33219 | 6 | — | 0480-tools-1.js |
| prAnswer | 33226 | 8 | — | 0480-tools-1.js |
| prParts | 33235 | 7 | — | 0480-tools-1.js |
| prJudge | 33243 | 23 | — | 0480-tools-1.js |
| prHint | 33267 | 11 | — | 0480-tools-1.js |
| prRedo | 33278 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33279 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33280 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33284 | 2 | — | 0480-tools-1.js |
| prIsIT | 33286 | 1 | — | 0480-tools-1.js |
| prSub | 33287 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33288 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33289 | 76 | — | 0480-tools-1.js |
| prAskIT | 33365 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33391 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33403 | 18 | — | 0480-tools-1.js |
| prHintIT | 33422 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33450 | 32 | — | 0480-tools-1.js |
| itGoName | 33598 | 6 | — | 0490-tools-2.js |
| itGo | 33604 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33609 | 23 | — | 0490-tools-2.js |
| openITIndex | 33632 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33646 | 13 | — | 0490-tools-2.js |
| prPrint | 33659 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33669 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33779 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33863 | 1 | — | 0490-tools-2.js |
| cardOf | 33872 | 1 | — | 0490-tools-2.js |
| levelName | 33873 | 1 | — | 0490-tools-2.js |
| openLearn | 33874 | 30 | — | 0490-tools-2.js |
| cardGraph | 33905 | 37 | — | 0490-tools-2.js |
| cardExample | 33946 | 18 | — | 0490-tools-2.js |
| cardSection | 33964 | 1 | — | 0490-tools-2.js |
| symLearned | 33981 | 1 | — | 0490-tools-2.js |
| symDictInto | 33982 | 26 | — | 0490-tools-2.js |
| symExample | 34012 | 7 | — | 0490-tools-2.js |
| symSlider | 34020 | 28 | — | 0490-tools-2.js |
| openSymCard | 34049 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34076 | 33 | — | 0490-tools-2.js |
| openCard | 34110 | 34 | — | 0490-tools-2.js |
| autoArgs | 34145 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34155 | 27 | — | 0490-tools-2.js |
| keyWhere | 34186 | 8 | — | 0490-tools-2.js |
| howShown | 34194 | 1 | — | 0490-tools-2.js |
| howGo | 34195 | 1 | — | 0490-tools-2.js |
| howRow | 34196 | 9 | — | 0490-tools-2.js |
| cardForLine | 34206 | 24 | — | 0490-tools-2.js |
| cardKeys | 34231 | 1 | — | 0490-tools-2.js |
| cardHow | 34236 | 7 | — | 0490-tools-2.js |
| lsE | 34244 | 1 | — | 0490-tools-2.js |
| lsS | 34245 | 1 | — | 0490-tools-2.js |
| ownText | 34247 | 1 | — | 0490-tools-2.js |
| lessonFill | 34258 | 10 | — | 0490-tools-2.js |
| prHow | 34270 | 1 | — | 0490-tools-2.js |
| unitSheet | 34273 | 10 | — | 0490-tools-2.js |
| newestLine | 34286 | 1 | — | 0490-tools-2.js |
| openToolId | 34287 | 1 | — | 0490-tools-2.js |
| open3dTry | 34288 | 7 | — | 0490-tools-2.js |
| needLine | 34295 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34296 | 36 | — | 0490-tools-2.js |
| openAppCard | 34332 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34351 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34356 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34364 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34376 | 8 | — | 0500-lists.js |
| openLists | 34384 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34394 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34461 | 2 | — | 0510-result-actions.js |
| copyActs | 34463 | 1 | — | 0510-result-actions.js |
| valueSheet | 34464 | 6 | — | 0510-result-actions.js |
| resultSheet | 34478 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34491 | 7 | — | 0510-result-actions.js |
| keepResult | 34505 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34679 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34887 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34927 | 1 | — | 0520-settings.js |
| updateChips | 34928 | 14 | — | 0520-settings.js |
| fitBar | 34948 | 8 | — | 0520-settings.js |
| fitEntry | 34970 | 15 | — | 0520-settings.js |
| fieldInSight | 34986 | 6 | — | 0520-settings.js |
| newScreen | 34996 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35006 | 10 | — | 0520-settings.js |
| precisionOther | 35017 | 6 | — | 0520-settings.js |
| precisionSheet | 35023 | 8 | — | 0520-settings.js |
| cycle | 35031 | 7 | — | 0520-settings.js |
| quickNow | 35045 | 1 | — | 0520-settings.js |
| quickSheet | 35046 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35068 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35090 | 5 | — | 0530-about.js |
| shareApp | 35096 | 6 | — | 0530-about.js |
| sendFeedback | 35104 | 9 | — | 0530-about.js |
| openAbout | 35113 | 51 | — | 0530-about.js |
| loadLicenses | 35165 | 10 | — | 0530-about.js |
| openLicenses | 35175 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35205 | 1 | — | 0540-pro.js |
| proPrompt | 35211 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35248 | 5 | — | 0540-pro.js |
| openTerms | 35256 | 1 | — | 0540-pro.js |
| cautionLine | 35262 | 4 | — | 0540-pro.js |
| joinSentences | 35267 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35272 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35284 | 1 | — | 0540-pro.js |
| PRO_LINE | 35286 | 24 | — | 0540-pro.js |
| PRO_INFO | 35311 | 32 | — | 0540-pro.js |
| proFeatures | 35347 | 7 | — | 0540-pro.js |
| proIco | 35377 | 6 | — | 0540-pro.js |
| freeFeatures | 35384 | 6 | — | 0540-pro.js |
| openPro | 35390 | 7 | — | 0540-pro.js |
| proStrip | 35401 | 18 | — | 0540-pro.js |
| fillPro | 35419 | 78 | — | 0540-pro.js |
| buyPro | 35497 | 4 | — | 0540-pro.js |
| restorePro | 35501 | 5 | — | 0540-pro.js |
| proChanged | 35507 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35523 | 30 | — | 0550-export.js |
| plainNumber | 35558 | 4 | — | 0550-export.js |
| clearHistImport | 35570 | 4 | histImport | 0550-export.js |
| importHistory | 35574 | 6 | histImport | 0550-export.js |
| csvContext | 35595 | 6 | — | 0550-export.js |
| readContext | 35601 | 13 | — | 0550-export.js |
| mapSnapshot | 35614 | 1 | — | 0550-export.js |
| fitFormOk | 35619 | 1 | — | 0550-export.js |
| histArith | 35620 | 1 | — | 0550-export.js |
| histValueOk | 35621 | 1 | — | 0550-export.js |
| saysExact | 35624 | 1 | — | 0550-export.js |
| keptValueOk | 35625 | 1 | — | 0550-export.js |
| histDec | 35633 | 1 | — | 0550-export.js |
| histKindCell | 35641 | 1 | — | 0550-export.js |
| histValueCell | 35649 | 1 | — | 0550-export.js |
| histSolFits | 35652 | 9 | — | 0550-export.js |
| histValueFits | 35664 | 21 | — | 0550-export.js |
| histToolFromFile | 35689 | 15 | — | 0550-export.js |
| exprForm | 35708 | 1 | — | 0550-export.js |
| histKeyExpr | 35709 | 1 | — | 0550-export.js |
| histFromComma | 35711 | 7 | — | 0550-export.js |
| histFromFile | 35722 | 6 | — | 0550-export.js |
| histExprFromFile | 35731 | 4 | — | 0550-export.js |
| histMinute | 35737 | 1 | — | 0550-export.js |
| histFileSame | 35750 | 23 | — | 0550-export.js |
| histAnswerKey | 35776 | 6 | — | 0550-export.js |
| histSameLine | 35785 | 2 | — | 0550-export.js |
| renumberRead | 35791 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35806 | 6 | — | 0550-export.js |
| parseHistoryFile | 35813 | 94 | — | 0550-export.js |
| histCsvKey | 35932 | 1 | — | 0550-export.js |
| readHistoryFile | 35941 | 85 | histPinned | 0550-export.js |
| historyFileText | 36030 | 1 | — | 0550-export.js |
| exportHistory | 36033 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36064 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36069 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36077 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36087 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36093 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36102 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36120 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36150 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36173 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36180 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36215 | 7 | — | 0570-back-pause.js |
| resetKeys | 36226 | 5 | — | 0570-back-pause.js |
| resetSheet | 36231 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36256 | 12 | — | 0570-back-pause.js |
| undoReady | 36270 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36274 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36276 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36279 | 7 | — | 0570-back-pause.js |
| resetAll | 36286 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36316 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36325 | 23 | — | 0570-back-pause.js |
| defsOf | 36348 | 1 | — | 0570-back-pause.js |
| namesGone | 36350 | 10 | — | 0570-back-pause.js |
| putBackLater | 36363 | 7 | — | 0570-back-pause.js |
| lostSheet | 36372 | 10 | — | 0570-back-pause.js |
| resetUndo | 36382 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36443 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36452 | 4 | — | 0570-back-pause.js |
| plainObj | 36456 | 1 | — | 0570-back-pause.js |
| keptInner | 36458 | 1 | — | 0570-back-pause.js |
| nameOk | 36460 | 1 | — | 0570-back-pause.js |
| textOk | 36461 | 1 | — | 0570-back-pause.js |
| defVarOk | 36462 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36463 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36466 | 2 | — | 0570-back-pause.js |
| backupValue | 36469 | 57 | — | 0570-back-pause.js |
| backupCheck | 36529 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36578 | 4 | — | 0570-back-pause.js |
| utf8Size | 36603 | 10 | — | 0570-back-pause.js |
| megabytes | 36613 | 1 | — | 0570-back-pause.js |
| groupedInt | 36614 | 1 | — | 0570-back-pause.js |
| backupOver | 36616 | 35 | — | 0570-back-pause.js |
| backupData | 36652 | 24 | — | 0570-back-pause.js |
| backupExport | 36676 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36713 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36727 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36745 | 13 | — | 0570-back-pause.js |
| backupArrived | 36759 | 7 | — | 0570-back-pause.js |
| backupSheet | 36767 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36797 | 1 | — | 0570-back-pause.js |
| defineEach | 36799 | 13 | — | 0570-back-pause.js |
| backupApply | 36812 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36863 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36864 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36897 | 3 | — | 0580-boot.js |
| activeSkin | 36900 | 1 | — | 0580-boot.js |
| skinFace | 36902 | 6 | — | 0580-boot.js |
| openSettingAt | 36909 | 8 | — | 0580-boot.js |
| openThemes | 36918 | 5 | — | 0580-boot.js |
| closeSkinTip | 36928 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36929 | 21 | skinTip | 0580-boot.js |
| tellBars | 36953 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36963 | 7 | — | 0580-boot.js |
| addKeyHint | 36971 | 4 | — | 0580-boot.js |
| syncKeyHints | 36975 | 6 | — | 0580-boot.js |
| fitKeyHints | 36983 | 13 | — | 0580-boot.js |
| applyTheme | 36997 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37028 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37052 | 20 | — | 0580-boot.js |
| chooseLanguage | 37075 | 5 | — | 0580-boot.js |
| langAutoLabel | 37081 | 5 | — | 0580-boot.js |
| langAutoNote | 37086 | 1 | — | 0580-boot.js |
| setLanguage | 37087 | 25 | — | 0580-boot.js |
| boot | 37136 | 29 | — | 0580-boot.js |
| startupMark | 37170 | 8 | — | 0580-boot.js |
| startEngine | 37178 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
