# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,411、ページの関数の一番上の関数 1,673、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23359 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31312 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30343 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24751 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5355 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23103 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26189 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32068 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28211 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13899 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34876 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16826 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25403 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22188 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9203 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33120 | 187 | tools | 0480-tools-1.js |
| build3d | 19497 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21181 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20266 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17049 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21980 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11600 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29943 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26558 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 32869 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16569 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17612 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4828 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16321 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14601 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11768 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28445 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10942 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2316 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2552 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26739 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8320 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26867 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30216 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 52 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 7 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12719 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37039 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5319 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5319 | 3 | 2 | commit, commitWork |
| skinTip | 37104 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5319 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12153 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12719 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35743 | 1 | 2 | clearHistImport, importHistory |
| S | 855 | 81 | 1 | openSettings |
| NF | 926 | 44 | 1 | applyNumFmt |
| commaMode | 926 | 34 | 1 | applyNumFmt |
| engineReady | 3487 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2360 | 6 | 1 | foldKeys |
| dualKeys | 2316 | 5 | 1 | applyDualKeys |
| histTouching | 1840 | 4 | 1 | histTouchEnd |
| rpnKeys | 2271 | 4 | 1 | buildKeypad |
| digitsSeen | 27649 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35256 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1825 | 2 | 1 | showPreview |
| progEl | 2488 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3487 | 2 | 1 | exprChanged |
| busyTimer | 5319 | 2 | 1 | commitWork |
| flashTimer | 5642 | 2 | 1 | flashRecorded |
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
| textMax | 784 | 1 | — | 0040-settings.js |
| clampText | 785 | 1 | — | 0040-settings.js |
| textFactor | 786 | 1 | — | 0040-settings.js |
| textScale | 787 | 1 | — | 0040-settings.js |
| histScale | 788 | 1 | — | 0040-settings.js |
| wrapMode | 796 | 1 | — | 0040-settings.js |
| wrapChars | 797 | 1 | — | 0040-settings.js |
| applyWrap | 798 | 5 | — | 0040-settings.js |
| applyTextSize | 807 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 823 | 5 | refitT | 0040-settings.js |
| setTextFactor | 830 | 8 | — | 0040-settings.js |
| saveSettings | 888 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 908 | 4 | — | 0050-number-format.js |
| localeFormat | 915 | 11 | — | 0050-number-format.js |
| groupLike | 933 | 14 | — | 0050-number-format.js |
| applyNumFmt | 948 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 980 | 14 | — | 0050-number-format.js |
| isDigit | 994 | 1 | — | 0050-number-format.js |
| ungroupDots | 1000 | 5 | — | 0050-number-format.js |
| unApart | 1008 | 1 | — | 0050-number-format.js |
| toInternal | 1009 | 12 | — | 0050-number-format.js |
| basedPoint | 1022 | 1 | — | 0050-number-format.js |
| toDisplay | 1027 | 1 | — | 0050-number-format.js |
| answerDisplay | 1029 | 1 | — | 0050-number-format.js |
| withSigns | 1030 | 7 | — | 0050-number-format.js |
| displayed | 1037 | 8 | — | 0050-number-format.js |
| mathSource | 1062 | 13 | — | 0050-number-format.js |
| commaMath | 1076 | 17 | — | 0050-number-format.js |
| decSign | 1094 | 1 | — | 0050-number-format.js |
| digitSpaces | 1106 | 27 | — | 0050-number-format.js |
| groupedRun | 1136 | 11 | — | 0050-number-format.js |
| barsProblem | 1150 | 5 | — | 0050-number-format.js |
| formatProblem | 1156 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1204 | 8 | — | 0060-pro.js |
| proOffered | 1212 | 1 | — | 0060-pro.js |
| hasPro | 1213 | 1 | — | 0060-pro.js |
| proGate | 1284 | 6 | — | 0060-pro.js |
| maxPrecision | 1290 | 1 | — | 0060-pro.js |
| try3dLeft | 1300 | 4 | — | 0060-pro.js |
| can3d | 1304 | 1 | — | 0060-pro.js |
| may3d | 1306 | 1 | — | 0060-pro.js |
| open3dOk | 1308 | 6 | — | 0060-pro.js |
| startTry3d | 1314 | 6 | — | 0060-pro.js |
| endTry3d | 1321 | 7 | — | 0060-pro.js |
| showTry3d | 1328 | 1 | — | 0060-pro.js |
| trycadLeft | 1333 | 1 | — | 0060-pro.js |
| trycadMark | 1337 | 1 | — | 0060-pro.js |
| trycadWasOn | 1338 | 1 | — | 0060-pro.js |
| cadOk | 1339 | 12 | — | 0060-pro.js |
| endTrycad | 1351 | 6 | — | 0060-pro.js |
| left3d | 1359 | 6 | — | 0060-pro.js |
| reviewApi | 1389 | 4 | — | 0060-pro.js |
| reviewRec | 1393 | 1 | — | 0060-pro.js |
| installTime | 1401 | 6 | — | 0060-pro.js |
| reviewWhy | 1408 | 22 | — | 0060-pro.js |
| reviewMoment | 1431 | 6 | — | 0060-pro.js |
| askReview | 1437 | 6 | — | 0060-pro.js |
| reviewNote | 1443 | 1 | — | 0060-pro.js |
| noteUse | 1449 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1454 | 9 | — | 0060-pro.js |
| reviewDone | 1464 | 7 | — | 0060-pro.js |
| decimalsOnly | 1478 | 1 | — | 0060-pro.js |
| optsFor | 1479 | 4 | — | 0060-pro.js |
| addNotes | 1486 | 4 | — | 0060-pro.js |
| exactBeside | 1493 | 4 | — | 0060-pro.js |
| plainerForms | 1497 | 17 | — | 0060-pro.js |
| engineOpts | 1514 | 7 | — | 0060-pro.js |
| timeLimit | 1544 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1562 | 14 | — | 0070-history.js |
| histLineCheck | 1604 | 16 | — | 0070-history.js |
| validAnsNo | 1620 | 1 | — | 0070-history.js |
| histNoOf | 1638 | 1 | — | 0070-history.js |
| numberLines | 1641 | 6 | histNo | 0070-history.js |
| ansSkip | 1656 | 1 | — | 0070-history.js |
| setAnsNos | 1665 | 4 | ansNos | 0070-history.js |
| ansOf | 1671 | 13 | — | 0070-history.js |
| ansFollowHistory | 1686 | 9 | — | 0070-history.js |
| ansOfNow | 1696 | 7 | — | 0070-history.js |
| keepAsAns | 1705 | 15 | — | 0070-history.js |
| ansAgain | 1720 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1743 | 6 | — | 0070-history.js |
| ansNowAt | 1750 | 6 | — | 0070-history.js |
| toAsk | 1771 | 1 | — | 0070-history.js |
| askUses | 1772 | 16 | — | 0070-history.js |
| saveHistoryNow | 1789 | 1 | — | 0070-history.js |
| trimHistory | 1792 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1851 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1857 | 1 | — | 0080-elements-1.js |
| histUser | 1858 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1859 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1885 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1900 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1911 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1933 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1939 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1958 | 1 | — | 0080-elements-1.js |
| pinchApply | 1961 | 9 | — | 0080-elements-1.js |
| freezeLong | 1974 | 9 | — | 0080-elements-1.js |
| thawLong | 1983 | 1 | — | 0080-elements-1.js |
| bindPinch | 1984 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2094 | 1 | — | 0080-elements-1.js |
| makeKey | 2133 | 45 | — | 0080-elements-1.js |
| bindPress | 2181 | 25 | — | 0080-elements-1.js |
| openVarPop | 2209 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2221 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2227 | 1 | — | 0080-elements-1.js |
| symPage | 2231 | 23 | — | 0080-elements-1.js |
| symFields | 2255 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2272 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2318 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2341 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2342 | 12 | — | 0080-elements-1.js |
| foldKeys | 2361 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2377 | 35 | — | 0080-elements-1.js |
| setPage | 2412 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2425 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2438 | 9 | — | 0080-elements-1.js |
| progOn | 2458 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2459 | 4 | — | 0080-elements-1.js |
| progType | 2464 | 7 | — | 0080-elements-1.js |
| progInt | 2472 | 5 | — | 0080-elements-1.js |
| progParts | 2477 | 11 | — | 0080-elements-1.js |
| progBand | 2489 | 10 | progEl | 0080-elements-1.js |
| progSave | 2499 | 1 | — | 0080-elements-1.js |
| rpnClean | 2515 | 10 | — | 0080-elements-1.js |
| rpnItem | 2526 | 8 | — | 0080-elements-1.js |
| rpnLine | 2535 | 1 | — | 0080-elements-1.js |
| rpnFill | 2537 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2544 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2551 | 1 | — | 0080-elements-1.js |
| rpnSave | 2553 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2554 | 1 | — | 0080-elements-1.js |
| rpnKey | 2558 | 7 | — | 0080-elements-1.js |
| rpnArg | 2568 | 14 | — | 0080-elements-1.js |
| rpnWork | 2585 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2595 | 1 | — | 0080-elements-1.js |
| rpnTake | 2596 | 15 | — | 0080-elements-1.js |
| rpnOp | 2611 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2636 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2647 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2658 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2664 | 7 | — | 0080-elements-1.js |
| rpnShown | 2675 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2688 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2717 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2720 | 6 | — | 0080-elements-1.js |
| progRefresh | 2727 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2732 | 37 | — | 0080-elements-1.js |
| offerUndo | 2778 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2783 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2801 | 8 | — | 0080-elements-1.js |
| nfOpts | 2813 | 1 | — | 0080-elements-1.js |
| tgt | 2817 | 1 | — | 0080-elements-1.js |
| boxed | 2817 | 1 | — | 0080-elements-1.js |
| targetChanged | 2818 | 1 | — | 0080-elements-1.js |
| boxSelected | 2820 | 1 | — | 0080-elements-1.js |
| insert | 2821 | 32 | — | 0080-elements-1.js |
| naturalKey | 2858 | 17 | — | 0080-elements-1.js |
| naturalMove | 2877 | 11 | — | 0080-elements-1.js |
| mlOn | 2896 | 1 | — | 0080-elements-1.js |
| mlSetup | 2907 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2938 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2940 | 1 | — | 0080-elements-1.js |
| mlFromField | 2944 | 22 | — | 0080-elements-1.js |
| mlPlain | 2966 | 5 | — | 0080-elements-1.js |
| mlChanged | 2973 | 11 | — | 0080-elements-1.js |
| mlText | 2984 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2985 | 2 | — | 0080-elements-1.js |
| mlWords | 2988 | 5 | — | 0080-elements-1.js |
| mlInsert | 2994 | 10 | — | 0080-elements-1.js |
| mlAction | 3005 | 8 | — | 0080-elements-1.js |
| action | 3013 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3106 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3225 | 14 | — | 0080-elements-1.js |
| autosize | 3239 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3261 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3268 | 15 | — | 0080-elements-1.js |
| revealX | 3283 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3306 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3348 | 1 | — | 0086-key-modes.js |
| kmParen | 3350 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3356 | 5 | — | 0086-key-modes.js |
| kmBuild | 3361 | 12 | — | 0086-key-modes.js |
| kmTitle | 3373 | 1 | — | 0086-key-modes.js |
| kmChoose | 3374 | 5 | — | 0086-key-modes.js |
| kmSet | 3379 | 4 | — | 0086-key-modes.js |
| kmSync | 3384 | 22 | — | 0086-key-modes.js |
| kmLeave | 3407 | 1 | — | 0086-key-modes.js |
| focusExpr | 3408 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3421 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3440 | 9 | — | 0090-elements-2.js |
| givenExpr | 3456 | 21 | — | 0090-elements-2.js |
| normalizeField | 3477 | 7 | — | 0090-elements-2.js |
| noteField | 3494 | 9 | — | 0090-elements-2.js |
| stepField | 3503 | 13 | — | 0090-elements-2.js |
| syncTyping | 3518 | 1 | — | 0090-elements-2.js |
| exprChanged | 3519 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3540 | 1 | — | 0090-elements-2.js |
| asRead | 3541 | 1 | — | 0090-elements-2.js |
| treeProblem | 3543 | 17 | — | 0090-elements-2.js |
| isOpen | 3561 | 1 | — | 0090-elements-2.js |
| updateMathView | 3565 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3595 | 9 | — | 0090-elements-2.js |
| mathMarks | 3607 | 9 | — | 0090-elements-2.js |
| naturalSource | 3620 | 8 | — | 0090-elements-2.js |
| revealAt | 3628 | 10 | — | 0090-elements-2.js |
| revealIn | 3639 | 5 | — | 0090-elements-2.js |
| inputNotes | 3676 | 75 | — | 0090-elements-2.js |
| withNotes | 3753 | 10 | — | 0090-elements-2.js |
| previewFor | 3765 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3790 | 9 | — | 0090-elements-2.js |
| previewRefs | 3802 | 9 | — | 0090-elements-2.js |
| runPreview | 3811 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3848 | 16 | — | 0090-elements-2.js |
| shownText | 3865 | 6 | — | 0090-elements-2.js |
| displayResult | 3871 | 6 | — | 0090-elements-2.js |
| copyResultText | 3879 | 5 | — | 0090-elements-2.js |
| latexOf | 3887 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3921 | 20 | — | 0090-elements-2.js |
| ungroupText | 3943 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3949 | 4 | — | 0090-elements-2.js |
| resultText | 3953 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3964 | 40 | — | 0090-elements-2.js |
| supText | 4017 | 1 | — | 0090-elements-2.js |
| topApprox | 4019 | 13 | — | 0090-elements-2.js |
| resultLines | 4033 | 7 | — | 0090-elements-2.js |
| hasUnits | 4041 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4047 | 7 | — | 0090-elements-2.js |
| numberNodes | 4057 | 41 | — | 0090-elements-2.js |
| plainInto | 4099 | 14 | — | 0090-elements-2.js |
| groupText | 4119 | 14 | — | 0090-elements-2.js |
| mathWords | 4137 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4201 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4232 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4269 | 7 | — | 0090-elements-2.js |
| showResult | 4276 | 20 | — | 0090-elements-2.js |
| showReply | 4296 | 1 | — | 0090-elements-2.js |
| fitLines | 4299 | 33 | — | 0090-elements-2.js |
| isMathWord | 4335 | 1 | — | 0090-elements-2.js |
| mathResult | 4338 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4549 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4550 | 6 | — | 0090-elements-2.js |
| kindText | 4588 | 7 | — | 0090-elements-2.js |
| localMessage | 4597 | 15 | — | 0090-elements-2.js |
| sayable | 4620 | 1 | — | 0090-elements-2.js |
| POLE | 4621 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4622 | 1 | — | 0090-elements-2.js |
| typedCall | 4624 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4628 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4639 | 1 | — | 0100-giac-1.js |
| casKind | 4643 | 4 | — | 0100-giac-1.js |
| lateReply | 4647 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4649 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4660 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4661 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4671 | 7 | — | 0100-giac-1.js |
| casHint | 4679 | 13 | — | 0100-giac-1.js |
| casLoad | 4695 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4699 | 9 | — | 0100-giac-1.js |
| casFailText | 4710 | 1 | — | 0100-giac-1.js |
| casPlain | 4717 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4718 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4723 | 6 | — | 0100-giac-1.js |
| casChecks | 4732 | 1 | — | 0100-giac-1.js |
| casSame | 4733 | 1 | — | 0100-giac-1.js |
| casClose | 4733 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4734 | 1 | — | 0100-giac-1.js |
| casCheck | 4734 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4741 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4771 | 21 | — | 0100-giac-1.js |
| casAngled | 4797 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4803 | 12 | — | 0100-giac-1.js |
| casSigned | 4818 | 9 | — | 0100-giac-1.js |
| casTry | 4828 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4974 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4997 | 64 | — | 0100-giac-1.js |
| whyNone | 5062 | 6 | — | 0100-giac-1.js |
| topArgs | 5069 | 10 | — | 0100-giac-1.js |
| orderNote | 5081 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5084 | 1 | — | 0100-giac-1.js |
| engineForm | 5085 | 1 | — | 0100-giac-1.js |
| exactAgain | 5096 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5107 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5145 | 15 | — | 0100-giac-1.js |
| quantityName | 5160 | 1 | — | 0100-giac-1.js |
| dimText | 5162 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5174 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5179 | 25 | — | 0100-giac-1.js |
| showPreview | 5212 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5224 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5225 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5226 | 36 | — | 0100-giac-1.js |
| inchHint | 5265 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5276 | 1 | — | 0100-giac-1.js |
| symbolNote | 5279 | 21 | — | 0100-giac-1.js |
| inchNote | 5300 | 11 | — | 0100-giac-1.js |
| cutMessage | 5312 | 6 | — | 0100-giac-1.js |
| commit | 5336 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5352 | 3 | — | 0100-giac-1.js |
| commitWork | 5355 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5636 | 1 | — | 0100-giac-1.js |
| keptStale | 5637 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5639 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5643 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5652 | 12 | — | 0100-giac-1.js |
| keepLine | 5664 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5705 | 20 | — | 0100-giac-1.js |
| releaseKept | 5727 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5759 | 1 | — | 0100-giac-1.js |
| keptCut | 5766 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5817 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5842 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5852 | 16 | — | 0100-giac-1.js |
| definitionMade | 5868 | 25 | — | 0100-giac-1.js |
| setInput | 5893 | 12 | — | 0100-giac-1.js |
| hasAns | 5911 | 1 | — | 0110-giac-2.js |
| ansResolved | 5912 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5933 | 7 | — | 0110-giac-2.js |
| announce | 5965 | 7 | — | 0110-giac-2.js |
| formBoxes | 5998 | 1 | — | 0110-giac-2.js |
| cfRow | 6000 | 1 | — | 0110-giac-2.js |
| cfCol | 6001 | 1 | — | 0110-giac-2.js |
| cfOp | 6002 | 1 | — | 0110-giac-2.js |
| cfBig | 6003 | 1 | — | 0110-giac-2.js |
| cfT | 6004 | 1 | — | 0110-giac-2.js |
| cfLbl | 6005 | 1 | — | 0110-giac-2.js |
| textWidth | 6105 | 1 | — | 0110-giac-2.js |
| cfTeX | 6107 | 1 | — | 0110-giac-2.js |
| renderTeX | 6108 | 4 | — | 0110-giac-2.js |
| scanBox | 6116 | 11 | — | 0110-giac-2.js |
| boxText | 6128 | 5 | — | 0110-giac-2.js |
| asUnknown | 6136 | 5 | — | 0110-giac-2.js |
| formUnknown | 6144 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6146 | 9 | — | 0110-giac-2.js |
| formVar | 6156 | 5 | — | 0110-giac-2.js |
| formValue | 6161 | 10 | — | 0110-giac-2.js |
| eqNames | 6172 | 4 | — | 0110-giac-2.js |
| countEq | 6176 | 1 | — | 0110-giac-2.js |
| formProblems | 6178 | 36 | — | 0110-giac-2.js |
| formMissing | 6215 | 9 | — | 0110-giac-2.js |
| openForm | 6225 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6348 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6410 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6434 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6484 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6488 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6523 | 7 | — | 0110-giac-2.js |
| showCellPos | 6530 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6535 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6564 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6574 | 1 | — | 0110-giac-2.js |
| buildEquations | 6575 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6609 | 2 | — | 0110-giac-2.js |
| removeEquation | 6611 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6622 | 6 | — | 0110-giac-2.js |
| eqSide | 6629 | 5 | — | 0110-giac-2.js |
| solveExpr | 6634 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6648 | 4 | — | 0110-giac-2.js |
| closeForm | 6652 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6664 | 4 | — | 0110-giac-2.js |
| focusBox | 6671 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6680 | 11 | — | 0110-giac-2.js |
| formEnter | 6694 | 17 | — | 0110-giac-2.js |
| formChanged | 6711 | 68 | — | 0110-giac-2.js |
| revealResult | 6783 | 14 | — | 0110-giac-2.js |
| formInsert | 6798 | 17 | — | 0110-giac-2.js |
| formCalculate | 6815 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6848 | 8 | — | 0110-giac-2.js |
| formRestore | 6856 | 8 | — | 0110-giac-2.js |
| formRemember | 6865 | 19 | — | 0110-giac-2.js |
| keepDraft | 6887 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6892 | 5 | — | 0110-giac-2.js |
| formStep | 6898 | 14 | — | 0110-giac-2.js |
| formClear | 6912 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6923 | 23 | — | 0110-giac-2.js |
| matrixCells | 6947 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6957 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6970 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6987 | 11 | — | 0110-giac-2.js |
| pasteValue | 7000 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7008 | 10 | — | 0110-giac-2.js |
| pastedValues | 7019 | 12 | — | 0110-giac-2.js |
| pasteText | 7033 | 6 | — | 0110-giac-2.js |
| clipApi | 7042 | 1 | — | 0110-giac-2.js |
| clipShow | 7045 | 4 | — | 0110-giac-2.js |
| clipLook | 7049 | 8 | — | 0110-giac-2.js |
| clipPaste | 7057 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7070 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7137 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7146 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7175 | 27 | — | 0110-giac-2.js |
| parseBlock | 7202 | 17 | — | 0110-giac-2.js |
| formPaste | 7219 | 42 | — | 0110-giac-2.js |
| splitTop | 7263 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7274 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7317 | 9 | — | 0110-giac-2.js |
| hasX | 7332 | 1 | — | 0110-giac-2.js |
| r6 | 7333 | 1 | — | 0110-giac-2.js |
| eqVars | 7334 | 4 | — | 0110-giac-2.js |
| formGraphable | 7338 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7358 | 12 | — | 0110-giac-2.js |
| around | 7370 | 1 | — | 0110-giac-2.js |
| pairText | 7371 | 1 | — | 0110-giac-2.js |
| formGraph | 7372 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7456 | 11 | — | 0120-giac-3.js |
| plotSystem | 7468 | 15 | — | 0120-giac-3.js |
| matrixRows | 7494 | 15 | — | 0120-giac-3.js |
| graphRoute | 7509 | 39 | — | 0120-giac-3.js |
| graphOf | 7548 | 23 | — | 0120-giac-3.js |
| graphLabel | 7572 | 2 | — | 0120-giac-3.js |
| plottable | 7579 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7588 | 1 | — | 0120-giac-3.js |
| beforeClose | 7590 | 4 | — | 0120-giac-3.js |
| selectBox | 7596 | 17 | — | 0120-giac-3.js |
| firstPart | 7615 | 1 | — | 0120-giac-3.js |
| referenceParts | 7629 | 1 | — | 0120-giac-3.js |
| referenceText | 7630 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7631 | 1 | — | 0120-giac-3.js |
| lineRefs | 7633 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7634 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7661 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7682 | 22 | — | 0120-giac-3.js |
| putAns | 7708 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7719 | 1 | — | 0120-giac-3.js |
| isOwnName | 7730 | 1 | — | 0120-giac-3.js |
| ansApart | 7731 | 1 | — | 0120-giac-3.js |
| ansFixed | 7732 | 12 | — | 0120-giac-3.js |
| ansNot | 7744 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7758 | 1 | — | 0120-giac-3.js |
| hasConstant | 7789 | 4 | — | 0120-giac-3.js |
| rowValue | 7794 | 9 | — | 0120-giac-3.js |
| insertText | 7806 | 1 | — | 0120-giac-3.js |
| wrapValue | 7807 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7810 | 7 | — | 0120-giac-3.js |
| roundHowText | 7818 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7824 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7830 | 1 | — | 0120-giac-3.js |
| sureZeros | 7835 | 5 | — | 0120-giac-3.js |
| farFrom | 7841 | 8 | — | 0120-giac-3.js |
| halfUlp | 7850 | 1 | — | 0120-giac-3.js |
| keptValue | 7858 | 8 | — | 0120-giac-3.js |
| applyUnc | 7868 | 1 | — | 0120-giac-3.js |
| settlePM | 7873 | 1 | — | 0120-giac-3.js |
| settleUnc | 7878 | 23 | — | 0120-giac-3.js |
| pmRight | 7918 | 1 | — | 0120-giac-3.js |
| lossKind | 7919 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7934 | 1 | — | 0120-giac-3.js |
| lossFound | 7938 | 18 | — | 0120-giac-3.js |
| settleLoss | 7958 | 35 | — | 0120-giac-3.js |
| lossPreview | 7995 | 6 | — | 0120-giac-3.js |
| decParts | 8003 | 1 | — | 0120-giac-3.js |
| sigDigits | 8005 | 1 | — | 0120-giac-3.js |
| roundSig | 8007 | 1 | — | 0120-giac-3.js |
| decAgree | 8009 | 1 | — | 0120-giac-3.js |
| curPrecision | 8011 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8015 | 1 | — | 0120-giac-3.js |
| ansBack | 8031 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8049 | 1 | — | 0120-giac-3.js |
| bigGet | 8055 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8058 | 1 | — | 0120-giac-3.js |
| bigTried | 8059 | 1 | — | 0120-giac-3.js |
| hpGet | 8060 | 1 | — | 0120-giac-3.js |
| selUnc | 8064 | 5 | — | 0120-giac-3.js |
| lineUsable | 8070 | 1 | — | 0120-giac-3.js |
| refApprox | 8072 | 7 | — | 0120-giac-3.js |
| refineRefs | 8083 | 36 | — | 0120-giac-3.js |
| askExact | 8125 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8133 | 10 | — | 0120-giac-3.js |
| knowSure | 8145 | 26 | — | 0120-giac-3.js |
| sureRefs | 8172 | 6 | — | 0120-giac-3.js |
| lineAgain | 8183 | 1 | — | 0120-giac-3.js |
| ungrouped | 8184 | 1 | — | 0120-giac-3.js |
| bigExact | 8185 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8226 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8238 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8244 | 4 | — | 0120-giac-3.js |
| insertResult | 8249 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8287 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8296 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8298 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8304 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8305 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8313 | 1 | — | 0120-giac-3.js |
| renderHistory | 8321 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8360 | 4 | — | 0120-giac-3.js |
| drawOlder | 8364 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8379 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8383 | 12 | — | 0120-giac-3.js |
| historyItem | 8396 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8459 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8485 | 16 | — | 0120-giac-3.js |
| oneItems | 8508 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8509 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8510 | 11 | — | 0120-giac-3.js |
| oneLines | 8521 | 14 | — | 0120-giac-3.js |
| edgeFade | 8537 | 6 | — | 0120-giac-3.js |
| fadeSel | 8547 | 1 | — | 0120-giac-3.js |
| fadesIn | 8548 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8561 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8573 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8604 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8656 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8657 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8665 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8700 | 1 | — | 0120-giac-3.js |
| historyMenu | 8701 | 93 | — | 0120-giac-3.js |
| functionOfX | 8797 | 8 | — | 0120-giac-3.js |
| outerParens | 8806 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8825 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8884 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8894 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8904 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8917 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8921 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8933 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8935 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8948 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8951 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8971 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8977 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8978 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8985 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9015 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9016 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9020 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9038 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9156 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9203 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9394 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9456 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9491 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9512 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10626 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10640 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10643 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10649 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10650 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10667 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10671 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10672 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10684 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10694 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10756 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10796 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10926 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10968 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10975 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10976 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10988 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10989 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10990 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10991 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10997 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11023 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11034 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11048 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11114 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11156 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11165 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11174 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11183 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11193 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11207 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11223 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11228 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11240 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11241 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11243 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11246 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11252 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11265 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11266 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11268 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11275 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11293 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11304 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11309 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11323 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11339 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11346 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11354 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11355 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11404 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11406 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11450 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11468 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11476 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11497 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11498 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11511 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11527 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11561 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11575 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11582 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11583 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11595 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11600 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11760 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11770 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11788 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11797 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11818 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11824 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11845 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11851 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11861 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11876 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11908 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11913 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11952 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11982 | 4 | — | 0150-a-line-of-the.js |
| layers | 11986 | 17 | — | 0150-a-line-of-the.js |
| panel | 12005 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12050 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12125 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12133 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12154 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12159 | 14 | — | 0160-examples.js |
| runStarter | 12173 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12183 | 1 | — | 0160-examples.js |
| useExample | 12325 | 5 | — | 0160-examples.js |
| openExamples | 12330 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12364 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12404 | 7 | — | 0170-catalogs.js |
| catName | 12448 | 1 | — | 0170-catalogs.js |
| openCatalog | 12567 | 73 | — | 0170-catalogs.js |
| localName | 12645 | 6 | — | 0170-catalogs.js |
| catalogRow | 12651 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12692 | 11 | — | 0170-catalogs.js |
| useItem | 12703 | 5 | — | 0170-catalogs.js |
| unitText | 12745 | 5 | — | 0170-catalogs.js |
| loadSugData | 12750 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12757 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12785 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12801 | 15 | — | 0170-catalogs.js |
| unitsIn | 12818 | 14 | — | 0170-catalogs.js |
| unitNote | 12832 | 1 | — | 0170-catalogs.js |
| conversionChips | 12870 | 13 | — | 0170-catalogs.js |
| nameChips | 12885 | 40 | — | 0170-catalogs.js |
| unitCategory | 12926 | 4 | — | 0170-catalogs.js |
| showSuggest | 12930 | 11 | — | 0170-catalogs.js |
| applySuggest | 12942 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12963 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13005 | 62 | — | 0170-catalogs.js |
| argContext | 13073 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13091 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13128 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13156 | 1 | — | 0180-plot.js |
| topParts | 13158 | 12 | — | 0180-plot.js |
| topEquals | 13171 | 9 | — | 0180-plot.js |
| polarText | 13181 | 1 | — | 0180-plot.js |
| lineItems | 13183 | 28 | — | 0180-plot.js |
| equal2dKey | 13215 | 1 | — | 0180-plot.js |
| equal2dFor | 13216 | 9 | — | 0180-plot.js |
| plotItems | 13225 | 7 | — | 0180-plot.js |
| itemDefines | 13235 | 1 | — | 0180-plot.js |
| boxKind | 13250 | 1 | — | 0180-plot.js |
| tRange | 13252 | 1 | — | 0180-plot.js |
| sampleCurve | 13254 | 27 | — | 0180-plot.js |
| marchCells | 13283 | 48 | — | 0180-plot.js |
| gridAxis | 13331 | 1 | — | 0180-plot.js |
| computeImplicit | 13333 | 50 | — | 0180-plot.js |
| implicitWindow | 13384 | 8 | — | 0180-plot.js |
| shownExpr | 13395 | 1 | — | 0180-plot.js |
| setItems | 13396 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13436 | 1 | — | 0190-sliders.js |
| sliderLetters | 13438 | 10 | — | 0190-sliders.js |
| withSliders | 13449 | 4 | — | 0190-sliders.js |
| sliderOf | 13456 | 9 | — | 0190-sliders.js |
| sliderSet | 13465 | 5 | — | 0190-sliders.js |
| sliderValues | 13470 | 5 | — | 0190-sliders.js |
| sliderShown | 13475 | 1 | — | 0190-sliders.js |
| sliderBox | 13478 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13606 | 22 | — | 0190-sliders.js |
| sliderGif | 13630 | 39 | — | 0190-sliders.js |
| frameWithBand | 13670 | 12 | — | 0190-sliders.js |
| closedCurve | 13684 | 6 | — | 0190-sliders.js |
| selfCrossings | 13696 | 35 | — | 0190-sliders.js |
| crossesItself | 13731 | 38 | — | 0190-sliders.js |
| overlapShare | 13772 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13808 | 1 | — | 0190-sliders.js |
| curveValue | 13809 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13825 | 23 | — | 0190-sliders.js |
| computeCurves | 13848 | 12 | — | 0190-sliders.js |
| curvesBox | 13861 | 8 | — | 0190-sliders.js |
| drawCurves | 13869 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13889 | 10 | — | 0190-sliders.js |
| openPlot | 13899 | 211 | — | 0190-sliders.js |
| openPlotWith | 14118 | 30 | — | 0190-sliders.js |
| askEngine | 14153 | 4 | — | 0190-sliders.js |
| askNumber | 14162 | 4 | — | 0190-sliders.js |
| askText | 14168 | 1 | — | 0190-sliders.js |
| withoutC | 14172 | 8 | — | 0190-sliders.js |
| applyPending | 14181 | 45 | — | 0190-sliders.js |
| compute | 14226 | 98 | — | 0190-sliders.js |
| autoView | 14324 | 50 | — | 0190-sliders.js |
| ctlRoom | 14375 | 4 | — | 0190-sliders.js |
| withoutRoom | 14380 | 5 | — | 0190-sliders.js |
| gifRoom | 14386 | 5 | — | 0190-sliders.js |
| niceStep | 14391 | 6 | — | 0190-sliders.js |
| fmt | 14398 | 7 | — | 0190-sliders.js |
| gridValues | 14407 | 8 | — | 0190-sliders.js |
| viewOk | 14416 | 4 | — | 0190-sliders.js |
| draw | 14420 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14531 | 27 | — | 0190-sliders.js |
| shortValue | 14560 | 10 | — | 0190-sliders.js |
| zoom | 14570 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14601 | 134 | — | 0190-sliders.js |
| showPoint | 14735 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14761 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14809 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14810 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14815 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14831 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14835 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14836 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14851 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14880 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14890 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14911 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14963 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14967 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14968 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14970 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14974 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14985 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14996 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15006 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15032 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15048 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15069 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15076 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15083 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15102 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15120 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15122 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15135 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15164 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15169 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15190 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15192 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15212 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15235 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15241 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15248 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15267 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15298 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15310 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15323 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15325 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15330 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15336 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15337 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15339 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15340 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15347 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15358 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15386 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15454 | 62 | — | 0230-area.js |
| syncAreaBox | 15517 | 8 | — | 0230-area.js |
| setAreaOpen | 15527 | 11 | — | 0230-area.js |
| revToggled | 15540 | 11 | — | 0230-area.js |
| revFailed | 15559 | 6 | — | 0230-area.js |
| revLit | 15565 | 1 | — | 0230-area.js |
| revTo3d | 15566 | 25 | — | 0230-area.js |
| revHint | 15593 | 13 | — | 0230-area.js |
| revReady | 15608 | 7 | — | 0230-area.js |
| buildShapes | 15619 | 27 | — | 0230-area.js |
| buildShapes2d | 15646 | 1 | — | 0230-area.js |
| drawShape2d | 15649 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15661 | 23 | — | 0230-area.js |
| areaG | 15684 | 1 | — | 0230-area.js |
| areaTyped | 15688 | 1 | — | 0230-area.js |
| areaPairChanged | 15689 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15761 | 16 | — | 0230-area.js |
| findCrossings | 15781 | 35 | — | 0230-area.js |
| crossingsOver | 15819 | 12 | — | 0230-area.js |
| niceNumber | 15833 | 14 | — | 0230-area.js |
| short | 15847 | 1 | — | 0230-area.js |
| splitRoots | 15849 | 8 | — | 0230-area.js |
| computeArea | 15860 | 11 | — | 0230-area.js |
| areaNotDrawn | 15872 | 10 | — | 0230-area.js |
| areaKey | 15883 | 4 | — | 0230-area.js |
| showAreaMode | 15887 | 7 | — | 0230-area.js |
| setAreaMode | 15894 | 11 | — | 0230-area.js |
| revealArea | 15906 | 9 | — | 0230-area.js |
| computeAreaOnly | 15916 | 75 | — | 0230-area.js |
| seriesY | 15993 | 11 | — | 0230-area.js |
| drawArea | 16004 | 88 | — | 0230-area.js |
| fmtK | 16093 | 5 | — | 0230-area.js |
| revState | 16099 | 4 | — | 0230-area.js |
| revUndoable | 16103 | 12 | — | 0230-area.js |
| revRestore | 16115 | 7 | — | 0230-area.js |
| revOpen | 16123 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16142 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16143 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16145 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16150 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16162 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16165 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16180 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16214 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16221 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16229 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16250 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16260 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16264 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16319 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16321 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16459 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16486 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16569 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16715 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16747 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16760 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16776 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16777 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16779 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16791 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16804 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16811 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16815 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16826 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17032 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17049 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17214 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17232 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17235 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17259 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17279 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17286 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17311 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17324 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17390 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17503 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17538 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17551 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17581 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17603 | 1 | — | 0260-volume.js |
| shapeTo3d | 17605 | 7 | — | 0260-volume.js |
| buildVolume3d | 17612 | 143 | — | 0260-volume.js |
| volumeAuto | 17757 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17769 | 6 | — | 0260-volume.js |
| drawSphere | 17777 | 26 | — | 0260-volume.js |
| clearVolume | 17804 | 8 | — | 0260-volume.js |
| setVolumeShade | 17814 | 15 | — | 0260-volume.js |
| solidNow | 17837 | 7 | — | 0260-volume.js |
| showSolidValues | 17844 | 17 | — | 0260-volume.js |
| solidRefresh | 17862 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17867 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17874 | 30 | — | 0260-volume.js |
| volumeSetup | 17905 | 10 | — | 0260-volume.js |
| realRegion | 17925 | 10 | — | 0260-volume.js |
| findRealRegion | 17935 | 58 | — | 0260-volume.js |
| signChanges | 17994 | 9 | — | 0260-volume.js |
| polar | 18003 | 1 | — | 0260-volume.js |
| regionExpr | 18006 | 6 | — | 0260-volume.js |
| regionNumeric | 18014 | 10 | — | 0260-volume.js |
| regionDigits | 18025 | 1 | — | 0260-volume.js |
| regionExact | 18031 | 1 | — | 0260-volume.js |
| regionIntegral | 18034 | 9 | — | 0260-volume.js |
| aboutValue | 18044 | 1 | — | 0260-volume.js |
| computeVolume | 18047 | 32 | — | 0260-volume.js |
| encOffer | 18082 | 9 | — | 0260-volume.js |
| computeSurface | 18093 | 64 | — | 0260-volume.js |
| encD | 18180 | 1 | — | 0260-volume.js |
| encGrid | 18182 | 5 | — | 0260-volume.js |
| encParts | 18188 | 22 | — | 0260-volume.js |
| encEdge | 18212 | 14 | — | 0260-volume.js |
| nearSimples | 18227 | 12 | — | 0260-volume.js |
| nearSimple | 18239 | 1 | — | 0260-volume.js |
| shiftSq | 18241 | 1 | — | 0260-volume.js |
| encValues | 18243 | 1 | — | 0260-volume.js |
| encRound | 18245 | 39 | — | 0260-volume.js |
| encRect | 18286 | 33 | — | 0260-volume.js |
| encSum | 18321 | 28 | — | 0260-volume.js |
| encNumeric | 18351 | 6 | — | 0260-volume.js |
| encText | 18358 | 12 | — | 0260-volume.js |
| encExpr | 18372 | 13 | — | 0260-volume.js |
| encIntegral | 18387 | 20 | — | 0260-volume.js |
| encRegion | 18410 | 34 | — | 0260-volume.js |
| computeEnclosed | 18445 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18535 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18536 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18549 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18561 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18582 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18584 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18684 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18757 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18774 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18774 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18776 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18783 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18798 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18806 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18812 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18846 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18856 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18868 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18952 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18958 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18967 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19046 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19048 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19057 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19082 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19113 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19179 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19199 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19212 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19223 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19224 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19230 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19288 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19289 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19289 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19290 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19291 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19292 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19293 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19330 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19344 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19345 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19351 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19375 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19384 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19419 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19426 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19429 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19436 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19454 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19458 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19484 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19491 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19496 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19497 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19684 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19697 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19747 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19755 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19771 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19805 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19823 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19824 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19831 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19837 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19849 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19854 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19869 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19888 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19909 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19959 | 10 | — | 0290-3d-plot-1.js |
| labText | 19970 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19973 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19974 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19985 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20000 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20005 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20024 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20039 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20068 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20070 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20072 | 1 | — | 0290-3d-plot-1.js |
| digits | 20074 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20084 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20088 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20095 | 29 | — | 0290-3d-plot-1.js |
| digText | 20125 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20134 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20136 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20138 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20142 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20154 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20234 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20243 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20259 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20266 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20439 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20466 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20495 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20516 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20528 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20541 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20554 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20612 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20615 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20644 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20722 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20753 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20794 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20839 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20846 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20852 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20861 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20866 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20872 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20873 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20874 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20878 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20879 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20880 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20888 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20940 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20964 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21021 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21051 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21084 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21108 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21115 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21174 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21181 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21392 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21411 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21454 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21457 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21458 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21460 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21464 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21470 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21585 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21634 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21654 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21789 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21802 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21859 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21980 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22145 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22188 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22389 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22410 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22412 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22423 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22442 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22473 | 1 | — | 0310-3d-plot-3.js |
| pp | 22475 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22478 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22485 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22495 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22502 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22540 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22580 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22588 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22595 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22625 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22627 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22634 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22651 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22665 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22740 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22855 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22925 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22954 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23007 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23032 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23091 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23103 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23355 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23359 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24146 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24159 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24180 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24211 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24431 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24432 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24434 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24443 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24444 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24446 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24449 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24450 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24456 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24467 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24468 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24481 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24514 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24528 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24548 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24571 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24595 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24616 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24631 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24651 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24677 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24688 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24712 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24725 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24751 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25288 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25294 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25296 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25315 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25373 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25377 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25383 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25391 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25403 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25609 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25612 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25615 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25616 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25617 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25643 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25650 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25662 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25671 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25691 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25714 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25720 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25724 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25743 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25781 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25825 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25859 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25861 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25862 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25868 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25870 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25882 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25895 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25907 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25918 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25937 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25950 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25972 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25979 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25991 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25996 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26041 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26069 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26084 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26121 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26189 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26409 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26434 | 14 | — | 0380-user-definitions.js |
| noteNames | 26449 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26468 | 8 | — | 0380-user-definitions.js |
| noArgument | 26477 | 1 | — | 0380-user-definitions.js |
| savedForm | 26479 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26484 | 30 | — | 0380-user-definitions.js |
| renameDef | 26518 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26529 | 5 | — | 0380-user-definitions.js |
| defsNow | 26535 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26541 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26557 | 1 | — | 0380-user-definitions.js |
| openDefs | 26558 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 26713 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26721 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26740 | 9 | — | 0390-exchange-rates.js |
| openRates | 26749 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26783 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26793 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26794 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26803 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26814 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26824 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26868 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26889 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26901 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26914 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26927 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26928 | 28 | — | 0400-history-search-selection.js |
| selKey | 26961 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26962 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26986 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27011 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27019 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27048 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27056 | 12 | — | 0400-history-search-selection.js |
| selMore | 27068 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27141 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27146 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27158 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27159 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27175 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27184 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27210 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27236 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27250 | 7 | — | 0410-memory-keys.js |
| showMemory | 27257 | 10 | — | 0410-memory-keys.js |
| memOp | 27273 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27291 | 3 | — | 0410-memory-keys.js |
| memAdd | 27296 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27364 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27378 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27383 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27400 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27410 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27416 | 5 | — | 0420-what-is-new.js |
| closeNews | 27423 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27424 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27480 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27503 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27504 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27507 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27518 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27520 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27549 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27559 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27564 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27573 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27623 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27625 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27641 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27650 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27659 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27677 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27699 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27717 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27726 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27743 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27746 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27752 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27761 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27771 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27782 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27806 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27827 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27828 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27842 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27848 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27854 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27869 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27973 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27980 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28008 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28014 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28023 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28030 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28037 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28039 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28045 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28050 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28055 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28056 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28057 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28066 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28071 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28082 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28089 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28113 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28116 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28133 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28164 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28171 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28174 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28177 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28181 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28192 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28211 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28430 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28448 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28450 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28458 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28461 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28470 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28477 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28484 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28512 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28513 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28517 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28529 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28543 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28605 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28638 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28726 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28739 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28772 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28836 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28838 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28876 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28883 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28885 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28886 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28888 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28888 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28890 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28892 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28895 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28899 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28899 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28901 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28902 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28903 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28905 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28907 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28920 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28924 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28925 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28929 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28988 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28998 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29008 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29106 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29180 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29229 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29303 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29343 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29349 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29407 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29414 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29416 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29436 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29437 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29438 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29440 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29443 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29444 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29490 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29505 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29509 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29515 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29521 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29567 | 1 | — | 0450-conversion.js |
| fuelFrom | 29568 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29571 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29590 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29592 | 5 | — | 0460-statistics-1.js |
| statNum | 29598 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29613 | 5 | — | 0460-statistics-1.js |
| statVal | 29622 | 4 | — | 0460-statistics-1.js |
| statPlain | 29634 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29645 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29657 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29669 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29682 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29689 | 4 | — | 0460-statistics-1.js |
| statMedian | 29699 | 1 | — | 0460-statistics-1.js |
| statSum | 29703 | 5 | — | 0460-statistics-1.js |
| statOne | 29709 | 17 | — | 0460-statistics-1.js |
| allSame | 29729 | 1 | — | 0460-statistics-1.js |
| statLine | 29732 | 17 | — | 0460-statistics-1.js |
| statR2 | 29751 | 10 | — | 0460-statistics-1.js |
| statModels | 29762 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29879 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29892 | 21 | — | 0460-statistics-1.js |
| slipKey | 29941 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29943 | 155 | — | 0460-statistics-1.js |
| importDecode | 30113 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30130 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30151 | 7 | — | 0460-statistics-1.js |
| importParse | 30159 | 33 | — | 0460-statistics-1.js |
| importFailText | 30192 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30203 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30218 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30293 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30317 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30323 | 2 | — | 0460-statistics-1.js |
| noteWord | 30327 | 1 | — | 0460-statistics-1.js |
| noteUses | 30329 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30343 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31017 | 9 | — | 0460-statistics-1.js |
| DISTS | 31027 | 7 | — | 0460-statistics-1.js |
| distCheck | 31036 | 7 | — | 0460-statistics-1.js |
| distPdf | 31044 | 14 | — | 0460-statistics-1.js |
| distMoments | 31079 | 7 | — | 0470-statistics-2.js |
| distRange | 31086 | 8 | — | 0470-statistics-2.js |
| distExpr | 31100 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31117 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31160 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31188 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31204 | 8 | — | 0470-statistics-2.js |
| tickNum | 31212 | 1 | — | 0470-statistics-2.js |
| binStep | 31216 | 10 | — | 0470-statistics-2.js |
| statPoly | 31227 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31248 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31250 | 1 | — | 0470-statistics-2.js |
| statsNow | 31256 | 1 | — | 0470-statistics-2.js |
| statsWith | 31263 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31275 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31298 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31312 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32054 | 5 | — | 0470-statistics-2.js |
| convertPane | 32061 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32068 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32492 | 1 | — | 0480-tools-1.js |
| toolMatches | 32493 | 6 | — | 0480-tools-1.js |
| toolTexts | 32504 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32517 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32526 | 4 | — | 0480-tools-1.js |
| toolMoment | 32535 | 1 | — | 0480-tools-1.js |
| toolCopy | 32536 | 1 | — | 0480-tools-1.js |
| toolKeep | 32537 | 1 | — | 0480-tools-1.js |
| toolMemo | 32539 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32540 | 1 | — | 0480-tools-1.js |
| itApi | 32541 | 8 | — | 0480-tools-1.js |
| loadCAD | 32550 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32556 | 4 | — | 0480-tools-1.js |
| cadApi | 32560 | 12 | — | 0480-tools-1.js |
| openCAD | 32572 | 4 | — | 0480-tools-1.js |
| pickCad | 32578 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32603 | 8 | — | 0480-tools-1.js |
| cadArrived | 32611 | 26 | — | 0480-tools-1.js |
| loadAR | 32638 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32641 | 4 | — | 0480-tools-1.js |
| arApi | 32647 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32654 | 3 | — | 0480-tools-1.js |
| loadTech | 32660 | 4 | — | 0480-tools-1.js |
| jsonOf | 32664 | 1 | — | 0480-tools-1.js |
| techApi | 32665 | 23 | — | 0480-tools-1.js |
| openTech | 32688 | 3 | — | 0480-tools-1.js |
| openToolLine | 32692 | 1 | — | 0480-tools-1.js |
| itKindOf | 32697 | 15 | — | 0480-tools-1.js |
| itWork | 32712 | 4 | — | 0480-tools-1.js |
| itPreview | 32717 | 8 | — | 0480-tools-1.js |
| itCommit | 32726 | 11 | — | 0480-tools-1.js |
| updateItBand | 32740 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32756 | 3 | — | 0480-tools-1.js |
| useTool | 32759 | 11 | — | 0480-tools-1.js |
| toolRow | 32770 | 5 | — | 0480-tools-1.js |
| openTools | 32775 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32841 | 2 | — | 0480-tools-1.js |
| PV | 32844 | 23 | — | 0480-tools-1.js |
| PHYS | 32869 | 144 | — | 0480-tools-1.js |
| sigDigits | 33014 | 8 | — | 0480-tools-1.js |
| sigRound | 33024 | 13 | — | 0480-tools-1.js |
| unitShow | 33038 | 1 | — | 0480-tools-1.js |
| supNum | 33039 | 1 | — | 0480-tools-1.js |
| unitDim | 33042 | 8 | — | 0480-tools-1.js |
| closedExpr | 33053 | 1 | — | 0480-tools-1.js |
| physValue | 33054 | 16 | — | 0480-tools-1.js |
| physParse | 33071 | 6 | — | 0480-tools-1.js |
| physSolve | 33078 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33120 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33315 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33316 | 1 | — | 0480-tools-1.js |
| prRng | 33319 | 5 | — | 0480-tools-1.js |
| prGcd | 33324 | 1 | — | 0480-tools-1.js |
| prQ | 33325 | 1 | — | 0480-tools-1.js |
| prQtext | 33326 | 1 | — | 0480-tools-1.js |
| prPoly | 33329 | 9 | — | 0480-tools-1.js |
| prMake | 33339 | 75 | — | 0480-tools-1.js |
| prSteps | 33415 | 1 | — | 0480-tools-1.js |
| prAsk | 33416 | 6 | — | 0480-tools-1.js |
| prAnswer | 33423 | 8 | — | 0480-tools-1.js |
| prParts | 33432 | 7 | — | 0480-tools-1.js |
| prJudge | 33440 | 23 | — | 0480-tools-1.js |
| prHint | 33464 | 11 | — | 0480-tools-1.js |
| prRedo | 33475 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33476 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33477 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33481 | 2 | — | 0480-tools-1.js |
| prIsIT | 33483 | 1 | — | 0480-tools-1.js |
| prSub | 33484 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33485 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33486 | 76 | — | 0480-tools-1.js |
| prAskIT | 33562 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33588 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33600 | 18 | — | 0480-tools-1.js |
| prHintIT | 33619 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33647 | 32 | — | 0480-tools-1.js |
| itGoName | 33795 | 6 | — | 0490-tools-2.js |
| itGo | 33801 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33806 | 23 | — | 0490-tools-2.js |
| openITIndex | 33829 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33843 | 13 | — | 0490-tools-2.js |
| prPrint | 33856 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33866 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33976 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34060 | 1 | — | 0490-tools-2.js |
| cardOf | 34069 | 1 | — | 0490-tools-2.js |
| levelName | 34070 | 1 | — | 0490-tools-2.js |
| openLearn | 34071 | 30 | — | 0490-tools-2.js |
| cardGraph | 34102 | 37 | — | 0490-tools-2.js |
| cardExample | 34143 | 18 | — | 0490-tools-2.js |
| cardSection | 34161 | 1 | — | 0490-tools-2.js |
| symLearned | 34178 | 1 | — | 0490-tools-2.js |
| symDictInto | 34179 | 26 | — | 0490-tools-2.js |
| symExample | 34209 | 7 | — | 0490-tools-2.js |
| symSlider | 34217 | 28 | — | 0490-tools-2.js |
| openSymCard | 34246 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34273 | 33 | — | 0490-tools-2.js |
| openCard | 34307 | 34 | — | 0490-tools-2.js |
| autoArgs | 34342 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34352 | 27 | — | 0490-tools-2.js |
| keyWhere | 34383 | 8 | — | 0490-tools-2.js |
| howShown | 34391 | 1 | — | 0490-tools-2.js |
| howGo | 34392 | 1 | — | 0490-tools-2.js |
| howRow | 34393 | 9 | — | 0490-tools-2.js |
| cardForLine | 34403 | 24 | — | 0490-tools-2.js |
| cardKeys | 34428 | 1 | — | 0490-tools-2.js |
| cardHow | 34433 | 7 | — | 0490-tools-2.js |
| lsE | 34441 | 1 | — | 0490-tools-2.js |
| lsS | 34442 | 1 | — | 0490-tools-2.js |
| ownText | 34444 | 1 | — | 0490-tools-2.js |
| lessonFill | 34455 | 10 | — | 0490-tools-2.js |
| prHow | 34467 | 1 | — | 0490-tools-2.js |
| unitSheet | 34470 | 10 | — | 0490-tools-2.js |
| newestLine | 34483 | 1 | — | 0490-tools-2.js |
| openToolId | 34484 | 1 | — | 0490-tools-2.js |
| open3dTry | 34485 | 7 | — | 0490-tools-2.js |
| needLine | 34492 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34493 | 36 | — | 0490-tools-2.js |
| openAppCard | 34529 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34548 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34553 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34561 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34573 | 8 | — | 0500-lists.js |
| openLists | 34581 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34591 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34658 | 2 | — | 0510-result-actions.js |
| copyActs | 34660 | 1 | — | 0510-result-actions.js |
| valueSheet | 34661 | 6 | — | 0510-result-actions.js |
| resultSheet | 34675 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34688 | 7 | — | 0510-result-actions.js |
| keepResult | 34702 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34876 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35084 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35126 | 1 | — | 0520-settings.js |
| updateChips | 35127 | 12 | — | 0520-settings.js |
| fitBar | 35147 | 6 | — | 0520-settings.js |
| fitEntry | 35167 | 15 | — | 0520-settings.js |
| fieldInSight | 35183 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35193 | 10 | — | 0520-settings.js |
| precisionOther | 35204 | 6 | — | 0520-settings.js |
| cycle | 35210 | 7 | — | 0520-settings.js |
| quickNow | 35221 | 1 | — | 0520-settings.js |
| quickSheet | 35222 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35244 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35266 | 5 | — | 0530-about.js |
| shareApp | 35272 | 6 | — | 0530-about.js |
| sendFeedback | 35280 | 9 | — | 0530-about.js |
| openAbout | 35289 | 51 | — | 0530-about.js |
| loadLicenses | 35341 | 10 | — | 0530-about.js |
| openLicenses | 35351 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35381 | 1 | — | 0540-pro.js |
| proPrompt | 35387 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35424 | 5 | — | 0540-pro.js |
| openTerms | 35432 | 1 | — | 0540-pro.js |
| cautionLine | 35438 | 4 | — | 0540-pro.js |
| joinSentences | 35443 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35448 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35460 | 1 | — | 0540-pro.js |
| PRO_LINE | 35462 | 24 | — | 0540-pro.js |
| PRO_INFO | 35487 | 32 | — | 0540-pro.js |
| proFeatures | 35523 | 7 | — | 0540-pro.js |
| proIco | 35553 | 6 | — | 0540-pro.js |
| freeFeatures | 35560 | 6 | — | 0540-pro.js |
| openPro | 35566 | 7 | — | 0540-pro.js |
| proStrip | 35577 | 18 | — | 0540-pro.js |
| fillPro | 35595 | 78 | — | 0540-pro.js |
| buyPro | 35673 | 4 | — | 0540-pro.js |
| restorePro | 35677 | 5 | — | 0540-pro.js |
| proChanged | 35683 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35699 | 30 | — | 0550-export.js |
| plainNumber | 35734 | 4 | — | 0550-export.js |
| clearHistImport | 35746 | 4 | histImport | 0550-export.js |
| importHistory | 35750 | 6 | histImport | 0550-export.js |
| csvContext | 35771 | 6 | — | 0550-export.js |
| readContext | 35777 | 13 | — | 0550-export.js |
| mapSnapshot | 35790 | 1 | — | 0550-export.js |
| fitFormOk | 35795 | 1 | — | 0550-export.js |
| histArith | 35796 | 1 | — | 0550-export.js |
| histValueOk | 35797 | 1 | — | 0550-export.js |
| saysExact | 35800 | 1 | — | 0550-export.js |
| keptValueOk | 35801 | 1 | — | 0550-export.js |
| histDec | 35809 | 1 | — | 0550-export.js |
| histKindCell | 35817 | 1 | — | 0550-export.js |
| histValueCell | 35825 | 1 | — | 0550-export.js |
| histSolFits | 35828 | 9 | — | 0550-export.js |
| histValueFits | 35840 | 21 | — | 0550-export.js |
| histToolFromFile | 35865 | 15 | — | 0550-export.js |
| exprForm | 35884 | 1 | — | 0550-export.js |
| histKeyExpr | 35885 | 1 | — | 0550-export.js |
| histFromComma | 35887 | 7 | — | 0550-export.js |
| histFromFile | 35898 | 6 | — | 0550-export.js |
| histExprFromFile | 35907 | 4 | — | 0550-export.js |
| histMinute | 35913 | 1 | — | 0550-export.js |
| histFileSame | 35926 | 23 | — | 0550-export.js |
| histAnswerKey | 35952 | 6 | — | 0550-export.js |
| histSameLine | 35961 | 2 | — | 0550-export.js |
| renumberRead | 35967 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35982 | 6 | — | 0550-export.js |
| parseHistoryFile | 35989 | 94 | — | 0550-export.js |
| histCsvKey | 36108 | 1 | — | 0550-export.js |
| readHistoryFile | 36117 | 85 | histPinned | 0550-export.js |
| historyFileText | 36206 | 1 | — | 0550-export.js |
| exportHistory | 36209 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36240 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36245 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36253 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36263 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36269 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36278 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36296 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36326 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36349 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36356 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36392 | 7 | — | 0570-back-pause.js |
| resetKeys | 36403 | 5 | — | 0570-back-pause.js |
| resetSheet | 36408 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36433 | 12 | — | 0570-back-pause.js |
| undoReady | 36447 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36451 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36453 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36456 | 7 | — | 0570-back-pause.js |
| resetAll | 36463 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36493 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36502 | 23 | — | 0570-back-pause.js |
| defsOf | 36525 | 1 | — | 0570-back-pause.js |
| namesGone | 36527 | 10 | — | 0570-back-pause.js |
| putBackLater | 36540 | 7 | — | 0570-back-pause.js |
| lostSheet | 36549 | 10 | — | 0570-back-pause.js |
| resetUndo | 36559 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36620 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36629 | 4 | — | 0570-back-pause.js |
| plainObj | 36633 | 1 | — | 0570-back-pause.js |
| keptInner | 36635 | 1 | — | 0570-back-pause.js |
| nameOk | 36637 | 1 | — | 0570-back-pause.js |
| textOk | 36638 | 1 | — | 0570-back-pause.js |
| defVarOk | 36639 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36640 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36643 | 2 | — | 0570-back-pause.js |
| backupValue | 36646 | 57 | — | 0570-back-pause.js |
| backupCheck | 36706 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36755 | 4 | — | 0570-back-pause.js |
| utf8Size | 36780 | 10 | — | 0570-back-pause.js |
| megabytes | 36790 | 1 | — | 0570-back-pause.js |
| groupedInt | 36791 | 1 | — | 0570-back-pause.js |
| backupOver | 36793 | 35 | — | 0570-back-pause.js |
| backupData | 36829 | 24 | — | 0570-back-pause.js |
| backupExport | 36853 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36890 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36904 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36922 | 13 | — | 0570-back-pause.js |
| backupArrived | 36936 | 7 | — | 0570-back-pause.js |
| backupSheet | 36944 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36974 | 1 | — | 0570-back-pause.js |
| defineEach | 36976 | 13 | — | 0570-back-pause.js |
| backupApply | 36989 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37040 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37041 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37074 | 3 | — | 0580-boot.js |
| activeSkin | 37077 | 1 | — | 0580-boot.js |
| skinFace | 37079 | 6 | — | 0580-boot.js |
| openSettingAt | 37086 | 8 | — | 0580-boot.js |
| openThemes | 37095 | 5 | — | 0580-boot.js |
| closeSkinTip | 37105 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37106 | 21 | skinTip | 0580-boot.js |
| tellBars | 37130 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37140 | 7 | — | 0580-boot.js |
| addKeyHint | 37148 | 4 | — | 0580-boot.js |
| syncKeyHints | 37152 | 6 | — | 0580-boot.js |
| fitKeyHints | 37160 | 13 | — | 0580-boot.js |
| applyTheme | 37174 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37205 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37229 | 19 | — | 0580-boot.js |
| chooseLanguage | 37251 | 5 | — | 0580-boot.js |
| langAutoLabel | 37257 | 5 | — | 0580-boot.js |
| langAutoNote | 37262 | 1 | — | 0580-boot.js |
| setLanguage | 37263 | 25 | — | 0580-boot.js |
| boot | 37312 | 29 | — | 0580-boot.js |
| startupMark | 37346 | 8 | — | 0580-boot.js |
| startEngine | 37354 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
