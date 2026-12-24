# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,596、ページの関数の一番上の関数 1,678、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23553 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31497 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30528 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24945 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5421 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23297 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26383 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32253 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28396 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14091 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35061 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17019 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25597 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22382 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9270 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19690 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33305 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21375 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20460 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17242 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22174 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11667 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30128 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26743 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33054 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16762 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17805 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4894 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16514 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14794 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11835 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28630 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11009 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2316 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2552 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26924 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8387 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27052 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30401 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 52 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 7 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12822 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37224 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5385 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5385 | 3 | 2 | commit, commitWork |
| skinTip | 37289 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5385 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12220 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12822 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35928 | 1 | 2 | clearHistImport, importHistory |
| S | 855 | 81 | 1 | openSettings |
| NF | 926 | 44 | 1 | applyNumFmt |
| commaMode | 926 | 34 | 1 | applyNumFmt |
| engineReady | 3513 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2360 | 6 | 1 | foldKeys |
| dualKeys | 2316 | 5 | 1 | applyDualKeys |
| histTouching | 1840 | 4 | 1 | histTouchEnd |
| rpnKeys | 2271 | 4 | 1 | buildKeypad |
| digitsSeen | 27834 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35441 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1825 | 2 | 1 | showPreview |
| progEl | 2488 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3513 | 2 | 1 | exprChanged |
| busyTimer | 5385 | 2 | 1 | commitWork |
| flashTimer | 5708 | 2 | 1 | flashRecorded |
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
| mlChanged | 2973 | 9 | — | 0080-elements-1.js |
| mlText | 2982 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2983 | 2 | — | 0080-elements-1.js |
| mlWords | 2986 | 5 | — | 0080-elements-1.js |
| mlInsert | 2992 | 10 | — | 0080-elements-1.js |
| mlAction | 3003 | 8 | — | 0080-elements-1.js |
| action | 3011 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3104 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3223 | 14 | — | 0080-elements-1.js |
| autosize | 3237 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3259 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3266 | 15 | — | 0080-elements-1.js |
| revealX | 3281 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3304 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3339 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3340 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3374 | 1 | — | 0086-key-modes.js |
| kmParen | 3376 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3382 | 5 | — | 0086-key-modes.js |
| kmBuild | 3387 | 12 | — | 0086-key-modes.js |
| kmTitle | 3399 | 1 | — | 0086-key-modes.js |
| kmChoose | 3400 | 5 | — | 0086-key-modes.js |
| kmSet | 3405 | 4 | — | 0086-key-modes.js |
| kmSync | 3410 | 22 | — | 0086-key-modes.js |
| kmLeave | 3433 | 1 | — | 0086-key-modes.js |
| focusExpr | 3434 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3447 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3466 | 9 | — | 0090-elements-2.js |
| givenExpr | 3482 | 21 | — | 0090-elements-2.js |
| normalizeField | 3503 | 7 | — | 0090-elements-2.js |
| noteField | 3520 | 9 | — | 0090-elements-2.js |
| stepField | 3529 | 13 | — | 0090-elements-2.js |
| syncTyping | 3544 | 1 | — | 0090-elements-2.js |
| exprChanged | 3545 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3566 | 1 | — | 0090-elements-2.js |
| asRead | 3567 | 1 | — | 0090-elements-2.js |
| treeProblem | 3569 | 17 | — | 0090-elements-2.js |
| isOpen | 3587 | 1 | — | 0090-elements-2.js |
| updateMathView | 3591 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3621 | 9 | — | 0090-elements-2.js |
| mathMarks | 3633 | 9 | — | 0090-elements-2.js |
| naturalSource | 3646 | 8 | — | 0090-elements-2.js |
| revealAt | 3654 | 10 | — | 0090-elements-2.js |
| revealIn | 3665 | 5 | — | 0090-elements-2.js |
| inputNotes | 3702 | 75 | — | 0090-elements-2.js |
| withNotes | 3779 | 10 | — | 0090-elements-2.js |
| previewFor | 3791 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3816 | 9 | — | 0090-elements-2.js |
| previewRefs | 3828 | 9 | — | 0090-elements-2.js |
| runPreview | 3837 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3874 | 16 | — | 0090-elements-2.js |
| shownText | 3891 | 6 | — | 0090-elements-2.js |
| displayResult | 3897 | 6 | — | 0090-elements-2.js |
| copyResultText | 3905 | 5 | — | 0090-elements-2.js |
| latexOf | 3913 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3947 | 20 | — | 0090-elements-2.js |
| ungroupText | 3969 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3975 | 4 | — | 0090-elements-2.js |
| resultText | 3979 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3990 | 40 | — | 0090-elements-2.js |
| supText | 4043 | 1 | — | 0090-elements-2.js |
| topApprox | 4045 | 13 | — | 0090-elements-2.js |
| resultLines | 4059 | 7 | — | 0090-elements-2.js |
| hasUnits | 4067 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4073 | 7 | — | 0090-elements-2.js |
| numberNodes | 4083 | 41 | — | 0090-elements-2.js |
| plainInto | 4125 | 14 | — | 0090-elements-2.js |
| groupText | 4145 | 14 | — | 0090-elements-2.js |
| mathWords | 4163 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4227 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4258 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4295 | 7 | — | 0090-elements-2.js |
| showResult | 4302 | 20 | — | 0090-elements-2.js |
| showReply | 4322 | 1 | — | 0090-elements-2.js |
| fitLines | 4325 | 33 | — | 0090-elements-2.js |
| isMathWord | 4361 | 1 | — | 0090-elements-2.js |
| mathResult | 4364 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4575 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4576 | 6 | — | 0090-elements-2.js |
| argNames | 4646 | 7 | — | 0090-elements-2.js |
| kindText | 4653 | 7 | — | 0090-elements-2.js |
| localMessage | 4662 | 16 | — | 0090-elements-2.js |
| sayable | 4686 | 1 | — | 0090-elements-2.js |
| POLE | 4687 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4688 | 1 | — | 0090-elements-2.js |
| typedCall | 4690 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4694 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4705 | 1 | — | 0100-giac-1.js |
| casKind | 4709 | 4 | — | 0100-giac-1.js |
| lateReply | 4713 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4715 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4726 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4727 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4737 | 7 | — | 0100-giac-1.js |
| casHint | 4745 | 13 | — | 0100-giac-1.js |
| casLoad | 4761 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4765 | 9 | — | 0100-giac-1.js |
| casFailText | 4776 | 1 | — | 0100-giac-1.js |
| casPlain | 4783 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4784 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4789 | 6 | — | 0100-giac-1.js |
| casChecks | 4798 | 1 | — | 0100-giac-1.js |
| casSame | 4799 | 1 | — | 0100-giac-1.js |
| casClose | 4799 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4800 | 1 | — | 0100-giac-1.js |
| casCheck | 4800 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4807 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4837 | 21 | — | 0100-giac-1.js |
| casAngled | 4863 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4869 | 12 | — | 0100-giac-1.js |
| casSigned | 4884 | 9 | — | 0100-giac-1.js |
| casTry | 4894 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5040 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5063 | 64 | — | 0100-giac-1.js |
| whyNone | 5128 | 6 | — | 0100-giac-1.js |
| topArgs | 5135 | 10 | — | 0100-giac-1.js |
| orderNote | 5147 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5150 | 1 | — | 0100-giac-1.js |
| engineForm | 5151 | 1 | — | 0100-giac-1.js |
| exactAgain | 5162 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5173 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5211 | 15 | — | 0100-giac-1.js |
| quantityName | 5226 | 1 | — | 0100-giac-1.js |
| dimText | 5228 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5240 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5245 | 25 | — | 0100-giac-1.js |
| showPreview | 5278 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5290 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5291 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5292 | 36 | — | 0100-giac-1.js |
| inchHint | 5331 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5342 | 1 | — | 0100-giac-1.js |
| symbolNote | 5345 | 21 | — | 0100-giac-1.js |
| inchNote | 5366 | 11 | — | 0100-giac-1.js |
| cutMessage | 5378 | 6 | — | 0100-giac-1.js |
| commit | 5402 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5418 | 3 | — | 0100-giac-1.js |
| commitWork | 5421 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5702 | 1 | — | 0100-giac-1.js |
| keptStale | 5703 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5705 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5709 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5719 | 12 | — | 0100-giac-1.js |
| keepLine | 5731 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5772 | 20 | — | 0100-giac-1.js |
| releaseKept | 5794 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5826 | 1 | — | 0100-giac-1.js |
| keptCut | 5833 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5884 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5909 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5919 | 16 | — | 0100-giac-1.js |
| definitionMade | 5935 | 25 | — | 0100-giac-1.js |
| setInput | 5960 | 12 | — | 0100-giac-1.js |
| hasAns | 5978 | 1 | — | 0110-giac-2.js |
| ansResolved | 5979 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6000 | 7 | — | 0110-giac-2.js |
| announce | 6032 | 7 | — | 0110-giac-2.js |
| formBoxes | 6065 | 1 | — | 0110-giac-2.js |
| cfRow | 6067 | 1 | — | 0110-giac-2.js |
| cfCol | 6068 | 1 | — | 0110-giac-2.js |
| cfOp | 6069 | 1 | — | 0110-giac-2.js |
| cfBig | 6070 | 1 | — | 0110-giac-2.js |
| cfT | 6071 | 1 | — | 0110-giac-2.js |
| cfLbl | 6072 | 1 | — | 0110-giac-2.js |
| textWidth | 6172 | 1 | — | 0110-giac-2.js |
| cfTeX | 6174 | 1 | — | 0110-giac-2.js |
| renderTeX | 6175 | 4 | — | 0110-giac-2.js |
| scanBox | 6183 | 11 | — | 0110-giac-2.js |
| boxText | 6195 | 5 | — | 0110-giac-2.js |
| asUnknown | 6203 | 5 | — | 0110-giac-2.js |
| formUnknown | 6211 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6213 | 9 | — | 0110-giac-2.js |
| formVar | 6223 | 5 | — | 0110-giac-2.js |
| formValue | 6228 | 10 | — | 0110-giac-2.js |
| eqNames | 6239 | 4 | — | 0110-giac-2.js |
| countEq | 6243 | 1 | — | 0110-giac-2.js |
| formProblems | 6245 | 36 | — | 0110-giac-2.js |
| formMissing | 6282 | 9 | — | 0110-giac-2.js |
| openForm | 6292 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6415 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6477 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6501 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6551 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6555 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6590 | 7 | — | 0110-giac-2.js |
| showCellPos | 6597 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6602 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6631 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6641 | 1 | — | 0110-giac-2.js |
| buildEquations | 6642 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6676 | 2 | — | 0110-giac-2.js |
| removeEquation | 6678 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6689 | 6 | — | 0110-giac-2.js |
| eqSide | 6696 | 5 | — | 0110-giac-2.js |
| solveExpr | 6701 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6715 | 4 | — | 0110-giac-2.js |
| closeForm | 6719 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6731 | 4 | — | 0110-giac-2.js |
| focusBox | 6738 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6747 | 11 | — | 0110-giac-2.js |
| formEnter | 6761 | 17 | — | 0110-giac-2.js |
| formChanged | 6778 | 68 | — | 0110-giac-2.js |
| revealResult | 6850 | 14 | — | 0110-giac-2.js |
| formInsert | 6865 | 17 | — | 0110-giac-2.js |
| formCalculate | 6882 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6915 | 8 | — | 0110-giac-2.js |
| formRestore | 6923 | 8 | — | 0110-giac-2.js |
| formRemember | 6932 | 19 | — | 0110-giac-2.js |
| keepDraft | 6954 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6959 | 5 | — | 0110-giac-2.js |
| formStep | 6965 | 14 | — | 0110-giac-2.js |
| formClear | 6979 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6990 | 23 | — | 0110-giac-2.js |
| matrixCells | 7014 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7024 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7037 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7054 | 11 | — | 0110-giac-2.js |
| pasteValue | 7067 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7075 | 10 | — | 0110-giac-2.js |
| pastedValues | 7086 | 12 | — | 0110-giac-2.js |
| pasteText | 7100 | 6 | — | 0110-giac-2.js |
| clipApi | 7109 | 1 | — | 0110-giac-2.js |
| clipShow | 7112 | 4 | — | 0110-giac-2.js |
| clipLook | 7116 | 8 | — | 0110-giac-2.js |
| clipPaste | 7124 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7137 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7204 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7213 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7242 | 27 | — | 0110-giac-2.js |
| parseBlock | 7269 | 17 | — | 0110-giac-2.js |
| formPaste | 7286 | 42 | — | 0110-giac-2.js |
| splitTop | 7330 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7341 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7384 | 9 | — | 0110-giac-2.js |
| hasX | 7399 | 1 | — | 0110-giac-2.js |
| r6 | 7400 | 1 | — | 0110-giac-2.js |
| eqVars | 7401 | 4 | — | 0110-giac-2.js |
| formGraphable | 7405 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7425 | 12 | — | 0110-giac-2.js |
| around | 7437 | 1 | — | 0110-giac-2.js |
| pairText | 7438 | 1 | — | 0110-giac-2.js |
| formGraph | 7439 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7523 | 11 | — | 0120-giac-3.js |
| plotSystem | 7535 | 15 | — | 0120-giac-3.js |
| matrixRows | 7561 | 15 | — | 0120-giac-3.js |
| graphRoute | 7576 | 39 | — | 0120-giac-3.js |
| graphOf | 7615 | 23 | — | 0120-giac-3.js |
| graphLabel | 7639 | 2 | — | 0120-giac-3.js |
| plottable | 7646 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7655 | 1 | — | 0120-giac-3.js |
| beforeClose | 7657 | 4 | — | 0120-giac-3.js |
| selectBox | 7663 | 17 | — | 0120-giac-3.js |
| firstPart | 7682 | 1 | — | 0120-giac-3.js |
| referenceParts | 7696 | 1 | — | 0120-giac-3.js |
| referenceText | 7697 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7698 | 1 | — | 0120-giac-3.js |
| lineRefs | 7700 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7701 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7728 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7749 | 22 | — | 0120-giac-3.js |
| putAns | 7775 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7786 | 1 | — | 0120-giac-3.js |
| isOwnName | 7797 | 1 | — | 0120-giac-3.js |
| ansApart | 7798 | 1 | — | 0120-giac-3.js |
| ansFixed | 7799 | 12 | — | 0120-giac-3.js |
| ansNot | 7811 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7825 | 1 | — | 0120-giac-3.js |
| hasConstant | 7856 | 4 | — | 0120-giac-3.js |
| rowValue | 7861 | 9 | — | 0120-giac-3.js |
| insertText | 7873 | 1 | — | 0120-giac-3.js |
| wrapValue | 7874 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7877 | 7 | — | 0120-giac-3.js |
| roundHowText | 7885 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7891 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7897 | 1 | — | 0120-giac-3.js |
| sureZeros | 7902 | 5 | — | 0120-giac-3.js |
| farFrom | 7908 | 8 | — | 0120-giac-3.js |
| halfUlp | 7917 | 1 | — | 0120-giac-3.js |
| keptValue | 7925 | 8 | — | 0120-giac-3.js |
| applyUnc | 7935 | 1 | — | 0120-giac-3.js |
| settlePM | 7940 | 1 | — | 0120-giac-3.js |
| settleUnc | 7945 | 23 | — | 0120-giac-3.js |
| pmRight | 7985 | 1 | — | 0120-giac-3.js |
| lossKind | 7986 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8001 | 1 | — | 0120-giac-3.js |
| lossFound | 8005 | 18 | — | 0120-giac-3.js |
| settleLoss | 8025 | 35 | — | 0120-giac-3.js |
| lossPreview | 8062 | 6 | — | 0120-giac-3.js |
| decParts | 8070 | 1 | — | 0120-giac-3.js |
| sigDigits | 8072 | 1 | — | 0120-giac-3.js |
| roundSig | 8074 | 1 | — | 0120-giac-3.js |
| decAgree | 8076 | 1 | — | 0120-giac-3.js |
| curPrecision | 8078 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8082 | 1 | — | 0120-giac-3.js |
| ansBack | 8098 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8116 | 1 | — | 0120-giac-3.js |
| bigGet | 8122 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8125 | 1 | — | 0120-giac-3.js |
| bigTried | 8126 | 1 | — | 0120-giac-3.js |
| hpGet | 8127 | 1 | — | 0120-giac-3.js |
| selUnc | 8131 | 5 | — | 0120-giac-3.js |
| lineUsable | 8137 | 1 | — | 0120-giac-3.js |
| refApprox | 8139 | 7 | — | 0120-giac-3.js |
| refineRefs | 8150 | 36 | — | 0120-giac-3.js |
| askExact | 8192 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8200 | 10 | — | 0120-giac-3.js |
| knowSure | 8212 | 26 | — | 0120-giac-3.js |
| sureRefs | 8239 | 6 | — | 0120-giac-3.js |
| lineAgain | 8250 | 1 | — | 0120-giac-3.js |
| ungrouped | 8251 | 1 | — | 0120-giac-3.js |
| bigExact | 8252 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8293 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8305 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8311 | 4 | — | 0120-giac-3.js |
| insertResult | 8316 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8354 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8363 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8365 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8371 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8372 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8380 | 1 | — | 0120-giac-3.js |
| renderHistory | 8388 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8427 | 4 | — | 0120-giac-3.js |
| drawOlder | 8431 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8446 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8450 | 12 | — | 0120-giac-3.js |
| historyItem | 8463 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8526 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8552 | 16 | — | 0120-giac-3.js |
| oneItems | 8575 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8576 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8577 | 11 | — | 0120-giac-3.js |
| oneLines | 8588 | 14 | — | 0120-giac-3.js |
| edgeFade | 8604 | 6 | — | 0120-giac-3.js |
| fadeSel | 8614 | 1 | — | 0120-giac-3.js |
| fadesIn | 8615 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8628 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8640 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8671 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8723 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8724 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8732 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8767 | 1 | — | 0120-giac-3.js |
| historyMenu | 8768 | 93 | — | 0120-giac-3.js |
| functionOfX | 8864 | 8 | — | 0120-giac-3.js |
| outerParens | 8873 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8892 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8951 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8961 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8971 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8984 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8988 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9000 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9002 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9015 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9018 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9038 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9044 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9045 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9052 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9082 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9083 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9087 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9105 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9223 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9270 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9461 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9523 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9558 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9579 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10693 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10707 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10710 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10716 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10717 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10734 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10738 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10739 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10751 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10761 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10823 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10863 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10993 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11035 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11042 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11043 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11055 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11056 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11057 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11058 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11064 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11090 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11101 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11115 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11181 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11223 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11232 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11241 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11250 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11260 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11274 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11290 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11295 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11307 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11308 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11310 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11313 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11319 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11332 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11333 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11335 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11342 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11360 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11371 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11376 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11390 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11406 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11413 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11421 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11422 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11471 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11473 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11517 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11535 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11543 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11564 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11565 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11578 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11594 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11628 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11642 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11649 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11650 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11662 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11667 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11827 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11837 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11855 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11864 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11885 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11891 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11912 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11918 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11928 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11943 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11975 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11980 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12019 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12049 | 4 | — | 0150-a-line-of-the.js |
| layers | 12053 | 17 | — | 0150-a-line-of-the.js |
| panel | 12072 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12117 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12192 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12200 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12221 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12226 | 14 | — | 0160-examples.js |
| runStarter | 12240 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12250 | 1 | — | 0160-examples.js |
| useExample | 12392 | 5 | — | 0160-examples.js |
| openExamples | 12397 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12431 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12471 | 7 | — | 0170-catalogs.js |
| catName | 12515 | 1 | — | 0170-catalogs.js |
| openCatalog | 12668 | 73 | — | 0170-catalogs.js |
| localName | 12746 | 8 | — | 0170-catalogs.js |
| catalogRow | 12754 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12795 | 11 | — | 0170-catalogs.js |
| useItem | 12806 | 5 | — | 0170-catalogs.js |
| unitText | 12848 | 5 | — | 0170-catalogs.js |
| loadSugData | 12853 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12860 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12888 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12904 | 15 | — | 0170-catalogs.js |
| unitsIn | 12921 | 14 | — | 0170-catalogs.js |
| unitNote | 12935 | 1 | — | 0170-catalogs.js |
| conversionChips | 12973 | 13 | — | 0170-catalogs.js |
| nameChips | 12988 | 40 | — | 0170-catalogs.js |
| unitCategory | 13029 | 4 | — | 0170-catalogs.js |
| showSuggest | 13033 | 11 | — | 0170-catalogs.js |
| applySuggest | 13045 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13066 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13108 | 62 | — | 0170-catalogs.js |
| argContext | 13176 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13194 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13231 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13259 | 1 | — | 0180-plot.js |
| topParts | 13261 | 12 | — | 0180-plot.js |
| topEquals | 13274 | 9 | — | 0180-plot.js |
| polarText | 13284 | 1 | — | 0180-plot.js |
| lineItems | 13286 | 28 | — | 0180-plot.js |
| equal2dKey | 13318 | 1 | — | 0180-plot.js |
| equal2dFor | 13319 | 9 | — | 0180-plot.js |
| plotItems | 13328 | 7 | — | 0180-plot.js |
| itemDefines | 13338 | 1 | — | 0180-plot.js |
| boxKind | 13353 | 1 | — | 0180-plot.js |
| tRange | 13355 | 1 | — | 0180-plot.js |
| sampleCurve | 13357 | 28 | — | 0180-plot.js |
| marchCells | 13387 | 48 | — | 0180-plot.js |
| gridAxis | 13435 | 1 | — | 0180-plot.js |
| computeImplicit | 13437 | 50 | — | 0180-plot.js |
| implicitWindow | 13488 | 8 | — | 0180-plot.js |
| shownExpr | 13499 | 1 | — | 0180-plot.js |
| setItems | 13500 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13540 | 1 | — | 0190-sliders.js |
| fkLetters | 13543 | 4 | — | 0190-sliders.js |
| sliderLetters | 13547 | 10 | — | 0190-sliders.js |
| withSliders | 13558 | 4 | — | 0190-sliders.js |
| sliderOf | 13565 | 9 | — | 0190-sliders.js |
| sliderSet | 13574 | 5 | — | 0190-sliders.js |
| sliderValues | 13579 | 5 | — | 0190-sliders.js |
| sliderShown | 13584 | 1 | — | 0190-sliders.js |
| sliderBox | 13587 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13715 | 22 | — | 0190-sliders.js |
| sliderGif | 13739 | 39 | — | 0190-sliders.js |
| frameWithBand | 13779 | 12 | — | 0190-sliders.js |
| closedCurve | 13793 | 6 | — | 0190-sliders.js |
| selfCrossings | 13805 | 35 | — | 0190-sliders.js |
| crossesItself | 13840 | 38 | — | 0190-sliders.js |
| polarCover | 13887 | 40 | — | 0190-sliders.js |
| overlapShare | 13927 | 38 | — | 0190-sliders.js |
| polarAreaParts | 13967 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 13998 | 1 | — | 0190-sliders.js |
| curveValue | 13999 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14017 | 23 | — | 0190-sliders.js |
| computeCurves | 14040 | 12 | — | 0190-sliders.js |
| curvesBox | 14053 | 8 | — | 0190-sliders.js |
| drawCurves | 14061 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14081 | 10 | — | 0190-sliders.js |
| openPlot | 14091 | 212 | — | 0190-sliders.js |
| openPlotWith | 14311 | 30 | — | 0190-sliders.js |
| askEngine | 14346 | 4 | — | 0190-sliders.js |
| askNumber | 14355 | 4 | — | 0190-sliders.js |
| askText | 14361 | 1 | — | 0190-sliders.js |
| withoutC | 14365 | 8 | — | 0190-sliders.js |
| applyPending | 14374 | 45 | — | 0190-sliders.js |
| compute | 14419 | 98 | — | 0190-sliders.js |
| autoView | 14517 | 50 | — | 0190-sliders.js |
| ctlRoom | 14568 | 4 | — | 0190-sliders.js |
| withoutRoom | 14573 | 5 | — | 0190-sliders.js |
| gifRoom | 14579 | 5 | — | 0190-sliders.js |
| niceStep | 14584 | 6 | — | 0190-sliders.js |
| fmt | 14591 | 7 | — | 0190-sliders.js |
| gridValues | 14600 | 8 | — | 0190-sliders.js |
| viewOk | 14609 | 4 | — | 0190-sliders.js |
| draw | 14613 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14724 | 27 | — | 0190-sliders.js |
| shortValue | 14753 | 10 | — | 0190-sliders.js |
| zoom | 14763 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14794 | 134 | — | 0190-sliders.js |
| showPoint | 14928 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14954 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15002 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15003 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15008 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15024 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15028 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15029 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15044 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15073 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15083 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15104 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15156 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15163 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15167 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15178 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15189 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15199 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15225 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15241 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15262 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15269 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15276 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15295 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15313 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15315 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15328 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15355 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15357 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15362 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15375 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15385 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15405 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15428 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15434 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15441 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15460 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15491 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15503 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15516 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15518 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15523 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15529 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15530 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15532 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15533 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15540 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15551 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15579 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15647 | 62 | — | 0230-area.js |
| syncAreaBox | 15710 | 8 | — | 0230-area.js |
| setAreaOpen | 15720 | 11 | — | 0230-area.js |
| revToggled | 15733 | 11 | — | 0230-area.js |
| revFailed | 15752 | 6 | — | 0230-area.js |
| revLit | 15758 | 1 | — | 0230-area.js |
| revTo3d | 15759 | 25 | — | 0230-area.js |
| revHint | 15786 | 13 | — | 0230-area.js |
| revReady | 15801 | 7 | — | 0230-area.js |
| buildShapes | 15812 | 27 | — | 0230-area.js |
| buildShapes2d | 15839 | 1 | — | 0230-area.js |
| drawShape2d | 15842 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15854 | 23 | — | 0230-area.js |
| areaG | 15877 | 1 | — | 0230-area.js |
| areaTyped | 15881 | 1 | — | 0230-area.js |
| areaPairChanged | 15882 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15954 | 16 | — | 0230-area.js |
| findCrossings | 15974 | 35 | — | 0230-area.js |
| crossingsOver | 16012 | 12 | — | 0230-area.js |
| niceNumber | 16026 | 14 | — | 0230-area.js |
| short | 16040 | 1 | — | 0230-area.js |
| splitRoots | 16042 | 8 | — | 0230-area.js |
| computeArea | 16053 | 11 | — | 0230-area.js |
| areaNotDrawn | 16065 | 10 | — | 0230-area.js |
| areaKey | 16076 | 4 | — | 0230-area.js |
| showAreaMode | 16080 | 7 | — | 0230-area.js |
| setAreaMode | 16087 | 11 | — | 0230-area.js |
| revealArea | 16099 | 9 | — | 0230-area.js |
| computeAreaOnly | 16109 | 75 | — | 0230-area.js |
| seriesY | 16186 | 11 | — | 0230-area.js |
| drawArea | 16197 | 88 | — | 0230-area.js |
| fmtK | 16286 | 5 | — | 0230-area.js |
| revState | 16292 | 4 | — | 0230-area.js |
| revUndoable | 16296 | 12 | — | 0230-area.js |
| revRestore | 16308 | 7 | — | 0230-area.js |
| revOpen | 16316 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16335 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16336 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16338 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16343 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16355 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16358 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16373 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16407 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16414 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16422 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16443 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16453 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16457 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16512 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16514 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16652 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16679 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16762 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16908 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16940 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16953 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16969 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16970 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16972 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16984 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16997 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17004 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17008 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17019 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17225 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17242 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17407 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17425 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17428 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17452 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17472 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17479 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17504 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17517 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17583 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17696 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17731 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17744 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17774 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17796 | 1 | — | 0260-volume.js |
| shapeTo3d | 17798 | 7 | — | 0260-volume.js |
| buildVolume3d | 17805 | 143 | — | 0260-volume.js |
| volumeAuto | 17950 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17962 | 6 | — | 0260-volume.js |
| drawSphere | 17970 | 26 | — | 0260-volume.js |
| clearVolume | 17997 | 8 | — | 0260-volume.js |
| setVolumeShade | 18007 | 15 | — | 0260-volume.js |
| solidNow | 18030 | 7 | — | 0260-volume.js |
| showSolidValues | 18037 | 17 | — | 0260-volume.js |
| solidRefresh | 18055 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18060 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18067 | 30 | — | 0260-volume.js |
| volumeSetup | 18098 | 10 | — | 0260-volume.js |
| realRegion | 18118 | 10 | — | 0260-volume.js |
| findRealRegion | 18128 | 58 | — | 0260-volume.js |
| signChanges | 18187 | 9 | — | 0260-volume.js |
| polar | 18196 | 1 | — | 0260-volume.js |
| regionExpr | 18199 | 6 | — | 0260-volume.js |
| regionNumeric | 18207 | 10 | — | 0260-volume.js |
| regionDigits | 18218 | 1 | — | 0260-volume.js |
| regionExact | 18224 | 1 | — | 0260-volume.js |
| regionIntegral | 18227 | 9 | — | 0260-volume.js |
| aboutValue | 18237 | 1 | — | 0260-volume.js |
| computeVolume | 18240 | 32 | — | 0260-volume.js |
| encOffer | 18275 | 9 | — | 0260-volume.js |
| computeSurface | 18286 | 64 | — | 0260-volume.js |
| encD | 18373 | 1 | — | 0260-volume.js |
| encGrid | 18375 | 5 | — | 0260-volume.js |
| encParts | 18381 | 22 | — | 0260-volume.js |
| encEdge | 18405 | 14 | — | 0260-volume.js |
| nearSimples | 18420 | 12 | — | 0260-volume.js |
| nearSimple | 18432 | 1 | — | 0260-volume.js |
| shiftSq | 18434 | 1 | — | 0260-volume.js |
| encValues | 18436 | 1 | — | 0260-volume.js |
| encRound | 18438 | 39 | — | 0260-volume.js |
| encRect | 18479 | 33 | — | 0260-volume.js |
| encSum | 18514 | 28 | — | 0260-volume.js |
| encNumeric | 18544 | 6 | — | 0260-volume.js |
| encText | 18551 | 12 | — | 0260-volume.js |
| encExpr | 18565 | 13 | — | 0260-volume.js |
| encIntegral | 18580 | 20 | — | 0260-volume.js |
| encRegion | 18603 | 34 | — | 0260-volume.js |
| computeEnclosed | 18638 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18728 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18729 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18742 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18754 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18775 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18777 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18877 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18950 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18967 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18967 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18969 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18976 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18991 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18999 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19005 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19039 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19049 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19061 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19145 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19151 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19160 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19239 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19241 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19250 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19275 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19306 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19372 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19392 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19405 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19416 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19417 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19423 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19481 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19482 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19482 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19483 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19484 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19485 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19486 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19523 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19537 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19538 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19544 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19568 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19577 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19612 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19619 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19622 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19629 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19647 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19651 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19677 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19684 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19689 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19690 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19878 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19891 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19941 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19949 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19965 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19999 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20017 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20018 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20025 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20031 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20043 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20048 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20063 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20082 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20103 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20153 | 10 | — | 0290-3d-plot-1.js |
| labText | 20164 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20167 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20168 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20179 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20194 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20199 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20218 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20233 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20262 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20264 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20266 | 1 | — | 0290-3d-plot-1.js |
| digits | 20268 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20278 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20282 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20289 | 29 | — | 0290-3d-plot-1.js |
| digText | 20319 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20328 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20330 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20332 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20336 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20348 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20428 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20437 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20453 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20460 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20633 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20660 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20689 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20710 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20722 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20735 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20748 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20806 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20809 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20838 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20916 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20947 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20988 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21033 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21040 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21046 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21055 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21060 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21066 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21067 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21068 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21072 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21073 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21074 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21082 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21134 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21158 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21215 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21245 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21278 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21302 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21309 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21368 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21375 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21586 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21605 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21648 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21651 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21652 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21654 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21658 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21664 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21779 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21828 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21848 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21983 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21996 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22053 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22174 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22339 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22382 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22583 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22604 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22606 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22617 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22636 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22667 | 1 | — | 0310-3d-plot-3.js |
| pp | 22669 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22672 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22679 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22689 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22696 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22734 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22774 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22782 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22789 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22819 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22821 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22828 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22845 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22859 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22934 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23049 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23119 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23148 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23201 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23226 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23285 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23297 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23549 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23553 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24340 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24353 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24374 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24405 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24625 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24626 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24628 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24637 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24638 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24640 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24643 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24644 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24650 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24661 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24662 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24675 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24708 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24722 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24742 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24765 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24789 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24810 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24825 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24845 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24871 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24882 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24906 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24919 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24945 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25482 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25488 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25490 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25509 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25567 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25571 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25577 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25585 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25597 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25803 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25806 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25809 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25810 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25811 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25837 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25844 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25856 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25865 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25885 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25908 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25914 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25918 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25937 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25975 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26019 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26053 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26055 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26056 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26062 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26064 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26076 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26089 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26101 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26112 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26131 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26144 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26166 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26173 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26185 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26190 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26235 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26263 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26278 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26315 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26383 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26603 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26628 | 14 | — | 0380-user-definitions.js |
| noteNames | 26643 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26662 | 8 | — | 0380-user-definitions.js |
| noArgument | 26671 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26672 | 27 | — | 0380-user-definitions.js |
| renameDef | 26703 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26714 | 5 | — | 0380-user-definitions.js |
| defsNow | 26720 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26726 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26742 | 1 | — | 0380-user-definitions.js |
| openDefs | 26743 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 26898 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26906 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26925 | 9 | — | 0390-exchange-rates.js |
| openRates | 26934 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26968 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26978 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26979 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26988 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26999 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27009 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27053 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27074 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27086 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27099 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27112 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27113 | 28 | — | 0400-history-search-selection.js |
| selKey | 27146 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27147 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27171 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27196 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27204 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27233 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27241 | 12 | — | 0400-history-search-selection.js |
| selMore | 27253 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27326 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27331 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27343 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27344 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27360 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27369 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27395 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27421 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27435 | 7 | — | 0410-memory-keys.js |
| showMemory | 27442 | 10 | — | 0410-memory-keys.js |
| memOp | 27458 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27476 | 3 | — | 0410-memory-keys.js |
| memAdd | 27481 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27549 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27563 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27568 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27585 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27595 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27601 | 5 | — | 0420-what-is-new.js |
| closeNews | 27608 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27609 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27665 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27688 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27689 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27692 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27703 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27705 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27734 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27744 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27749 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27758 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27808 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27810 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27826 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27835 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27844 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27862 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27884 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27902 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27911 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27928 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27931 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27937 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27946 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27956 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27967 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27991 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28012 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28013 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28027 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28033 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28039 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28054 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28158 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28165 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28193 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28199 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28208 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28215 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28222 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28224 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28230 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28235 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28240 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28241 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28242 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28251 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28256 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28267 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28274 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28298 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28301 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28318 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28349 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28356 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28359 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28362 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28366 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28377 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28396 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28615 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28633 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28635 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28643 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28646 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28655 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28662 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28669 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28697 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28698 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28702 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28714 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28728 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28790 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28823 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28911 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28924 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28957 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29021 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29023 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29061 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29068 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29070 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29071 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29073 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29073 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29075 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29077 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29080 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29084 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29084 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29086 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29087 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29088 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29090 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29092 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29105 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29109 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29110 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29114 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29173 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29183 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29193 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29291 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29365 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29414 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29488 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29528 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29534 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29592 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29599 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29601 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29621 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29622 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29623 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29625 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29628 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29629 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29675 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29690 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29694 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29700 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29706 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29752 | 1 | — | 0450-conversion.js |
| fuelFrom | 29753 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29756 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29775 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29777 | 5 | — | 0460-statistics-1.js |
| statNum | 29783 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29798 | 5 | — | 0460-statistics-1.js |
| statVal | 29807 | 4 | — | 0460-statistics-1.js |
| statPlain | 29819 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29830 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29842 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29854 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29867 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29874 | 4 | — | 0460-statistics-1.js |
| statMedian | 29884 | 1 | — | 0460-statistics-1.js |
| statSum | 29888 | 5 | — | 0460-statistics-1.js |
| statOne | 29894 | 17 | — | 0460-statistics-1.js |
| allSame | 29914 | 1 | — | 0460-statistics-1.js |
| statLine | 29917 | 17 | — | 0460-statistics-1.js |
| statR2 | 29936 | 10 | — | 0460-statistics-1.js |
| statModels | 29947 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30064 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30077 | 21 | — | 0460-statistics-1.js |
| slipKey | 30126 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30128 | 155 | — | 0460-statistics-1.js |
| importDecode | 30298 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30315 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30336 | 7 | — | 0460-statistics-1.js |
| importParse | 30344 | 33 | — | 0460-statistics-1.js |
| importFailText | 30377 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30388 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30403 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30478 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30502 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30508 | 2 | — | 0460-statistics-1.js |
| noteWord | 30512 | 1 | — | 0460-statistics-1.js |
| noteUses | 30514 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30528 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31202 | 9 | — | 0460-statistics-1.js |
| DISTS | 31212 | 7 | — | 0460-statistics-1.js |
| distCheck | 31221 | 7 | — | 0460-statistics-1.js |
| distPdf | 31229 | 14 | — | 0460-statistics-1.js |
| distMoments | 31264 | 7 | — | 0470-statistics-2.js |
| distRange | 31271 | 8 | — | 0470-statistics-2.js |
| distExpr | 31285 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31302 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31345 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31373 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31389 | 8 | — | 0470-statistics-2.js |
| tickNum | 31397 | 1 | — | 0470-statistics-2.js |
| binStep | 31401 | 10 | — | 0470-statistics-2.js |
| statPoly | 31412 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31433 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31435 | 1 | — | 0470-statistics-2.js |
| statsNow | 31441 | 1 | — | 0470-statistics-2.js |
| statsWith | 31448 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31460 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31483 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31497 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32239 | 5 | — | 0470-statistics-2.js |
| convertPane | 32246 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32253 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32677 | 1 | — | 0480-tools-1.js |
| toolMatches | 32678 | 6 | — | 0480-tools-1.js |
| toolTexts | 32689 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32702 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32711 | 4 | — | 0480-tools-1.js |
| toolMoment | 32720 | 1 | — | 0480-tools-1.js |
| toolCopy | 32721 | 1 | — | 0480-tools-1.js |
| toolKeep | 32722 | 1 | — | 0480-tools-1.js |
| toolMemo | 32724 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32725 | 1 | — | 0480-tools-1.js |
| itApi | 32726 | 8 | — | 0480-tools-1.js |
| loadCAD | 32735 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32741 | 4 | — | 0480-tools-1.js |
| cadApi | 32745 | 12 | — | 0480-tools-1.js |
| openCAD | 32757 | 4 | — | 0480-tools-1.js |
| pickCad | 32763 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32788 | 8 | — | 0480-tools-1.js |
| cadArrived | 32796 | 26 | — | 0480-tools-1.js |
| loadAR | 32823 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32826 | 4 | — | 0480-tools-1.js |
| arApi | 32832 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32839 | 3 | — | 0480-tools-1.js |
| loadTech | 32845 | 4 | — | 0480-tools-1.js |
| jsonOf | 32849 | 1 | — | 0480-tools-1.js |
| techApi | 32850 | 23 | — | 0480-tools-1.js |
| openTech | 32873 | 3 | — | 0480-tools-1.js |
| openToolLine | 32877 | 1 | — | 0480-tools-1.js |
| itKindOf | 32882 | 15 | — | 0480-tools-1.js |
| itWork | 32897 | 4 | — | 0480-tools-1.js |
| itPreview | 32902 | 8 | — | 0480-tools-1.js |
| itCommit | 32911 | 11 | — | 0480-tools-1.js |
| updateItBand | 32925 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32941 | 3 | — | 0480-tools-1.js |
| useTool | 32944 | 11 | — | 0480-tools-1.js |
| toolRow | 32955 | 5 | — | 0480-tools-1.js |
| openTools | 32960 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33026 | 2 | — | 0480-tools-1.js |
| PV | 33029 | 23 | — | 0480-tools-1.js |
| PHYS | 33054 | 144 | — | 0480-tools-1.js |
| sigDigits | 33199 | 8 | — | 0480-tools-1.js |
| sigRound | 33209 | 13 | — | 0480-tools-1.js |
| unitShow | 33223 | 1 | — | 0480-tools-1.js |
| supNum | 33224 | 1 | — | 0480-tools-1.js |
| unitDim | 33227 | 8 | — | 0480-tools-1.js |
| closedExpr | 33238 | 1 | — | 0480-tools-1.js |
| physValue | 33239 | 16 | — | 0480-tools-1.js |
| physParse | 33256 | 6 | — | 0480-tools-1.js |
| physSolve | 33263 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33305 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33500 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33501 | 1 | — | 0480-tools-1.js |
| prRng | 33504 | 5 | — | 0480-tools-1.js |
| prGcd | 33509 | 1 | — | 0480-tools-1.js |
| prQ | 33510 | 1 | — | 0480-tools-1.js |
| prQtext | 33511 | 1 | — | 0480-tools-1.js |
| prPoly | 33514 | 9 | — | 0480-tools-1.js |
| prMake | 33524 | 75 | — | 0480-tools-1.js |
| prSteps | 33600 | 1 | — | 0480-tools-1.js |
| prAsk | 33601 | 6 | — | 0480-tools-1.js |
| prAnswer | 33608 | 8 | — | 0480-tools-1.js |
| prParts | 33617 | 7 | — | 0480-tools-1.js |
| prJudge | 33625 | 23 | — | 0480-tools-1.js |
| prHint | 33649 | 11 | — | 0480-tools-1.js |
| prRedo | 33660 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33661 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33662 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33666 | 2 | — | 0480-tools-1.js |
| prIsIT | 33668 | 1 | — | 0480-tools-1.js |
| prSub | 33669 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33670 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33671 | 76 | — | 0480-tools-1.js |
| prAskIT | 33747 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33773 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33785 | 18 | — | 0480-tools-1.js |
| prHintIT | 33804 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33832 | 32 | — | 0480-tools-1.js |
| itGoName | 33980 | 6 | — | 0490-tools-2.js |
| itGo | 33986 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33991 | 23 | — | 0490-tools-2.js |
| openITIndex | 34014 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34028 | 13 | — | 0490-tools-2.js |
| prPrint | 34041 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34051 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34161 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34245 | 1 | — | 0490-tools-2.js |
| cardOf | 34254 | 1 | — | 0490-tools-2.js |
| levelName | 34255 | 1 | — | 0490-tools-2.js |
| openLearn | 34256 | 30 | — | 0490-tools-2.js |
| cardGraph | 34287 | 37 | — | 0490-tools-2.js |
| cardExample | 34328 | 18 | — | 0490-tools-2.js |
| cardSection | 34346 | 1 | — | 0490-tools-2.js |
| symLearned | 34363 | 1 | — | 0490-tools-2.js |
| symDictInto | 34364 | 26 | — | 0490-tools-2.js |
| symExample | 34394 | 7 | — | 0490-tools-2.js |
| symSlider | 34402 | 28 | — | 0490-tools-2.js |
| openSymCard | 34431 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34458 | 33 | — | 0490-tools-2.js |
| openCard | 34492 | 34 | — | 0490-tools-2.js |
| autoArgs | 34527 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34537 | 27 | — | 0490-tools-2.js |
| keyWhere | 34568 | 8 | — | 0490-tools-2.js |
| howShown | 34576 | 1 | — | 0490-tools-2.js |
| howGo | 34577 | 1 | — | 0490-tools-2.js |
| howRow | 34578 | 9 | — | 0490-tools-2.js |
| cardForLine | 34588 | 24 | — | 0490-tools-2.js |
| cardKeys | 34613 | 1 | — | 0490-tools-2.js |
| cardHow | 34618 | 7 | — | 0490-tools-2.js |
| lsE | 34626 | 1 | — | 0490-tools-2.js |
| lsS | 34627 | 1 | — | 0490-tools-2.js |
| ownText | 34629 | 1 | — | 0490-tools-2.js |
| lessonFill | 34640 | 10 | — | 0490-tools-2.js |
| prHow | 34652 | 1 | — | 0490-tools-2.js |
| unitSheet | 34655 | 10 | — | 0490-tools-2.js |
| newestLine | 34668 | 1 | — | 0490-tools-2.js |
| openToolId | 34669 | 1 | — | 0490-tools-2.js |
| open3dTry | 34670 | 7 | — | 0490-tools-2.js |
| needLine | 34677 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34678 | 36 | — | 0490-tools-2.js |
| openAppCard | 34714 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34733 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34738 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34746 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34758 | 8 | — | 0500-lists.js |
| openLists | 34766 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34776 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34843 | 2 | — | 0510-result-actions.js |
| copyActs | 34845 | 1 | — | 0510-result-actions.js |
| valueSheet | 34846 | 6 | — | 0510-result-actions.js |
| resultSheet | 34860 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34873 | 7 | — | 0510-result-actions.js |
| keepResult | 34887 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35061 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35269 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35311 | 1 | — | 0520-settings.js |
| updateChips | 35312 | 12 | — | 0520-settings.js |
| fitBar | 35332 | 6 | — | 0520-settings.js |
| fitEntry | 35352 | 15 | — | 0520-settings.js |
| fieldInSight | 35368 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35378 | 10 | — | 0520-settings.js |
| precisionOther | 35389 | 6 | — | 0520-settings.js |
| cycle | 35395 | 7 | — | 0520-settings.js |
| quickNow | 35406 | 1 | — | 0520-settings.js |
| quickSheet | 35407 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35429 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35451 | 5 | — | 0530-about.js |
| shareApp | 35457 | 6 | — | 0530-about.js |
| sendFeedback | 35465 | 9 | — | 0530-about.js |
| openAbout | 35474 | 51 | — | 0530-about.js |
| loadLicenses | 35526 | 10 | — | 0530-about.js |
| openLicenses | 35536 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35566 | 1 | — | 0540-pro.js |
| proPrompt | 35572 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35609 | 5 | — | 0540-pro.js |
| openTerms | 35617 | 1 | — | 0540-pro.js |
| cautionLine | 35623 | 4 | — | 0540-pro.js |
| joinSentences | 35628 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35633 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35645 | 1 | — | 0540-pro.js |
| PRO_LINE | 35647 | 24 | — | 0540-pro.js |
| PRO_INFO | 35672 | 32 | — | 0540-pro.js |
| proFeatures | 35708 | 7 | — | 0540-pro.js |
| proIco | 35738 | 6 | — | 0540-pro.js |
| freeFeatures | 35745 | 6 | — | 0540-pro.js |
| openPro | 35751 | 7 | — | 0540-pro.js |
| proStrip | 35762 | 18 | — | 0540-pro.js |
| fillPro | 35780 | 78 | — | 0540-pro.js |
| buyPro | 35858 | 4 | — | 0540-pro.js |
| restorePro | 35862 | 5 | — | 0540-pro.js |
| proChanged | 35868 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35884 | 30 | — | 0550-export.js |
| plainNumber | 35919 | 4 | — | 0550-export.js |
| clearHistImport | 35931 | 4 | histImport | 0550-export.js |
| importHistory | 35935 | 6 | histImport | 0550-export.js |
| csvContext | 35956 | 6 | — | 0550-export.js |
| readContext | 35962 | 13 | — | 0550-export.js |
| mapSnapshot | 35975 | 1 | — | 0550-export.js |
| fitFormOk | 35980 | 1 | — | 0550-export.js |
| histArith | 35981 | 1 | — | 0550-export.js |
| histValueOk | 35982 | 1 | — | 0550-export.js |
| saysExact | 35985 | 1 | — | 0550-export.js |
| keptValueOk | 35986 | 1 | — | 0550-export.js |
| histDec | 35994 | 1 | — | 0550-export.js |
| histKindCell | 36002 | 1 | — | 0550-export.js |
| histValueCell | 36010 | 1 | — | 0550-export.js |
| histSolFits | 36013 | 9 | — | 0550-export.js |
| histValueFits | 36025 | 21 | — | 0550-export.js |
| histToolFromFile | 36050 | 15 | — | 0550-export.js |
| exprForm | 36069 | 1 | — | 0550-export.js |
| histKeyExpr | 36070 | 1 | — | 0550-export.js |
| histFromComma | 36072 | 7 | — | 0550-export.js |
| histFromFile | 36083 | 6 | — | 0550-export.js |
| histExprFromFile | 36092 | 4 | — | 0550-export.js |
| histMinute | 36098 | 1 | — | 0550-export.js |
| histFileSame | 36111 | 23 | — | 0550-export.js |
| histAnswerKey | 36137 | 6 | — | 0550-export.js |
| histSameLine | 36146 | 2 | — | 0550-export.js |
| renumberRead | 36152 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36167 | 6 | — | 0550-export.js |
| parseHistoryFile | 36174 | 94 | — | 0550-export.js |
| histCsvKey | 36293 | 1 | — | 0550-export.js |
| readHistoryFile | 36302 | 85 | histPinned | 0550-export.js |
| historyFileText | 36391 | 1 | — | 0550-export.js |
| exportHistory | 36394 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36425 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36430 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36438 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36448 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36454 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36463 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36481 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36511 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36534 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36541 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36577 | 7 | — | 0570-back-pause.js |
| resetKeys | 36588 | 5 | — | 0570-back-pause.js |
| resetSheet | 36593 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36618 | 12 | — | 0570-back-pause.js |
| undoReady | 36632 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36636 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36638 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36641 | 7 | — | 0570-back-pause.js |
| resetAll | 36648 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36678 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36687 | 23 | — | 0570-back-pause.js |
| defsOf | 36710 | 1 | — | 0570-back-pause.js |
| namesGone | 36712 | 10 | — | 0570-back-pause.js |
| putBackLater | 36725 | 7 | — | 0570-back-pause.js |
| lostSheet | 36734 | 10 | — | 0570-back-pause.js |
| resetUndo | 36744 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36805 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36814 | 4 | — | 0570-back-pause.js |
| plainObj | 36818 | 1 | — | 0570-back-pause.js |
| keptInner | 36820 | 1 | — | 0570-back-pause.js |
| nameOk | 36822 | 1 | — | 0570-back-pause.js |
| textOk | 36823 | 1 | — | 0570-back-pause.js |
| defVarOk | 36824 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36825 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36828 | 2 | — | 0570-back-pause.js |
| backupValue | 36831 | 57 | — | 0570-back-pause.js |
| backupCheck | 36891 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36940 | 4 | — | 0570-back-pause.js |
| utf8Size | 36965 | 10 | — | 0570-back-pause.js |
| megabytes | 36975 | 1 | — | 0570-back-pause.js |
| groupedInt | 36976 | 1 | — | 0570-back-pause.js |
| backupOver | 36978 | 35 | — | 0570-back-pause.js |
| backupData | 37014 | 24 | — | 0570-back-pause.js |
| backupExport | 37038 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37075 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37089 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37107 | 13 | — | 0570-back-pause.js |
| backupArrived | 37121 | 7 | — | 0570-back-pause.js |
| backupSheet | 37129 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37159 | 1 | — | 0570-back-pause.js |
| defineEach | 37161 | 13 | — | 0570-back-pause.js |
| backupApply | 37174 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37225 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37226 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37259 | 3 | — | 0580-boot.js |
| activeSkin | 37262 | 1 | — | 0580-boot.js |
| skinFace | 37264 | 6 | — | 0580-boot.js |
| openSettingAt | 37271 | 8 | — | 0580-boot.js |
| openThemes | 37280 | 5 | — | 0580-boot.js |
| closeSkinTip | 37290 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37291 | 21 | skinTip | 0580-boot.js |
| tellBars | 37315 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37325 | 7 | — | 0580-boot.js |
| addKeyHint | 37333 | 4 | — | 0580-boot.js |
| syncKeyHints | 37337 | 6 | — | 0580-boot.js |
| fitKeyHints | 37345 | 13 | — | 0580-boot.js |
| applyTheme | 37359 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37390 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37414 | 19 | — | 0580-boot.js |
| chooseLanguage | 37436 | 5 | — | 0580-boot.js |
| langAutoLabel | 37442 | 5 | — | 0580-boot.js |
| langAutoNote | 37447 | 1 | — | 0580-boot.js |
| setLanguage | 37448 | 25 | — | 0580-boot.js |
| boot | 37497 | 29 | — | 0580-boot.js |
| startupMark | 37531 | 8 | — | 0580-boot.js |
| startEngine | 37539 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
