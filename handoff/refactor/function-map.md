# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,445、ページの関数の一番上の関数 1,673、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23403 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31332 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30363 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24795 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5381 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23147 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26233 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32088 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28231 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13943 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34895 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16870 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25447 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22232 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9232 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33140 | 187 | tools | 0480-tools-1.js |
| build3d | 19541 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21225 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20310 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17093 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22024 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11642 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29963 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26586 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32889 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16613 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17656 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4839 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16365 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14645 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11810 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2817 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28465 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10973 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2320 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 26758 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8349 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2782 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26887 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30236 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 8 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12756 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37073 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5330 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5330 | 3 | 2 | commit, commitWork |
| skinTip | 37138 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5330 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12195 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12756 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35777 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3495 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2364 | 6 | 1 | foldKeys |
| dualKeys | 2320 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2275 | 4 | 1 | buildKeypad |
| digitsSeen | 27669 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35291 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2492 | 2 | 1 | progBand |
| rpnEl | 2692 | 2 | 1 | rpnPaint |
| previewTimer | 3495 | 2 | 1 | exprChanged |
| busyTimer | 5330 | 2 | 1 | commitWork |
| flashTimer | 5672 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 809 | 1 | 1 | applyTextSize |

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
| makeKey | 2136 | 46 | — | 0080-elements-1.js |
| bindPress | 2185 | 25 | — | 0080-elements-1.js |
| openVarPop | 2213 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2225 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2231 | 1 | — | 0080-elements-1.js |
| symPage | 2235 | 23 | — | 0080-elements-1.js |
| symFields | 2259 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2276 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2322 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2345 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2346 | 12 | — | 0080-elements-1.js |
| foldKeys | 2365 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2381 | 35 | — | 0080-elements-1.js |
| setPage | 2416 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2429 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2442 | 9 | — | 0080-elements-1.js |
| progOn | 2462 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2463 | 4 | — | 0080-elements-1.js |
| progType | 2468 | 7 | — | 0080-elements-1.js |
| progInt | 2476 | 5 | — | 0080-elements-1.js |
| progParts | 2481 | 11 | — | 0080-elements-1.js |
| progBand | 2493 | 10 | progEl | 0080-elements-1.js |
| progSave | 2503 | 1 | — | 0080-elements-1.js |
| rpnClean | 2519 | 10 | — | 0080-elements-1.js |
| rpnItem | 2530 | 8 | — | 0080-elements-1.js |
| rpnLine | 2539 | 1 | — | 0080-elements-1.js |
| rpnFill | 2541 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2548 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2555 | 1 | — | 0080-elements-1.js |
| rpnSave | 2557 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2558 | 1 | — | 0080-elements-1.js |
| rpnKey | 2562 | 7 | — | 0080-elements-1.js |
| rpnArg | 2572 | 14 | — | 0080-elements-1.js |
| rpnWork | 2589 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2599 | 1 | — | 0080-elements-1.js |
| rpnTake | 2600 | 16 | — | 0080-elements-1.js |
| rpnOp | 2616 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2641 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2652 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2663 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2669 | 7 | — | 0080-elements-1.js |
| rpnShown | 2680 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2693 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2722 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2725 | 6 | — | 0080-elements-1.js |
| progRefresh | 2732 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2737 | 37 | — | 0080-elements-1.js |
| offerUndo | 2783 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2788 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2806 | 8 | — | 0080-elements-1.js |
| nfOpts | 2818 | 1 | — | 0080-elements-1.js |
| tgt | 2822 | 1 | — | 0080-elements-1.js |
| boxed | 2822 | 1 | — | 0080-elements-1.js |
| targetChanged | 2823 | 1 | — | 0080-elements-1.js |
| boxSelected | 2825 | 1 | — | 0080-elements-1.js |
| insert | 2828 | 34 | — | 0080-elements-1.js |
| naturalKey | 2867 | 17 | — | 0080-elements-1.js |
| naturalMove | 2886 | 11 | — | 0080-elements-1.js |
| mlOn | 2905 | 1 | — | 0080-elements-1.js |
| mlSetup | 2916 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2947 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2949 | 1 | — | 0080-elements-1.js |
| mlFromField | 2953 | 22 | — | 0080-elements-1.js |
| mlPlain | 2975 | 5 | — | 0080-elements-1.js |
| mlChanged | 2982 | 9 | — | 0080-elements-1.js |
| mlText | 2991 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2992 | 2 | — | 0080-elements-1.js |
| mlWords | 2995 | 5 | — | 0080-elements-1.js |
| mlInsert | 3001 | 14 | — | 0080-elements-1.js |
| mlAction | 3016 | 8 | — | 0080-elements-1.js |
| action | 3024 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3114 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3233 | 14 | — | 0080-elements-1.js |
| autosize | 3247 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3269 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3276 | 15 | — | 0080-elements-1.js |
| revealX | 3291 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3314 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3356 | 1 | — | 0086-key-modes.js |
| kmParen | 3358 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3364 | 5 | — | 0086-key-modes.js |
| kmBuild | 3369 | 12 | — | 0086-key-modes.js |
| kmTitle | 3381 | 1 | — | 0086-key-modes.js |
| kmChoose | 3382 | 5 | — | 0086-key-modes.js |
| kmSet | 3387 | 4 | — | 0086-key-modes.js |
| kmSync | 3392 | 22 | — | 0086-key-modes.js |
| kmLeave | 3415 | 1 | — | 0086-key-modes.js |
| focusExpr | 3416 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3429 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3448 | 9 | — | 0090-elements-2.js |
| givenExpr | 3464 | 21 | — | 0090-elements-2.js |
| normalizeField | 3485 | 7 | — | 0090-elements-2.js |
| noteField | 3502 | 9 | — | 0090-elements-2.js |
| stepField | 3511 | 13 | — | 0090-elements-2.js |
| syncTyping | 3526 | 1 | — | 0090-elements-2.js |
| exprChanged | 3527 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3548 | 1 | — | 0090-elements-2.js |
| asRead | 3549 | 1 | — | 0090-elements-2.js |
| treeProblem | 3551 | 17 | — | 0090-elements-2.js |
| isOpen | 3569 | 1 | — | 0090-elements-2.js |
| updateMathView | 3573 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3606 | 9 | — | 0090-elements-2.js |
| mathMarks | 3618 | 9 | — | 0090-elements-2.js |
| naturalSource | 3631 | 8 | — | 0090-elements-2.js |
| revealAt | 3639 | 10 | — | 0090-elements-2.js |
| revealIn | 3650 | 5 | — | 0090-elements-2.js |
| inputNotes | 3687 | 75 | — | 0090-elements-2.js |
| withNotes | 3764 | 10 | — | 0090-elements-2.js |
| previewFor | 3776 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3801 | 9 | — | 0090-elements-2.js |
| previewRefs | 3813 | 9 | — | 0090-elements-2.js |
| runPreview | 3822 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3859 | 16 | — | 0090-elements-2.js |
| shownText | 3876 | 6 | — | 0090-elements-2.js |
| displayResult | 3882 | 6 | — | 0090-elements-2.js |
| copyResultText | 3890 | 5 | — | 0090-elements-2.js |
| latexOf | 3898 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3932 | 20 | — | 0090-elements-2.js |
| ungroupText | 3954 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3960 | 4 | — | 0090-elements-2.js |
| resultText | 3964 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3975 | 40 | — | 0090-elements-2.js |
| supText | 4028 | 1 | — | 0090-elements-2.js |
| topApprox | 4030 | 13 | — | 0090-elements-2.js |
| resultLines | 4044 | 7 | — | 0090-elements-2.js |
| hasUnits | 4052 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4058 | 7 | — | 0090-elements-2.js |
| numberNodes | 4068 | 41 | — | 0090-elements-2.js |
| plainInto | 4110 | 14 | — | 0090-elements-2.js |
| groupText | 4130 | 14 | — | 0090-elements-2.js |
| mathWords | 4148 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4212 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4243 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4280 | 7 | — | 0090-elements-2.js |
| showResult | 4287 | 20 | — | 0090-elements-2.js |
| showReply | 4307 | 1 | — | 0090-elements-2.js |
| fitLines | 4310 | 33 | — | 0090-elements-2.js |
| isMathWord | 4346 | 1 | — | 0090-elements-2.js |
| mathResult | 4349 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4560 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4561 | 6 | — | 0090-elements-2.js |
| kindText | 4599 | 7 | — | 0090-elements-2.js |
| localMessage | 4608 | 15 | — | 0090-elements-2.js |
| sayable | 4631 | 1 | — | 0090-elements-2.js |
| POLE | 4632 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4633 | 1 | — | 0090-elements-2.js |
| typedCall | 4635 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4639 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4650 | 1 | — | 0100-giac-1.js |
| casKind | 4654 | 4 | — | 0100-giac-1.js |
| lateReply | 4658 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4660 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4671 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4672 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4682 | 7 | — | 0100-giac-1.js |
| casHint | 4690 | 13 | — | 0100-giac-1.js |
| casLoad | 4706 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4710 | 9 | — | 0100-giac-1.js |
| casFailText | 4721 | 1 | — | 0100-giac-1.js |
| casPlain | 4728 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4729 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4734 | 6 | — | 0100-giac-1.js |
| casChecks | 4743 | 1 | — | 0100-giac-1.js |
| casSame | 4744 | 1 | — | 0100-giac-1.js |
| casClose | 4744 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4745 | 1 | — | 0100-giac-1.js |
| casCheck | 4745 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4752 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4782 | 21 | — | 0100-giac-1.js |
| casAngled | 4808 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4814 | 12 | — | 0100-giac-1.js |
| casSigned | 4829 | 9 | — | 0100-giac-1.js |
| casTry | 4839 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4985 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5008 | 64 | — | 0100-giac-1.js |
| whyNone | 5073 | 6 | — | 0100-giac-1.js |
| topArgs | 5080 | 10 | — | 0100-giac-1.js |
| orderNote | 5092 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5095 | 1 | — | 0100-giac-1.js |
| engineForm | 5096 | 1 | — | 0100-giac-1.js |
| exactAgain | 5107 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5118 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5156 | 15 | — | 0100-giac-1.js |
| quantityName | 5171 | 1 | — | 0100-giac-1.js |
| dimText | 5173 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5185 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5190 | 25 | — | 0100-giac-1.js |
| showPreview | 5223 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5235 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5236 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5237 | 36 | — | 0100-giac-1.js |
| inchHint | 5276 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5287 | 1 | — | 0100-giac-1.js |
| symbolNote | 5290 | 21 | — | 0100-giac-1.js |
| inchNote | 5311 | 11 | — | 0100-giac-1.js |
| cutMessage | 5323 | 6 | — | 0100-giac-1.js |
| later | 5343 | 1 | — | 0100-giac-1.js |
| commit | 5358 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5378 | 3 | — | 0100-giac-1.js |
| commitWork | 5381 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5666 | 1 | — | 0100-giac-1.js |
| keptStale | 5667 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5669 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5673 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5682 | 12 | — | 0100-giac-1.js |
| keepLine | 5694 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5735 | 20 | — | 0100-giac-1.js |
| releaseKept | 5757 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5789 | 1 | — | 0100-giac-1.js |
| keptCut | 5796 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5847 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5872 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5882 | 16 | — | 0100-giac-1.js |
| definitionMade | 5898 | 24 | — | 0100-giac-1.js |
| setInput | 5922 | 12 | — | 0100-giac-1.js |
| hasAns | 5940 | 1 | — | 0110-giac-2.js |
| ansResolved | 5941 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5962 | 7 | — | 0110-giac-2.js |
| announce | 5994 | 7 | — | 0110-giac-2.js |
| formBoxes | 6027 | 1 | — | 0110-giac-2.js |
| cfRow | 6029 | 1 | — | 0110-giac-2.js |
| cfCol | 6030 | 1 | — | 0110-giac-2.js |
| cfOp | 6031 | 1 | — | 0110-giac-2.js |
| cfBig | 6032 | 1 | — | 0110-giac-2.js |
| cfT | 6033 | 1 | — | 0110-giac-2.js |
| cfLbl | 6034 | 1 | — | 0110-giac-2.js |
| textWidth | 6134 | 1 | — | 0110-giac-2.js |
| cfTeX | 6136 | 1 | — | 0110-giac-2.js |
| renderTeX | 6137 | 4 | — | 0110-giac-2.js |
| scanBox | 6145 | 11 | — | 0110-giac-2.js |
| boxText | 6157 | 5 | — | 0110-giac-2.js |
| asUnknown | 6165 | 5 | — | 0110-giac-2.js |
| formUnknown | 6173 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6175 | 9 | — | 0110-giac-2.js |
| formVar | 6185 | 5 | — | 0110-giac-2.js |
| formValue | 6190 | 10 | — | 0110-giac-2.js |
| eqNames | 6201 | 4 | — | 0110-giac-2.js |
| countEq | 6205 | 1 | — | 0110-giac-2.js |
| formProblems | 6207 | 36 | — | 0110-giac-2.js |
| formMissing | 6244 | 9 | — | 0110-giac-2.js |
| openForm | 6254 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6377 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6439 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6463 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6513 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6517 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6552 | 7 | — | 0110-giac-2.js |
| showCellPos | 6559 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6564 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6593 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6603 | 1 | — | 0110-giac-2.js |
| buildEquations | 6604 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6638 | 2 | — | 0110-giac-2.js |
| removeEquation | 6640 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6651 | 6 | — | 0110-giac-2.js |
| eqSide | 6658 | 5 | — | 0110-giac-2.js |
| solveExpr | 6663 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6677 | 4 | — | 0110-giac-2.js |
| closeForm | 6681 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6693 | 4 | — | 0110-giac-2.js |
| focusBox | 6700 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6709 | 11 | — | 0110-giac-2.js |
| formEnter | 6723 | 17 | — | 0110-giac-2.js |
| formChanged | 6740 | 68 | — | 0110-giac-2.js |
| revealResult | 6812 | 14 | — | 0110-giac-2.js |
| formInsert | 6827 | 17 | — | 0110-giac-2.js |
| formCalculate | 6844 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6877 | 8 | — | 0110-giac-2.js |
| formRestore | 6885 | 8 | — | 0110-giac-2.js |
| formRemember | 6894 | 19 | — | 0110-giac-2.js |
| keepDraft | 6916 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6921 | 5 | — | 0110-giac-2.js |
| formStep | 6927 | 14 | — | 0110-giac-2.js |
| formClear | 6941 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6952 | 23 | — | 0110-giac-2.js |
| matrixCells | 6976 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6986 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6999 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7016 | 11 | — | 0110-giac-2.js |
| pasteValue | 7029 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7037 | 10 | — | 0110-giac-2.js |
| pastedValues | 7048 | 12 | — | 0110-giac-2.js |
| pasteText | 7062 | 6 | — | 0110-giac-2.js |
| clipApi | 7071 | 1 | — | 0110-giac-2.js |
| clipShow | 7074 | 4 | — | 0110-giac-2.js |
| clipLook | 7078 | 8 | — | 0110-giac-2.js |
| clipPaste | 7086 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7099 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7166 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7175 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7204 | 27 | — | 0110-giac-2.js |
| parseBlock | 7231 | 17 | — | 0110-giac-2.js |
| formPaste | 7248 | 42 | — | 0110-giac-2.js |
| splitTop | 7292 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7303 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7346 | 9 | — | 0110-giac-2.js |
| hasX | 7361 | 1 | — | 0110-giac-2.js |
| r6 | 7362 | 1 | — | 0110-giac-2.js |
| eqVars | 7363 | 4 | — | 0110-giac-2.js |
| formGraphable | 7367 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7387 | 12 | — | 0110-giac-2.js |
| around | 7399 | 1 | — | 0110-giac-2.js |
| pairText | 7400 | 1 | — | 0110-giac-2.js |
| formGraph | 7401 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7485 | 11 | — | 0120-giac-3.js |
| plotSystem | 7497 | 15 | — | 0120-giac-3.js |
| matrixRows | 7523 | 15 | — | 0120-giac-3.js |
| graphRoute | 7538 | 39 | — | 0120-giac-3.js |
| graphOf | 7577 | 23 | — | 0120-giac-3.js |
| graphLabel | 7601 | 2 | — | 0120-giac-3.js |
| plottable | 7608 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7617 | 1 | — | 0120-giac-3.js |
| beforeClose | 7619 | 4 | — | 0120-giac-3.js |
| selectBox | 7625 | 17 | — | 0120-giac-3.js |
| firstPart | 7644 | 1 | — | 0120-giac-3.js |
| referenceParts | 7658 | 1 | — | 0120-giac-3.js |
| referenceText | 7659 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7660 | 1 | — | 0120-giac-3.js |
| lineRefs | 7662 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7663 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7690 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7711 | 22 | — | 0120-giac-3.js |
| putAns | 7737 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7748 | 1 | — | 0120-giac-3.js |
| isOwnName | 7759 | 1 | — | 0120-giac-3.js |
| ansApart | 7760 | 1 | — | 0120-giac-3.js |
| ansFixed | 7761 | 12 | — | 0120-giac-3.js |
| ansNot | 7773 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7787 | 1 | — | 0120-giac-3.js |
| hasConstant | 7818 | 4 | — | 0120-giac-3.js |
| rowValue | 7823 | 9 | — | 0120-giac-3.js |
| insertText | 7835 | 1 | — | 0120-giac-3.js |
| wrapValue | 7836 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7839 | 7 | — | 0120-giac-3.js |
| roundHowText | 7847 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7853 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7859 | 1 | — | 0120-giac-3.js |
| sureZeros | 7864 | 5 | — | 0120-giac-3.js |
| farFrom | 7870 | 8 | — | 0120-giac-3.js |
| halfUlp | 7879 | 1 | — | 0120-giac-3.js |
| keptValue | 7887 | 8 | — | 0120-giac-3.js |
| applyUnc | 7897 | 1 | — | 0120-giac-3.js |
| settlePM | 7902 | 1 | — | 0120-giac-3.js |
| settleUnc | 7907 | 23 | — | 0120-giac-3.js |
| pmRight | 7947 | 1 | — | 0120-giac-3.js |
| lossKind | 7948 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7963 | 1 | — | 0120-giac-3.js |
| lossFound | 7967 | 18 | — | 0120-giac-3.js |
| settleLoss | 7987 | 35 | — | 0120-giac-3.js |
| lossPreview | 8024 | 6 | — | 0120-giac-3.js |
| decParts | 8032 | 1 | — | 0120-giac-3.js |
| sigDigits | 8034 | 1 | — | 0120-giac-3.js |
| roundSig | 8036 | 1 | — | 0120-giac-3.js |
| decAgree | 8038 | 1 | — | 0120-giac-3.js |
| curPrecision | 8040 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8044 | 1 | — | 0120-giac-3.js |
| ansBack | 8060 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8078 | 1 | — | 0120-giac-3.js |
| bigGet | 8084 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8087 | 1 | — | 0120-giac-3.js |
| bigTried | 8088 | 1 | — | 0120-giac-3.js |
| hpGet | 8089 | 1 | — | 0120-giac-3.js |
| selUnc | 8093 | 5 | — | 0120-giac-3.js |
| lineUsable | 8099 | 1 | — | 0120-giac-3.js |
| refApprox | 8101 | 7 | — | 0120-giac-3.js |
| refineRefs | 8112 | 36 | — | 0120-giac-3.js |
| askExact | 8154 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8162 | 10 | — | 0120-giac-3.js |
| knowSure | 8174 | 26 | — | 0120-giac-3.js |
| sureRefs | 8201 | 6 | — | 0120-giac-3.js |
| lineAgain | 8212 | 1 | — | 0120-giac-3.js |
| ungrouped | 8213 | 1 | — | 0120-giac-3.js |
| bigExact | 8214 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8255 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8267 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8273 | 4 | — | 0120-giac-3.js |
| insertResult | 8278 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8316 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8325 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8327 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8333 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8334 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8342 | 1 | — | 0120-giac-3.js |
| renderHistory | 8350 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8389 | 4 | — | 0120-giac-3.js |
| drawOlder | 8393 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8408 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8412 | 12 | — | 0120-giac-3.js |
| historyItem | 8425 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8488 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8514 | 16 | — | 0120-giac-3.js |
| oneItems | 8537 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8538 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8539 | 11 | — | 0120-giac-3.js |
| oneLines | 8550 | 14 | — | 0120-giac-3.js |
| edgeFade | 8566 | 6 | — | 0120-giac-3.js |
| fadeSel | 8576 | 1 | — | 0120-giac-3.js |
| fadesIn | 8577 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8590 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8602 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8633 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8685 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8686 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8694 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8729 | 1 | — | 0120-giac-3.js |
| historyMenu | 8730 | 93 | — | 0120-giac-3.js |
| functionOfX | 8826 | 8 | — | 0120-giac-3.js |
| outerParens | 8835 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8854 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8913 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8923 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8933 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8946 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8950 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8962 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8964 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8977 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8980 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9000 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9006 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9007 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9014 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9044 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9045 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9049 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9067 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9185 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9232 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9423 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9485 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9520 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9541 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10655 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10669 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10672 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10678 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10679 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10696 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10700 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10701 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10713 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10723 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10785 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10825 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10957 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10999 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11006 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11007 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11019 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11020 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11021 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11022 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11028 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11054 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11065 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11079 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11145 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11187 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11196 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11205 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11214 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11224 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11240 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11249 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11265 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11270 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11282 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11283 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11285 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11288 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11294 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11307 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11308 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11310 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11317 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11335 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11346 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11351 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11365 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11381 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11388 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11396 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11397 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11446 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11448 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11492 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11510 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11518 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11539 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11540 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11553 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11569 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11603 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11617 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11624 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11625 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11637 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11642 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11802 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11812 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11830 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11839 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11860 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11866 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11887 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11893 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11903 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11918 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11950 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11955 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11994 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12024 | 4 | — | 0150-a-line-of-the.js |
| layers | 12028 | 17 | — | 0150-a-line-of-the.js |
| panel | 12047 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12092 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12167 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12175 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12196 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12201 | 14 | — | 0160-examples.js |
| runStarter | 12215 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12225 | 1 | — | 0160-examples.js |
| useExample | 12367 | 5 | — | 0160-examples.js |
| openExamples | 12372 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12406 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12446 | 7 | — | 0170-catalogs.js |
| catName | 12490 | 1 | — | 0170-catalogs.js |
| openCatalog | 12609 | 68 | — | 0170-catalogs.js |
| localName | 12682 | 6 | — | 0170-catalogs.js |
| catalogRow | 12688 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12729 | 11 | — | 0170-catalogs.js |
| useItem | 12740 | 5 | — | 0170-catalogs.js |
| unitText | 12782 | 5 | — | 0170-catalogs.js |
| loadSugData | 12787 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12794 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12822 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12838 | 15 | — | 0170-catalogs.js |
| unitsIn | 12855 | 14 | — | 0170-catalogs.js |
| unitNote | 12869 | 1 | — | 0170-catalogs.js |
| conversionChips | 12904 | 13 | — | 0170-catalogs.js |
| nameChips | 12919 | 40 | — | 0170-catalogs.js |
| unitCategory | 12960 | 4 | — | 0170-catalogs.js |
| showSuggest | 12964 | 11 | — | 0170-catalogs.js |
| applySuggest | 12976 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13003 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13045 | 62 | — | 0170-catalogs.js |
| argContext | 13113 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13131 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13168 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13200 | 1 | — | 0180-plot.js |
| topParts | 13202 | 12 | — | 0180-plot.js |
| topEquals | 13215 | 9 | — | 0180-plot.js |
| polarText | 13225 | 1 | — | 0180-plot.js |
| lineItems | 13227 | 28 | — | 0180-plot.js |
| equal2dKey | 13259 | 1 | — | 0180-plot.js |
| equal2dFor | 13260 | 9 | — | 0180-plot.js |
| plotItems | 13269 | 7 | — | 0180-plot.js |
| itemDefines | 13279 | 1 | — | 0180-plot.js |
| boxKind | 13294 | 1 | — | 0180-plot.js |
| tRange | 13296 | 1 | — | 0180-plot.js |
| sampleCurve | 13298 | 27 | — | 0180-plot.js |
| marchCells | 13327 | 48 | — | 0180-plot.js |
| gridAxis | 13375 | 1 | — | 0180-plot.js |
| computeImplicit | 13377 | 50 | — | 0180-plot.js |
| implicitWindow | 13428 | 8 | — | 0180-plot.js |
| shownExpr | 13439 | 1 | — | 0180-plot.js |
| setItems | 13440 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13480 | 1 | — | 0190-sliders.js |
| sliderLetters | 13482 | 10 | — | 0190-sliders.js |
| withSliders | 13493 | 4 | — | 0190-sliders.js |
| sliderOf | 13500 | 9 | — | 0190-sliders.js |
| sliderSet | 13509 | 5 | — | 0190-sliders.js |
| sliderValues | 13514 | 5 | — | 0190-sliders.js |
| sliderShown | 13519 | 1 | — | 0190-sliders.js |
| sliderBox | 13522 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13650 | 22 | — | 0190-sliders.js |
| sliderGif | 13674 | 39 | — | 0190-sliders.js |
| frameWithBand | 13714 | 12 | — | 0190-sliders.js |
| closedCurve | 13728 | 6 | — | 0190-sliders.js |
| selfCrossings | 13740 | 35 | — | 0190-sliders.js |
| crossesItself | 13775 | 38 | — | 0190-sliders.js |
| overlapShare | 13816 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13852 | 1 | — | 0190-sliders.js |
| curveValue | 13853 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13869 | 23 | — | 0190-sliders.js |
| computeCurves | 13892 | 12 | — | 0190-sliders.js |
| curvesBox | 13905 | 8 | — | 0190-sliders.js |
| drawCurves | 13913 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13933 | 10 | — | 0190-sliders.js |
| openPlot | 13943 | 211 | — | 0190-sliders.js |
| openPlotWith | 14162 | 30 | — | 0190-sliders.js |
| askEngine | 14197 | 4 | — | 0190-sliders.js |
| askNumber | 14206 | 4 | — | 0190-sliders.js |
| askText | 14212 | 1 | — | 0190-sliders.js |
| withoutC | 14216 | 8 | — | 0190-sliders.js |
| applyPending | 14225 | 45 | — | 0190-sliders.js |
| compute | 14270 | 98 | — | 0190-sliders.js |
| autoView | 14368 | 50 | — | 0190-sliders.js |
| ctlRoom | 14419 | 4 | — | 0190-sliders.js |
| withoutRoom | 14424 | 5 | — | 0190-sliders.js |
| gifRoom | 14430 | 5 | — | 0190-sliders.js |
| niceStep | 14435 | 6 | — | 0190-sliders.js |
| fmt | 14442 | 7 | — | 0190-sliders.js |
| gridValues | 14451 | 8 | — | 0190-sliders.js |
| viewOk | 14460 | 4 | — | 0190-sliders.js |
| draw | 14464 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14575 | 27 | — | 0190-sliders.js |
| shortValue | 14604 | 10 | — | 0190-sliders.js |
| zoom | 14614 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14645 | 134 | — | 0190-sliders.js |
| showPoint | 14779 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14805 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14853 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14854 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14859 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14875 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14879 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14880 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14895 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14924 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14934 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14955 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15007 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15011 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15014 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15018 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15029 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15040 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15050 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15076 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15092 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15113 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15120 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15127 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15146 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15164 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15166 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15179 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15208 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15213 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15226 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15234 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15236 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15256 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15279 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15285 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15292 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15311 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15342 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15354 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15367 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15369 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15374 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15380 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15381 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15383 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15384 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15391 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15402 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15430 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15498 | 62 | — | 0230-area.js |
| syncAreaBox | 15561 | 8 | — | 0230-area.js |
| setAreaOpen | 15571 | 11 | — | 0230-area.js |
| revToggled | 15584 | 11 | — | 0230-area.js |
| revFailed | 15603 | 6 | — | 0230-area.js |
| revLit | 15609 | 1 | — | 0230-area.js |
| revTo3d | 15610 | 25 | — | 0230-area.js |
| revHint | 15637 | 13 | — | 0230-area.js |
| revReady | 15652 | 7 | — | 0230-area.js |
| buildShapes | 15663 | 27 | — | 0230-area.js |
| buildShapes2d | 15690 | 1 | — | 0230-area.js |
| drawShape2d | 15693 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15705 | 23 | — | 0230-area.js |
| areaG | 15728 | 1 | — | 0230-area.js |
| areaTyped | 15732 | 1 | — | 0230-area.js |
| areaPairChanged | 15733 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15805 | 16 | — | 0230-area.js |
| findCrossings | 15825 | 35 | — | 0230-area.js |
| crossingsOver | 15863 | 12 | — | 0230-area.js |
| niceNumber | 15877 | 14 | — | 0230-area.js |
| short | 15891 | 1 | — | 0230-area.js |
| splitRoots | 15893 | 8 | — | 0230-area.js |
| computeArea | 15904 | 11 | — | 0230-area.js |
| areaNotDrawn | 15916 | 10 | — | 0230-area.js |
| areaKey | 15927 | 4 | — | 0230-area.js |
| showAreaMode | 15931 | 7 | — | 0230-area.js |
| setAreaMode | 15938 | 11 | — | 0230-area.js |
| revealArea | 15950 | 9 | — | 0230-area.js |
| computeAreaOnly | 15960 | 75 | — | 0230-area.js |
| seriesY | 16037 | 11 | — | 0230-area.js |
| drawArea | 16048 | 88 | — | 0230-area.js |
| fmtK | 16137 | 5 | — | 0230-area.js |
| revState | 16143 | 4 | — | 0230-area.js |
| revUndoable | 16147 | 12 | — | 0230-area.js |
| revRestore | 16159 | 7 | — | 0230-area.js |
| revOpen | 16167 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16186 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16187 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16189 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16194 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16206 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16209 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16224 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16258 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16265 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16273 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16294 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16304 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16308 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16363 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16365 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16503 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16530 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16613 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16759 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16791 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16804 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16820 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16821 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16823 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16835 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16848 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16855 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16859 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16870 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17076 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17093 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17258 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17276 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17279 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17303 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17323 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17330 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17355 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17368 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17434 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17547 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17582 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17595 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17625 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17647 | 1 | — | 0260-volume.js |
| shapeTo3d | 17649 | 7 | — | 0260-volume.js |
| buildVolume3d | 17656 | 143 | — | 0260-volume.js |
| volumeAuto | 17801 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17813 | 6 | — | 0260-volume.js |
| drawSphere | 17821 | 26 | — | 0260-volume.js |
| clearVolume | 17848 | 8 | — | 0260-volume.js |
| setVolumeShade | 17858 | 15 | — | 0260-volume.js |
| solidNow | 17881 | 7 | — | 0260-volume.js |
| showSolidValues | 17888 | 17 | — | 0260-volume.js |
| solidRefresh | 17906 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17911 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17918 | 30 | — | 0260-volume.js |
| volumeSetup | 17949 | 10 | — | 0260-volume.js |
| realRegion | 17969 | 10 | — | 0260-volume.js |
| findRealRegion | 17979 | 58 | — | 0260-volume.js |
| signChanges | 18038 | 9 | — | 0260-volume.js |
| polar | 18047 | 1 | — | 0260-volume.js |
| regionExpr | 18050 | 6 | — | 0260-volume.js |
| regionNumeric | 18058 | 10 | — | 0260-volume.js |
| regionDigits | 18069 | 1 | — | 0260-volume.js |
| regionExact | 18075 | 1 | — | 0260-volume.js |
| regionIntegral | 18078 | 9 | — | 0260-volume.js |
| aboutValue | 18088 | 1 | — | 0260-volume.js |
| computeVolume | 18091 | 32 | — | 0260-volume.js |
| encOffer | 18126 | 9 | — | 0260-volume.js |
| computeSurface | 18137 | 64 | — | 0260-volume.js |
| encD | 18224 | 1 | — | 0260-volume.js |
| encGrid | 18226 | 5 | — | 0260-volume.js |
| encParts | 18232 | 22 | — | 0260-volume.js |
| encEdge | 18256 | 14 | — | 0260-volume.js |
| nearSimples | 18271 | 12 | — | 0260-volume.js |
| nearSimple | 18283 | 1 | — | 0260-volume.js |
| shiftSq | 18285 | 1 | — | 0260-volume.js |
| encValues | 18287 | 1 | — | 0260-volume.js |
| encRound | 18289 | 39 | — | 0260-volume.js |
| encRect | 18330 | 33 | — | 0260-volume.js |
| encSum | 18365 | 28 | — | 0260-volume.js |
| encNumeric | 18395 | 6 | — | 0260-volume.js |
| encText | 18402 | 12 | — | 0260-volume.js |
| encExpr | 18416 | 13 | — | 0260-volume.js |
| encIntegral | 18431 | 20 | — | 0260-volume.js |
| encRegion | 18454 | 34 | — | 0260-volume.js |
| computeEnclosed | 18489 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18579 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18580 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18593 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18605 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18626 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18628 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18728 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18801 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18818 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18818 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18820 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18827 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18842 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18850 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18856 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18890 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18900 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18912 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18996 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19002 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19011 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19090 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19092 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19101 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19126 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19157 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19223 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19243 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19256 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19267 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19268 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19274 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19332 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19333 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19333 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19334 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19335 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19336 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19337 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19374 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19388 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19389 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19395 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19419 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19428 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19463 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19470 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19473 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19480 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19498 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19502 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19528 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19535 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19540 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19541 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19728 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19741 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19791 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19799 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19815 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19849 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19867 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19868 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19875 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19881 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19893 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19898 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19913 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19932 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19953 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20003 | 10 | — | 0290-3d-plot-1.js |
| labText | 20014 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20017 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20018 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20029 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20044 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20049 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20068 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20083 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20112 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20114 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20116 | 1 | — | 0290-3d-plot-1.js |
| digits | 20118 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20128 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20132 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20139 | 29 | — | 0290-3d-plot-1.js |
| digText | 20169 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20178 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20180 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20182 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20186 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20198 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20278 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20287 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20303 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20310 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20483 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20510 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20539 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20560 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20572 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20585 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20598 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20656 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20659 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20688 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20766 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20797 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20838 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20883 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20890 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20896 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20905 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20910 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20916 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20917 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20918 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20922 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20923 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20924 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20932 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20984 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21008 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21065 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21095 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21128 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21152 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21159 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21218 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21225 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21436 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21455 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21498 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21501 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21502 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21504 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21508 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21514 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21629 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21678 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21698 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21833 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21846 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21903 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22024 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22189 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22232 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22433 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22454 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22456 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22467 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22486 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22517 | 1 | — | 0310-3d-plot-3.js |
| pp | 22519 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22522 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22529 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22539 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22546 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22584 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22624 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22632 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22639 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22669 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22671 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22678 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22695 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22709 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22784 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22899 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22969 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22998 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23051 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23076 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23135 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23147 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23399 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23403 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24190 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24203 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24224 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24255 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24475 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24476 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24478 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24487 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24488 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24490 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24493 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24494 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24500 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24511 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24512 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24525 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24558 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24572 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24592 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24615 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24639 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24660 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24675 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24695 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24721 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24732 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24756 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24769 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24795 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25332 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25338 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25340 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25359 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25417 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25421 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25427 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25435 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25447 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25653 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25656 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25659 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25660 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25661 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25687 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25694 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25706 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25715 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25735 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25758 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25764 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25768 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25787 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25825 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25869 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25903 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25905 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25906 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25912 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25914 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25926 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25939 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25951 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25962 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25981 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25994 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26016 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26023 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26035 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26040 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26085 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26113 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26128 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26165 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26233 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26453 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26478 | 14 | — | 0380-user-definitions.js |
| noteNames | 26493 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26512 | 8 | — | 0380-user-definitions.js |
| noArgument | 26521 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26522 | 27 | — | 0380-user-definitions.js |
| renameDef | 26553 | 9 | — | 0380-user-definitions.js |
| defsNow | 26563 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26569 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26585 | 1 | — | 0380-user-definitions.js |
| openDefs | 26586 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26732 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26740 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26759 | 9 | — | 0390-exchange-rates.js |
| openRates | 26768 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26803 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26813 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26814 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26823 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26834 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26844 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26888 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26909 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26921 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26934 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26947 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26948 | 28 | — | 0400-history-search-selection.js |
| selKey | 26981 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26982 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27006 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27031 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27039 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27068 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27076 | 12 | — | 0400-history-search-selection.js |
| selMore | 27088 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27161 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27166 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27178 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27179 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27195 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27204 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27230 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27256 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27270 | 7 | — | 0410-memory-keys.js |
| showMemory | 27277 | 10 | — | 0410-memory-keys.js |
| memOp | 27293 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27311 | 3 | — | 0410-memory-keys.js |
| memAdd | 27316 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27384 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27398 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27403 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27420 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27430 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27436 | 5 | — | 0420-what-is-new.js |
| closeNews | 27443 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27444 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27500 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27523 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27524 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27527 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27538 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27540 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27569 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27579 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27584 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27593 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27643 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27645 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27661 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27670 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27679 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27697 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27719 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27737 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27746 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27763 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27766 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27772 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27781 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27791 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27802 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27826 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27847 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27848 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27862 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27868 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27874 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27889 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27993 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28000 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28028 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28034 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28043 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28050 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28057 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28059 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28065 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28070 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28075 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28076 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28077 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28086 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28091 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28102 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28109 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28133 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28136 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28153 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28184 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28191 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28194 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28197 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28201 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28212 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28231 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28450 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28468 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28470 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28478 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28481 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28490 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28497 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28504 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28532 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28533 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28537 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28549 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28563 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28625 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28658 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28746 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28759 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28792 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28856 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28858 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28896 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28903 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28905 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28906 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28908 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28908 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28910 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28912 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28915 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28919 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28919 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28921 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28922 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28923 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28925 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28927 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28940 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28944 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28949 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29008 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29018 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29028 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29126 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29200 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29249 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29323 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29363 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29369 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29427 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29434 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29436 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29456 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29457 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29458 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29460 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29463 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29464 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29510 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29525 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29529 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29535 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29541 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29587 | 1 | — | 0450-conversion.js |
| fuelFrom | 29588 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29591 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29610 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29612 | 5 | — | 0460-statistics-1.js |
| statNum | 29618 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29633 | 5 | — | 0460-statistics-1.js |
| statVal | 29642 | 4 | — | 0460-statistics-1.js |
| statPlain | 29654 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29665 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29677 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29689 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29702 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29709 | 4 | — | 0460-statistics-1.js |
| statMedian | 29719 | 1 | — | 0460-statistics-1.js |
| statSum | 29723 | 5 | — | 0460-statistics-1.js |
| statOne | 29729 | 17 | — | 0460-statistics-1.js |
| allSame | 29749 | 1 | — | 0460-statistics-1.js |
| statLine | 29752 | 17 | — | 0460-statistics-1.js |
| statR2 | 29771 | 10 | — | 0460-statistics-1.js |
| statModels | 29782 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29899 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29912 | 21 | — | 0460-statistics-1.js |
| slipKey | 29961 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29963 | 155 | — | 0460-statistics-1.js |
| importDecode | 30133 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30150 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30171 | 7 | — | 0460-statistics-1.js |
| importParse | 30179 | 33 | — | 0460-statistics-1.js |
| importFailText | 30212 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30223 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30238 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30313 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30337 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30343 | 2 | — | 0460-statistics-1.js |
| noteWord | 30347 | 1 | — | 0460-statistics-1.js |
| noteUses | 30349 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30363 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31037 | 9 | — | 0460-statistics-1.js |
| DISTS | 31047 | 7 | — | 0460-statistics-1.js |
| distCheck | 31056 | 7 | — | 0460-statistics-1.js |
| distPdf | 31064 | 14 | — | 0460-statistics-1.js |
| distMoments | 31099 | 7 | — | 0470-statistics-2.js |
| distRange | 31106 | 8 | — | 0470-statistics-2.js |
| distExpr | 31120 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31137 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31180 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31208 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31224 | 8 | — | 0470-statistics-2.js |
| tickNum | 31232 | 1 | — | 0470-statistics-2.js |
| binStep | 31236 | 10 | — | 0470-statistics-2.js |
| statPoly | 31247 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31268 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31270 | 1 | — | 0470-statistics-2.js |
| statsNow | 31276 | 1 | — | 0470-statistics-2.js |
| statsWith | 31283 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31295 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31318 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31332 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32074 | 5 | — | 0470-statistics-2.js |
| convertPane | 32081 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32088 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32512 | 1 | — | 0480-tools-1.js |
| toolMatches | 32513 | 6 | — | 0480-tools-1.js |
| toolTexts | 32524 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32537 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32546 | 4 | — | 0480-tools-1.js |
| toolMoment | 32555 | 1 | — | 0480-tools-1.js |
| toolCopy | 32556 | 1 | — | 0480-tools-1.js |
| toolKeep | 32557 | 1 | — | 0480-tools-1.js |
| toolMemo | 32559 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32560 | 1 | — | 0480-tools-1.js |
| itApi | 32561 | 8 | — | 0480-tools-1.js |
| loadCAD | 32570 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32576 | 4 | — | 0480-tools-1.js |
| cadApi | 32580 | 12 | — | 0480-tools-1.js |
| openCAD | 32592 | 4 | — | 0480-tools-1.js |
| pickCad | 32598 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32623 | 8 | — | 0480-tools-1.js |
| cadArrived | 32631 | 26 | — | 0480-tools-1.js |
| loadAR | 32658 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32661 | 4 | — | 0480-tools-1.js |
| arApi | 32667 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32674 | 3 | — | 0480-tools-1.js |
| loadTech | 32680 | 4 | — | 0480-tools-1.js |
| jsonOf | 32684 | 1 | — | 0480-tools-1.js |
| techApi | 32685 | 23 | — | 0480-tools-1.js |
| openTech | 32708 | 3 | — | 0480-tools-1.js |
| openToolLine | 32712 | 1 | — | 0480-tools-1.js |
| itKindOf | 32717 | 15 | — | 0480-tools-1.js |
| itWork | 32732 | 4 | — | 0480-tools-1.js |
| itPreview | 32737 | 8 | — | 0480-tools-1.js |
| itCommit | 32746 | 11 | — | 0480-tools-1.js |
| updateItBand | 32760 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32776 | 3 | — | 0480-tools-1.js |
| useTool | 32779 | 11 | — | 0480-tools-1.js |
| toolRow | 32790 | 5 | — | 0480-tools-1.js |
| openTools | 32795 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32861 | 2 | — | 0480-tools-1.js |
| PV | 32864 | 23 | — | 0480-tools-1.js |
| PHYS | 32889 | 144 | — | 0480-tools-1.js |
| sigDigits | 33034 | 8 | — | 0480-tools-1.js |
| sigRound | 33044 | 13 | — | 0480-tools-1.js |
| unitShow | 33058 | 1 | — | 0480-tools-1.js |
| supNum | 33059 | 1 | — | 0480-tools-1.js |
| unitDim | 33062 | 8 | — | 0480-tools-1.js |
| closedExpr | 33073 | 1 | — | 0480-tools-1.js |
| physValue | 33074 | 16 | — | 0480-tools-1.js |
| physParse | 33091 | 6 | — | 0480-tools-1.js |
| physSolve | 33098 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33140 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33335 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33336 | 1 | — | 0480-tools-1.js |
| prRng | 33339 | 5 | — | 0480-tools-1.js |
| prGcd | 33344 | 1 | — | 0480-tools-1.js |
| prQ | 33345 | 1 | — | 0480-tools-1.js |
| prQtext | 33346 | 1 | — | 0480-tools-1.js |
| prPoly | 33349 | 9 | — | 0480-tools-1.js |
| prMake | 33359 | 75 | — | 0480-tools-1.js |
| prSteps | 33435 | 1 | — | 0480-tools-1.js |
| prAsk | 33436 | 6 | — | 0480-tools-1.js |
| prAnswer | 33443 | 8 | — | 0480-tools-1.js |
| prParts | 33452 | 7 | — | 0480-tools-1.js |
| prJudge | 33460 | 23 | — | 0480-tools-1.js |
| prHint | 33484 | 11 | — | 0480-tools-1.js |
| prRedo | 33495 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33496 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33497 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33501 | 2 | — | 0480-tools-1.js |
| prIsIT | 33503 | 1 | — | 0480-tools-1.js |
| prSub | 33504 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33505 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33506 | 76 | — | 0480-tools-1.js |
| prAskIT | 33582 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33608 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33620 | 18 | — | 0480-tools-1.js |
| prHintIT | 33639 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33667 | 32 | — | 0480-tools-1.js |
| itGoName | 33815 | 6 | — | 0490-tools-2.js |
| itGo | 33821 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33826 | 23 | — | 0490-tools-2.js |
| openITIndex | 33849 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33863 | 13 | — | 0490-tools-2.js |
| prPrint | 33876 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33886 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33996 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34080 | 1 | — | 0490-tools-2.js |
| cardOf | 34089 | 1 | — | 0490-tools-2.js |
| levelName | 34090 | 1 | — | 0490-tools-2.js |
| openLearn | 34091 | 30 | — | 0490-tools-2.js |
| cardGraph | 34122 | 37 | — | 0490-tools-2.js |
| cardExample | 34163 | 18 | — | 0490-tools-2.js |
| cardSection | 34181 | 1 | — | 0490-tools-2.js |
| symLearned | 34198 | 1 | — | 0490-tools-2.js |
| symDictInto | 34199 | 25 | — | 0490-tools-2.js |
| symExample | 34228 | 7 | — | 0490-tools-2.js |
| symSlider | 34236 | 28 | — | 0490-tools-2.js |
| openSymCard | 34265 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34292 | 33 | — | 0490-tools-2.js |
| openCard | 34326 | 34 | — | 0490-tools-2.js |
| autoArgs | 34361 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34371 | 27 | — | 0490-tools-2.js |
| keyWhere | 34402 | 8 | — | 0490-tools-2.js |
| howShown | 34410 | 1 | — | 0490-tools-2.js |
| howGo | 34411 | 1 | — | 0490-tools-2.js |
| howRow | 34412 | 9 | — | 0490-tools-2.js |
| cardForLine | 34422 | 24 | — | 0490-tools-2.js |
| cardKeys | 34447 | 1 | — | 0490-tools-2.js |
| cardHow | 34452 | 7 | — | 0490-tools-2.js |
| lsE | 34460 | 1 | — | 0490-tools-2.js |
| lsS | 34461 | 1 | — | 0490-tools-2.js |
| ownText | 34463 | 1 | — | 0490-tools-2.js |
| lessonFill | 34474 | 10 | — | 0490-tools-2.js |
| prHow | 34486 | 1 | — | 0490-tools-2.js |
| unitSheet | 34489 | 10 | — | 0490-tools-2.js |
| newestLine | 34502 | 1 | — | 0490-tools-2.js |
| openToolId | 34503 | 1 | — | 0490-tools-2.js |
| open3dTry | 34504 | 7 | — | 0490-tools-2.js |
| needLine | 34511 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34512 | 36 | — | 0490-tools-2.js |
| openAppCard | 34548 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34567 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34572 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34580 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34592 | 8 | — | 0500-lists.js |
| openLists | 34600 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34610 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34677 | 2 | — | 0510-result-actions.js |
| copyActs | 34679 | 1 | — | 0510-result-actions.js |
| valueSheet | 34680 | 6 | — | 0510-result-actions.js |
| resultSheet | 34694 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34707 | 7 | — | 0510-result-actions.js |
| keepResult | 34721 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34895 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35103 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35145 | 1 | — | 0520-settings.js |
| updateChips | 35146 | 12 | — | 0520-settings.js |
| fitBar | 35166 | 6 | — | 0520-settings.js |
| fitEntry | 35191 | 25 | — | 0520-settings.js |
| fieldInSight | 35218 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35228 | 10 | — | 0520-settings.js |
| precisionOther | 35239 | 6 | — | 0520-settings.js |
| cycle | 35245 | 7 | — | 0520-settings.js |
| quickNow | 35256 | 1 | — | 0520-settings.js |
| quickSheet | 35257 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35279 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35301 | 5 | — | 0530-about.js |
| shareApp | 35307 | 6 | — | 0530-about.js |
| sendFeedback | 35315 | 9 | — | 0530-about.js |
| openAbout | 35324 | 51 | — | 0530-about.js |
| loadLicenses | 35376 | 10 | — | 0530-about.js |
| openLicenses | 35386 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35415 | 1 | — | 0540-pro.js |
| proPrompt | 35421 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35458 | 5 | — | 0540-pro.js |
| openTerms | 35466 | 1 | — | 0540-pro.js |
| cautionLine | 35472 | 4 | — | 0540-pro.js |
| joinSentences | 35477 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35482 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35494 | 1 | — | 0540-pro.js |
| PRO_LINE | 35496 | 24 | — | 0540-pro.js |
| PRO_INFO | 35521 | 32 | — | 0540-pro.js |
| proFeatures | 35557 | 7 | — | 0540-pro.js |
| proIco | 35587 | 6 | — | 0540-pro.js |
| freeFeatures | 35594 | 6 | — | 0540-pro.js |
| openPro | 35600 | 7 | — | 0540-pro.js |
| proStrip | 35611 | 18 | — | 0540-pro.js |
| fillPro | 35629 | 78 | — | 0540-pro.js |
| buyPro | 35707 | 4 | — | 0540-pro.js |
| restorePro | 35711 | 5 | — | 0540-pro.js |
| proChanged | 35717 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35733 | 30 | — | 0550-export.js |
| plainNumber | 35768 | 4 | — | 0550-export.js |
| clearHistImport | 35780 | 4 | histImport | 0550-export.js |
| importHistory | 35784 | 6 | histImport | 0550-export.js |
| csvContext | 35805 | 6 | — | 0550-export.js |
| readContext | 35811 | 13 | — | 0550-export.js |
| mapSnapshot | 35824 | 1 | — | 0550-export.js |
| fitFormOk | 35829 | 1 | — | 0550-export.js |
| histArith | 35830 | 1 | — | 0550-export.js |
| histValueOk | 35831 | 1 | — | 0550-export.js |
| saysExact | 35834 | 1 | — | 0550-export.js |
| keptValueOk | 35835 | 1 | — | 0550-export.js |
| histDec | 35843 | 1 | — | 0550-export.js |
| histKindCell | 35851 | 1 | — | 0550-export.js |
| histValueCell | 35859 | 1 | — | 0550-export.js |
| histSolFits | 35862 | 9 | — | 0550-export.js |
| histValueFits | 35874 | 21 | — | 0550-export.js |
| histToolFromFile | 35899 | 15 | — | 0550-export.js |
| exprForm | 35918 | 1 | — | 0550-export.js |
| histKeyExpr | 35919 | 1 | — | 0550-export.js |
| histFromComma | 35921 | 7 | — | 0550-export.js |
| histFromFile | 35932 | 6 | — | 0550-export.js |
| histExprFromFile | 35941 | 4 | — | 0550-export.js |
| histMinute | 35947 | 1 | — | 0550-export.js |
| histFileSame | 35960 | 23 | — | 0550-export.js |
| histAnswerKey | 35986 | 6 | — | 0550-export.js |
| histSameLine | 35995 | 2 | — | 0550-export.js |
| renumberRead | 36001 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36016 | 6 | — | 0550-export.js |
| parseHistoryFile | 36023 | 94 | — | 0550-export.js |
| histCsvKey | 36142 | 1 | — | 0550-export.js |
| readHistoryFile | 36151 | 85 | histPinned | 0550-export.js |
| historyFileText | 36240 | 1 | — | 0550-export.js |
| exportHistory | 36243 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36274 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36279 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36287 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36297 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36303 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36312 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36330 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36360 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36383 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36390 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36426 | 7 | — | 0570-back-pause.js |
| resetKeys | 36437 | 5 | — | 0570-back-pause.js |
| resetSheet | 36442 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36467 | 12 | — | 0570-back-pause.js |
| undoReady | 36481 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36485 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36487 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36490 | 7 | — | 0570-back-pause.js |
| resetAll | 36497 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36527 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36536 | 23 | — | 0570-back-pause.js |
| defsOf | 36559 | 1 | — | 0570-back-pause.js |
| namesGone | 36561 | 10 | — | 0570-back-pause.js |
| putBackLater | 36574 | 7 | — | 0570-back-pause.js |
| lostSheet | 36583 | 10 | — | 0570-back-pause.js |
| resetUndo | 36593 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36654 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36663 | 4 | — | 0570-back-pause.js |
| plainObj | 36667 | 1 | — | 0570-back-pause.js |
| keptInner | 36669 | 1 | — | 0570-back-pause.js |
| nameOk | 36671 | 1 | — | 0570-back-pause.js |
| textOk | 36672 | 1 | — | 0570-back-pause.js |
| defVarOk | 36673 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36674 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36677 | 2 | — | 0570-back-pause.js |
| backupValue | 36680 | 57 | — | 0570-back-pause.js |
| backupCheck | 36740 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36789 | 4 | — | 0570-back-pause.js |
| utf8Size | 36814 | 10 | — | 0570-back-pause.js |
| megabytes | 36824 | 1 | — | 0570-back-pause.js |
| groupedInt | 36825 | 1 | — | 0570-back-pause.js |
| backupOver | 36827 | 35 | — | 0570-back-pause.js |
| backupData | 36863 | 24 | — | 0570-back-pause.js |
| backupExport | 36887 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36924 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36938 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36956 | 13 | — | 0570-back-pause.js |
| backupArrived | 36970 | 7 | — | 0570-back-pause.js |
| backupSheet | 36978 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37008 | 1 | — | 0570-back-pause.js |
| defineEach | 37010 | 13 | — | 0570-back-pause.js |
| backupApply | 37023 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37074 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37075 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37108 | 3 | — | 0580-boot.js |
| activeSkin | 37111 | 1 | — | 0580-boot.js |
| skinFace | 37113 | 6 | — | 0580-boot.js |
| openSettingAt | 37120 | 8 | — | 0580-boot.js |
| openThemes | 37129 | 5 | — | 0580-boot.js |
| closeSkinTip | 37139 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37140 | 21 | skinTip | 0580-boot.js |
| tellBars | 37164 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37174 | 7 | — | 0580-boot.js |
| addKeyHint | 37182 | 4 | — | 0580-boot.js |
| syncKeyHints | 37186 | 6 | — | 0580-boot.js |
| fitKeyHints | 37194 | 13 | — | 0580-boot.js |
| applyTheme | 37208 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37239 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37263 | 19 | — | 0580-boot.js |
| chooseLanguage | 37285 | 5 | — | 0580-boot.js |
| langAutoLabel | 37291 | 5 | — | 0580-boot.js |
| langAutoNote | 37296 | 1 | — | 0580-boot.js |
| setLanguage | 37297 | 25 | — | 0580-boot.js |
| boot | 37346 | 29 | — | 0580-boot.js |
| startupMark | 37380 | 8 | — | 0580-boot.js |
| startEngine | 37388 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
