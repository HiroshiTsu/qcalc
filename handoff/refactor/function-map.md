# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,670、ページの関数の一番上の関数 1,683、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23675 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31620 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30651 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25067 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5449 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23419 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26505 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32376 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28519 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14213 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35121 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17141 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25719 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22504 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9319 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19812 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33428 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21497 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20582 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17364 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22296 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11729 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30251 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26865 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33177 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16884 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17927 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4922 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16636 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14916 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11897 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28753 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11060 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2316 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2552 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 27046 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8436 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27174 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30524 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 54 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 8 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12944 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37298 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5413 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5413 | 3 | 2 | commit, commitWork |
| skinTip | 37363 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5413 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12335 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12944 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36002 | 1 | 2 | clearHistImport, importHistory |
| S | 855 | 81 | 1 | openSettings |
| NF | 926 | 44 | 1 | applyNumFmt |
| commaMode | 926 | 34 | 1 | applyNumFmt |
| engineReady | 3518 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2360 | 6 | 1 | foldKeys |
| dualKeys | 2316 | 5 | 1 | applyDualKeys |
| histTouching | 1840 | 4 | 1 | histTouchEnd |
| rpnKeys | 2271 | 4 | 1 | buildKeypad |
| digitsSeen | 27957 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35516 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1825 | 2 | 1 | showPreview |
| progEl | 2488 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3518 | 2 | 1 | exprChanged |
| busyTimer | 5413 | 2 | 1 | commitWork |
| flashTimer | 5736 | 2 | 1 | flashRecorded |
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
| insert | 2823 | 34 | — | 0080-elements-1.js |
| naturalKey | 2862 | 17 | — | 0080-elements-1.js |
| naturalMove | 2881 | 11 | — | 0080-elements-1.js |
| mlOn | 2900 | 1 | — | 0080-elements-1.js |
| mlSetup | 2911 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2942 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2944 | 1 | — | 0080-elements-1.js |
| mlFromField | 2948 | 22 | — | 0080-elements-1.js |
| mlPlain | 2970 | 5 | — | 0080-elements-1.js |
| mlChanged | 2977 | 9 | — | 0080-elements-1.js |
| mlText | 2986 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2987 | 2 | — | 0080-elements-1.js |
| mlWords | 2990 | 5 | — | 0080-elements-1.js |
| mlInsert | 2996 | 14 | — | 0080-elements-1.js |
| mlAction | 3011 | 8 | — | 0080-elements-1.js |
| action | 3019 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3109 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3228 | 14 | — | 0080-elements-1.js |
| autosize | 3242 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3264 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3271 | 15 | — | 0080-elements-1.js |
| revealX | 3286 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3309 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3344 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3345 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3379 | 1 | — | 0086-key-modes.js |
| kmParen | 3381 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3387 | 5 | — | 0086-key-modes.js |
| kmBuild | 3392 | 12 | — | 0086-key-modes.js |
| kmTitle | 3404 | 1 | — | 0086-key-modes.js |
| kmChoose | 3405 | 5 | — | 0086-key-modes.js |
| kmSet | 3410 | 4 | — | 0086-key-modes.js |
| kmSync | 3415 | 22 | — | 0086-key-modes.js |
| kmLeave | 3438 | 1 | — | 0086-key-modes.js |
| focusExpr | 3439 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3452 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3471 | 9 | — | 0090-elements-2.js |
| givenExpr | 3487 | 21 | — | 0090-elements-2.js |
| normalizeField | 3508 | 7 | — | 0090-elements-2.js |
| noteField | 3525 | 9 | — | 0090-elements-2.js |
| stepField | 3534 | 13 | — | 0090-elements-2.js |
| syncTyping | 3549 | 1 | — | 0090-elements-2.js |
| exprChanged | 3550 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3571 | 1 | — | 0090-elements-2.js |
| asRead | 3572 | 1 | — | 0090-elements-2.js |
| treeProblem | 3574 | 17 | — | 0090-elements-2.js |
| isOpen | 3592 | 1 | — | 0090-elements-2.js |
| updateMathView | 3596 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3631 | 9 | — | 0090-elements-2.js |
| mathMarks | 3643 | 9 | — | 0090-elements-2.js |
| naturalSource | 3656 | 8 | — | 0090-elements-2.js |
| revealAt | 3664 | 10 | — | 0090-elements-2.js |
| revealIn | 3675 | 5 | — | 0090-elements-2.js |
| inputNotes | 3712 | 75 | — | 0090-elements-2.js |
| withNotes | 3789 | 10 | — | 0090-elements-2.js |
| previewFor | 3801 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3826 | 9 | — | 0090-elements-2.js |
| previewRefs | 3838 | 9 | — | 0090-elements-2.js |
| runPreview | 3847 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3884 | 16 | — | 0090-elements-2.js |
| shownText | 3901 | 6 | — | 0090-elements-2.js |
| displayResult | 3907 | 6 | — | 0090-elements-2.js |
| copyResultText | 3915 | 5 | — | 0090-elements-2.js |
| latexOf | 3923 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3957 | 20 | — | 0090-elements-2.js |
| ungroupText | 3979 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3985 | 4 | — | 0090-elements-2.js |
| resultText | 3989 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4000 | 40 | — | 0090-elements-2.js |
| supText | 4053 | 1 | — | 0090-elements-2.js |
| topApprox | 4055 | 13 | — | 0090-elements-2.js |
| resultLines | 4069 | 7 | — | 0090-elements-2.js |
| hasUnits | 4077 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4083 | 7 | — | 0090-elements-2.js |
| numberNodes | 4093 | 41 | — | 0090-elements-2.js |
| plainInto | 4135 | 14 | — | 0090-elements-2.js |
| groupText | 4155 | 14 | — | 0090-elements-2.js |
| mathWords | 4173 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4237 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4268 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4305 | 7 | — | 0090-elements-2.js |
| showResult | 4312 | 20 | — | 0090-elements-2.js |
| showReply | 4332 | 1 | — | 0090-elements-2.js |
| fitLines | 4335 | 33 | — | 0090-elements-2.js |
| isMathWord | 4371 | 1 | — | 0090-elements-2.js |
| mathResult | 4374 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4585 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4586 | 6 | — | 0090-elements-2.js |
| argName | 4672 | 8 | — | 0090-elements-2.js |
| argNames | 4680 | 1 | — | 0090-elements-2.js |
| kindText | 4681 | 7 | — | 0090-elements-2.js |
| localMessage | 4690 | 16 | — | 0090-elements-2.js |
| sayable | 4714 | 1 | — | 0090-elements-2.js |
| POLE | 4715 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4716 | 1 | — | 0090-elements-2.js |
| typedCall | 4718 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4722 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4733 | 1 | — | 0100-giac-1.js |
| casKind | 4737 | 4 | — | 0100-giac-1.js |
| lateReply | 4741 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4743 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4754 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4755 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4765 | 7 | — | 0100-giac-1.js |
| casHint | 4773 | 13 | — | 0100-giac-1.js |
| casLoad | 4789 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4793 | 9 | — | 0100-giac-1.js |
| casFailText | 4804 | 1 | — | 0100-giac-1.js |
| casPlain | 4811 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4812 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4817 | 6 | — | 0100-giac-1.js |
| casChecks | 4826 | 1 | — | 0100-giac-1.js |
| casSame | 4827 | 1 | — | 0100-giac-1.js |
| casClose | 4827 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4828 | 1 | — | 0100-giac-1.js |
| casCheck | 4828 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4835 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4865 | 21 | — | 0100-giac-1.js |
| casAngled | 4891 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4897 | 12 | — | 0100-giac-1.js |
| casSigned | 4912 | 9 | — | 0100-giac-1.js |
| casTry | 4922 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5068 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5091 | 64 | — | 0100-giac-1.js |
| whyNone | 5156 | 6 | — | 0100-giac-1.js |
| topArgs | 5163 | 10 | — | 0100-giac-1.js |
| orderNote | 5175 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5178 | 1 | — | 0100-giac-1.js |
| engineForm | 5179 | 1 | — | 0100-giac-1.js |
| exactAgain | 5190 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5201 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5239 | 15 | — | 0100-giac-1.js |
| quantityName | 5254 | 1 | — | 0100-giac-1.js |
| dimText | 5256 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5268 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5273 | 25 | — | 0100-giac-1.js |
| showPreview | 5306 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5318 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5319 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5320 | 36 | — | 0100-giac-1.js |
| inchHint | 5359 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5370 | 1 | — | 0100-giac-1.js |
| symbolNote | 5373 | 21 | — | 0100-giac-1.js |
| inchNote | 5394 | 11 | — | 0100-giac-1.js |
| cutMessage | 5406 | 6 | — | 0100-giac-1.js |
| commit | 5430 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5446 | 3 | — | 0100-giac-1.js |
| commitWork | 5449 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5730 | 1 | — | 0100-giac-1.js |
| keptStale | 5731 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5733 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5737 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5747 | 12 | — | 0100-giac-1.js |
| keepLine | 5759 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5800 | 20 | — | 0100-giac-1.js |
| releaseKept | 5822 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5854 | 1 | — | 0100-giac-1.js |
| keptCut | 5861 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5912 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5937 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5965 | 16 | — | 0100-giac-1.js |
| definitionMade | 5981 | 26 | — | 0100-giac-1.js |
| setInput | 6007 | 12 | — | 0100-giac-1.js |
| hasAns | 6025 | 1 | — | 0110-giac-2.js |
| ansResolved | 6026 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6047 | 7 | — | 0110-giac-2.js |
| announce | 6079 | 7 | — | 0110-giac-2.js |
| formBoxes | 6112 | 1 | — | 0110-giac-2.js |
| cfRow | 6114 | 1 | — | 0110-giac-2.js |
| cfCol | 6115 | 1 | — | 0110-giac-2.js |
| cfOp | 6116 | 1 | — | 0110-giac-2.js |
| cfBig | 6117 | 1 | — | 0110-giac-2.js |
| cfT | 6118 | 1 | — | 0110-giac-2.js |
| cfLbl | 6119 | 1 | — | 0110-giac-2.js |
| textWidth | 6219 | 1 | — | 0110-giac-2.js |
| cfTeX | 6221 | 1 | — | 0110-giac-2.js |
| renderTeX | 6222 | 4 | — | 0110-giac-2.js |
| scanBox | 6230 | 11 | — | 0110-giac-2.js |
| boxText | 6242 | 5 | — | 0110-giac-2.js |
| asUnknown | 6250 | 5 | — | 0110-giac-2.js |
| formUnknown | 6258 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6260 | 9 | — | 0110-giac-2.js |
| formVar | 6270 | 5 | — | 0110-giac-2.js |
| formValue | 6275 | 10 | — | 0110-giac-2.js |
| eqNames | 6286 | 4 | — | 0110-giac-2.js |
| countEq | 6290 | 1 | — | 0110-giac-2.js |
| formProblems | 6292 | 36 | — | 0110-giac-2.js |
| formMissing | 6329 | 9 | — | 0110-giac-2.js |
| openForm | 6339 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6462 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6524 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6548 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6598 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6602 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6637 | 7 | — | 0110-giac-2.js |
| showCellPos | 6644 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6649 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6678 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6688 | 1 | — | 0110-giac-2.js |
| buildEquations | 6689 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6723 | 2 | — | 0110-giac-2.js |
| removeEquation | 6725 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6736 | 6 | — | 0110-giac-2.js |
| eqSide | 6743 | 5 | — | 0110-giac-2.js |
| solveExpr | 6748 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6762 | 4 | — | 0110-giac-2.js |
| closeForm | 6766 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6778 | 4 | — | 0110-giac-2.js |
| focusBox | 6785 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6794 | 11 | — | 0110-giac-2.js |
| formEnter | 6808 | 17 | — | 0110-giac-2.js |
| formChanged | 6825 | 68 | — | 0110-giac-2.js |
| revealResult | 6897 | 14 | — | 0110-giac-2.js |
| formInsert | 6912 | 17 | — | 0110-giac-2.js |
| formCalculate | 6929 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6962 | 8 | — | 0110-giac-2.js |
| formRestore | 6970 | 8 | — | 0110-giac-2.js |
| formRemember | 6979 | 19 | — | 0110-giac-2.js |
| keepDraft | 7001 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7006 | 5 | — | 0110-giac-2.js |
| formStep | 7012 | 14 | — | 0110-giac-2.js |
| formClear | 7026 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7037 | 23 | — | 0110-giac-2.js |
| matrixCells | 7061 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7071 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7084 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7101 | 11 | — | 0110-giac-2.js |
| pasteValue | 7114 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7122 | 10 | — | 0110-giac-2.js |
| pastedValues | 7133 | 12 | — | 0110-giac-2.js |
| pasteText | 7147 | 6 | — | 0110-giac-2.js |
| clipApi | 7156 | 1 | — | 0110-giac-2.js |
| clipShow | 7159 | 4 | — | 0110-giac-2.js |
| clipLook | 7163 | 8 | — | 0110-giac-2.js |
| clipPaste | 7171 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7184 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7251 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7260 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7289 | 27 | — | 0110-giac-2.js |
| parseBlock | 7316 | 17 | — | 0110-giac-2.js |
| formPaste | 7333 | 42 | — | 0110-giac-2.js |
| splitTop | 7377 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7388 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7431 | 9 | — | 0110-giac-2.js |
| hasX | 7446 | 1 | — | 0110-giac-2.js |
| r6 | 7447 | 1 | — | 0110-giac-2.js |
| eqVars | 7448 | 4 | — | 0110-giac-2.js |
| formGraphable | 7452 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7472 | 12 | — | 0110-giac-2.js |
| around | 7484 | 1 | — | 0110-giac-2.js |
| pairText | 7485 | 1 | — | 0110-giac-2.js |
| formGraph | 7486 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7570 | 11 | — | 0120-giac-3.js |
| plotSystem | 7582 | 15 | — | 0120-giac-3.js |
| matrixRows | 7608 | 15 | — | 0120-giac-3.js |
| graphRoute | 7623 | 39 | — | 0120-giac-3.js |
| graphOf | 7662 | 23 | — | 0120-giac-3.js |
| graphLabel | 7686 | 2 | — | 0120-giac-3.js |
| plottable | 7693 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7702 | 1 | — | 0120-giac-3.js |
| beforeClose | 7704 | 4 | — | 0120-giac-3.js |
| selectBox | 7710 | 17 | — | 0120-giac-3.js |
| firstPart | 7729 | 1 | — | 0120-giac-3.js |
| referenceParts | 7743 | 1 | — | 0120-giac-3.js |
| referenceText | 7744 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7745 | 1 | — | 0120-giac-3.js |
| lineRefs | 7747 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7748 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7775 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7796 | 22 | — | 0120-giac-3.js |
| putAns | 7822 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7833 | 1 | — | 0120-giac-3.js |
| isOwnName | 7844 | 1 | — | 0120-giac-3.js |
| ansApart | 7845 | 1 | — | 0120-giac-3.js |
| ansFixed | 7846 | 12 | — | 0120-giac-3.js |
| ansNot | 7858 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7872 | 1 | — | 0120-giac-3.js |
| hasConstant | 7905 | 4 | — | 0120-giac-3.js |
| rowValue | 7910 | 9 | — | 0120-giac-3.js |
| insertText | 7922 | 1 | — | 0120-giac-3.js |
| wrapValue | 7923 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7926 | 7 | — | 0120-giac-3.js |
| roundHowText | 7934 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7940 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7946 | 1 | — | 0120-giac-3.js |
| sureZeros | 7951 | 5 | — | 0120-giac-3.js |
| farFrom | 7957 | 8 | — | 0120-giac-3.js |
| halfUlp | 7966 | 1 | — | 0120-giac-3.js |
| keptValue | 7974 | 8 | — | 0120-giac-3.js |
| applyUnc | 7984 | 1 | — | 0120-giac-3.js |
| settlePM | 7989 | 1 | — | 0120-giac-3.js |
| settleUnc | 7994 | 23 | — | 0120-giac-3.js |
| pmRight | 8034 | 1 | — | 0120-giac-3.js |
| lossKind | 8035 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8050 | 1 | — | 0120-giac-3.js |
| lossFound | 8054 | 18 | — | 0120-giac-3.js |
| settleLoss | 8074 | 35 | — | 0120-giac-3.js |
| lossPreview | 8111 | 6 | — | 0120-giac-3.js |
| decParts | 8119 | 1 | — | 0120-giac-3.js |
| sigDigits | 8121 | 1 | — | 0120-giac-3.js |
| roundSig | 8123 | 1 | — | 0120-giac-3.js |
| decAgree | 8125 | 1 | — | 0120-giac-3.js |
| curPrecision | 8127 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8131 | 1 | — | 0120-giac-3.js |
| ansBack | 8147 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8165 | 1 | — | 0120-giac-3.js |
| bigGet | 8171 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8174 | 1 | — | 0120-giac-3.js |
| bigTried | 8175 | 1 | — | 0120-giac-3.js |
| hpGet | 8176 | 1 | — | 0120-giac-3.js |
| selUnc | 8180 | 5 | — | 0120-giac-3.js |
| lineUsable | 8186 | 1 | — | 0120-giac-3.js |
| refApprox | 8188 | 7 | — | 0120-giac-3.js |
| refineRefs | 8199 | 36 | — | 0120-giac-3.js |
| askExact | 8241 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8249 | 10 | — | 0120-giac-3.js |
| knowSure | 8261 | 26 | — | 0120-giac-3.js |
| sureRefs | 8288 | 6 | — | 0120-giac-3.js |
| lineAgain | 8299 | 1 | — | 0120-giac-3.js |
| ungrouped | 8300 | 1 | — | 0120-giac-3.js |
| bigExact | 8301 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8342 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8354 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8360 | 4 | — | 0120-giac-3.js |
| insertResult | 8365 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8403 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8412 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8414 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8420 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8421 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8429 | 1 | — | 0120-giac-3.js |
| renderHistory | 8437 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8476 | 4 | — | 0120-giac-3.js |
| drawOlder | 8480 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8495 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8499 | 12 | — | 0120-giac-3.js |
| historyItem | 8512 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8575 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8601 | 16 | — | 0120-giac-3.js |
| oneItems | 8624 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8625 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8626 | 11 | — | 0120-giac-3.js |
| oneLines | 8637 | 14 | — | 0120-giac-3.js |
| edgeFade | 8653 | 6 | — | 0120-giac-3.js |
| fadeSel | 8663 | 1 | — | 0120-giac-3.js |
| fadesIn | 8664 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8677 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8689 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8720 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8772 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8773 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8781 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8816 | 1 | — | 0120-giac-3.js |
| historyMenu | 8817 | 93 | — | 0120-giac-3.js |
| functionOfX | 8913 | 8 | — | 0120-giac-3.js |
| outerParens | 8922 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8941 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9000 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9010 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9020 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9033 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9037 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9049 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9051 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9064 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9067 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9087 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9093 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9094 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9101 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9131 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9132 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9136 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9154 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9272 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9319 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9510 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9572 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9607 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9628 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10742 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10756 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10759 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10765 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10766 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10783 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10787 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10788 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10800 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10810 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10872 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10912 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11044 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11086 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11093 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11094 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11106 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11107 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11108 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11109 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11115 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11141 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11152 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11166 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11232 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11274 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11283 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11292 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11301 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11311 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11327 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11336 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11352 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11357 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11369 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11370 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11372 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11375 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11381 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11394 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11395 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11397 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11404 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11422 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11433 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11438 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11452 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11468 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11475 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11483 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11484 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11533 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11535 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11579 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11597 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11605 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11626 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11627 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11640 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11656 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11690 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11704 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11711 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11712 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11724 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11729 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11889 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11899 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11917 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11926 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11947 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11953 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11974 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11980 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11990 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12005 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12037 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12042 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12081 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12111 | 4 | — | 0150-a-line-of-the.js |
| layers | 12115 | 17 | — | 0150-a-line-of-the.js |
| panel | 12134 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12179 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12254 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12262 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12279 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12336 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12341 | 14 | — | 0160-examples.js |
| runStarter | 12355 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12365 | 1 | — | 0160-examples.js |
| useExample | 12507 | 5 | — | 0160-examples.js |
| openExamples | 12512 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12546 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12586 | 7 | — | 0170-catalogs.js |
| catName | 12630 | 1 | — | 0170-catalogs.js |
| openCatalog | 12783 | 68 | — | 0170-catalogs.js |
| localName | 12856 | 8 | — | 0170-catalogs.js |
| catalogRow | 12864 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12904 | 6 | — | 0170-catalogs.js |
| argSep | 12912 | 1 | — | 0170-catalogs.js |
| syntaxText | 12913 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12924 | 4 | — | 0170-catalogs.js |
| useItem | 12928 | 5 | — | 0170-catalogs.js |
| unitText | 12970 | 5 | — | 0170-catalogs.js |
| loadSugData | 12975 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12982 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13010 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13026 | 15 | — | 0170-catalogs.js |
| unitsIn | 13043 | 14 | — | 0170-catalogs.js |
| unitNote | 13057 | 1 | — | 0170-catalogs.js |
| conversionChips | 13095 | 13 | — | 0170-catalogs.js |
| nameChips | 13110 | 40 | — | 0170-catalogs.js |
| unitCategory | 13151 | 4 | — | 0170-catalogs.js |
| showSuggest | 13155 | 11 | — | 0170-catalogs.js |
| applySuggest | 13167 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13188 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13230 | 62 | — | 0170-catalogs.js |
| argContext | 13298 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13316 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13353 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13381 | 1 | — | 0180-plot.js |
| topParts | 13383 | 12 | — | 0180-plot.js |
| topEquals | 13396 | 9 | — | 0180-plot.js |
| polarText | 13406 | 1 | — | 0180-plot.js |
| lineItems | 13408 | 28 | — | 0180-plot.js |
| equal2dKey | 13440 | 1 | — | 0180-plot.js |
| equal2dFor | 13441 | 9 | — | 0180-plot.js |
| plotItems | 13450 | 7 | — | 0180-plot.js |
| itemDefines | 13460 | 1 | — | 0180-plot.js |
| boxKind | 13475 | 1 | — | 0180-plot.js |
| tRange | 13477 | 1 | — | 0180-plot.js |
| sampleCurve | 13479 | 28 | — | 0180-plot.js |
| marchCells | 13509 | 48 | — | 0180-plot.js |
| gridAxis | 13557 | 1 | — | 0180-plot.js |
| computeImplicit | 13559 | 50 | — | 0180-plot.js |
| implicitWindow | 13610 | 8 | — | 0180-plot.js |
| shownExpr | 13621 | 1 | — | 0180-plot.js |
| setItems | 13622 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13662 | 1 | — | 0190-sliders.js |
| fkLetters | 13665 | 4 | — | 0190-sliders.js |
| sliderLetters | 13669 | 10 | — | 0190-sliders.js |
| withSliders | 13680 | 4 | — | 0190-sliders.js |
| sliderOf | 13687 | 9 | — | 0190-sliders.js |
| sliderSet | 13696 | 5 | — | 0190-sliders.js |
| sliderValues | 13701 | 5 | — | 0190-sliders.js |
| sliderShown | 13706 | 1 | — | 0190-sliders.js |
| sliderBox | 13709 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13837 | 22 | — | 0190-sliders.js |
| sliderGif | 13861 | 39 | — | 0190-sliders.js |
| frameWithBand | 13901 | 12 | — | 0190-sliders.js |
| closedCurve | 13915 | 6 | — | 0190-sliders.js |
| selfCrossings | 13927 | 35 | — | 0190-sliders.js |
| crossesItself | 13962 | 38 | — | 0190-sliders.js |
| polarCover | 14009 | 40 | — | 0190-sliders.js |
| overlapShare | 14049 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14089 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14120 | 1 | — | 0190-sliders.js |
| curveValue | 14121 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14139 | 23 | — | 0190-sliders.js |
| computeCurves | 14162 | 12 | — | 0190-sliders.js |
| curvesBox | 14175 | 8 | — | 0190-sliders.js |
| drawCurves | 14183 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14203 | 10 | — | 0190-sliders.js |
| openPlot | 14213 | 212 | — | 0190-sliders.js |
| openPlotWith | 14433 | 30 | — | 0190-sliders.js |
| askEngine | 14468 | 4 | — | 0190-sliders.js |
| askNumber | 14477 | 4 | — | 0190-sliders.js |
| askText | 14483 | 1 | — | 0190-sliders.js |
| withoutC | 14487 | 8 | — | 0190-sliders.js |
| applyPending | 14496 | 45 | — | 0190-sliders.js |
| compute | 14541 | 98 | — | 0190-sliders.js |
| autoView | 14639 | 50 | — | 0190-sliders.js |
| ctlRoom | 14690 | 4 | — | 0190-sliders.js |
| withoutRoom | 14695 | 5 | — | 0190-sliders.js |
| gifRoom | 14701 | 5 | — | 0190-sliders.js |
| niceStep | 14706 | 6 | — | 0190-sliders.js |
| fmt | 14713 | 7 | — | 0190-sliders.js |
| gridValues | 14722 | 8 | — | 0190-sliders.js |
| viewOk | 14731 | 4 | — | 0190-sliders.js |
| draw | 14735 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14846 | 27 | — | 0190-sliders.js |
| shortValue | 14875 | 10 | — | 0190-sliders.js |
| zoom | 14885 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14916 | 134 | — | 0190-sliders.js |
| showPoint | 15050 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15076 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15124 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15125 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15130 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15146 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15150 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15151 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15166 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15195 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15205 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15226 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15278 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15282 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15285 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15289 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15300 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15311 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15321 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15347 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15363 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15384 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15398 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15417 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15435 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15437 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15450 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15479 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15484 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15505 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15507 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15527 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15550 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15556 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15563 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15582 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15613 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15625 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15638 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15640 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15645 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15651 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15652 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15654 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15655 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15662 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15673 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15701 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15769 | 62 | — | 0230-area.js |
| syncAreaBox | 15832 | 8 | — | 0230-area.js |
| setAreaOpen | 15842 | 11 | — | 0230-area.js |
| revToggled | 15855 | 11 | — | 0230-area.js |
| revFailed | 15874 | 6 | — | 0230-area.js |
| revLit | 15880 | 1 | — | 0230-area.js |
| revTo3d | 15881 | 25 | — | 0230-area.js |
| revHint | 15908 | 13 | — | 0230-area.js |
| revReady | 15923 | 7 | — | 0230-area.js |
| buildShapes | 15934 | 27 | — | 0230-area.js |
| buildShapes2d | 15961 | 1 | — | 0230-area.js |
| drawShape2d | 15964 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15976 | 23 | — | 0230-area.js |
| areaG | 15999 | 1 | — | 0230-area.js |
| areaTyped | 16003 | 1 | — | 0230-area.js |
| areaPairChanged | 16004 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16076 | 16 | — | 0230-area.js |
| findCrossings | 16096 | 35 | — | 0230-area.js |
| crossingsOver | 16134 | 12 | — | 0230-area.js |
| niceNumber | 16148 | 14 | — | 0230-area.js |
| short | 16162 | 1 | — | 0230-area.js |
| splitRoots | 16164 | 8 | — | 0230-area.js |
| computeArea | 16175 | 11 | — | 0230-area.js |
| areaNotDrawn | 16187 | 10 | — | 0230-area.js |
| areaKey | 16198 | 4 | — | 0230-area.js |
| showAreaMode | 16202 | 7 | — | 0230-area.js |
| setAreaMode | 16209 | 11 | — | 0230-area.js |
| revealArea | 16221 | 9 | — | 0230-area.js |
| computeAreaOnly | 16231 | 75 | — | 0230-area.js |
| seriesY | 16308 | 11 | — | 0230-area.js |
| drawArea | 16319 | 88 | — | 0230-area.js |
| fmtK | 16408 | 5 | — | 0230-area.js |
| revState | 16414 | 4 | — | 0230-area.js |
| revUndoable | 16418 | 12 | — | 0230-area.js |
| revRestore | 16430 | 7 | — | 0230-area.js |
| revOpen | 16438 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16457 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16458 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16460 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16465 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16477 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16480 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16495 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16529 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16536 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16544 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16565 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16575 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16579 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16634 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16636 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16774 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16801 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16884 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17030 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17062 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17075 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17091 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17092 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17094 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17106 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17119 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17126 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17130 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17141 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17347 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17364 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17529 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17547 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17550 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17574 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17594 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17601 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17626 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17639 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17705 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17818 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17853 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17866 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17896 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17918 | 1 | — | 0260-volume.js |
| shapeTo3d | 17920 | 7 | — | 0260-volume.js |
| buildVolume3d | 17927 | 143 | — | 0260-volume.js |
| volumeAuto | 18072 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18084 | 6 | — | 0260-volume.js |
| drawSphere | 18092 | 26 | — | 0260-volume.js |
| clearVolume | 18119 | 8 | — | 0260-volume.js |
| setVolumeShade | 18129 | 15 | — | 0260-volume.js |
| solidNow | 18152 | 7 | — | 0260-volume.js |
| showSolidValues | 18159 | 17 | — | 0260-volume.js |
| solidRefresh | 18177 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18182 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18189 | 30 | — | 0260-volume.js |
| volumeSetup | 18220 | 10 | — | 0260-volume.js |
| realRegion | 18240 | 10 | — | 0260-volume.js |
| findRealRegion | 18250 | 58 | — | 0260-volume.js |
| signChanges | 18309 | 9 | — | 0260-volume.js |
| polar | 18318 | 1 | — | 0260-volume.js |
| regionExpr | 18321 | 6 | — | 0260-volume.js |
| regionNumeric | 18329 | 10 | — | 0260-volume.js |
| regionDigits | 18340 | 1 | — | 0260-volume.js |
| regionExact | 18346 | 1 | — | 0260-volume.js |
| regionIntegral | 18349 | 9 | — | 0260-volume.js |
| aboutValue | 18359 | 1 | — | 0260-volume.js |
| computeVolume | 18362 | 32 | — | 0260-volume.js |
| encOffer | 18397 | 9 | — | 0260-volume.js |
| computeSurface | 18408 | 64 | — | 0260-volume.js |
| encD | 18495 | 1 | — | 0260-volume.js |
| encGrid | 18497 | 5 | — | 0260-volume.js |
| encParts | 18503 | 22 | — | 0260-volume.js |
| encEdge | 18527 | 14 | — | 0260-volume.js |
| nearSimples | 18542 | 12 | — | 0260-volume.js |
| nearSimple | 18554 | 1 | — | 0260-volume.js |
| shiftSq | 18556 | 1 | — | 0260-volume.js |
| encValues | 18558 | 1 | — | 0260-volume.js |
| encRound | 18560 | 39 | — | 0260-volume.js |
| encRect | 18601 | 33 | — | 0260-volume.js |
| encSum | 18636 | 28 | — | 0260-volume.js |
| encNumeric | 18666 | 6 | — | 0260-volume.js |
| encText | 18673 | 12 | — | 0260-volume.js |
| encExpr | 18687 | 13 | — | 0260-volume.js |
| encIntegral | 18702 | 20 | — | 0260-volume.js |
| encRegion | 18725 | 34 | — | 0260-volume.js |
| computeEnclosed | 18760 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18850 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18851 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18864 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18876 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18897 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18899 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18999 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19072 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19089 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19089 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19091 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19098 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19113 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19121 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19127 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19161 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19171 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19183 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19267 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19273 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19282 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19361 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19363 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19372 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19397 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19428 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19494 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19514 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19527 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19538 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19539 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19545 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19603 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19604 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19604 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19605 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19606 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19607 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19608 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19645 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19659 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19660 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19666 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19690 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19699 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19734 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19741 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19744 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19751 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19769 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19773 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19799 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19806 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19811 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19812 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20000 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20013 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20063 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20071 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20087 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20121 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20139 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20140 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20147 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20153 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20165 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20170 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20185 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20204 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20225 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20275 | 10 | — | 0290-3d-plot-1.js |
| labText | 20286 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20289 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20290 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20301 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20316 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20321 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20340 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20355 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20384 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20386 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20388 | 1 | — | 0290-3d-plot-1.js |
| digits | 20390 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20400 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20404 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20411 | 29 | — | 0290-3d-plot-1.js |
| digText | 20441 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20450 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20452 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20454 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20458 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20470 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20550 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20559 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20575 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20582 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20755 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20782 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20811 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20832 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20844 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20857 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20870 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20928 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20931 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20960 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21038 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21069 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21110 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21155 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21162 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21168 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21177 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21182 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21188 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21189 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21190 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21194 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21195 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21196 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21204 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21256 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21280 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21337 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21367 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21400 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21424 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21431 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21490 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21497 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21708 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21727 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21770 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21773 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21774 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21776 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21780 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21786 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21901 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21950 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21970 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22105 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22118 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22175 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22296 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22461 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22504 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22705 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22726 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22728 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22739 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22758 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22789 | 1 | — | 0310-3d-plot-3.js |
| pp | 22791 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22794 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22801 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22811 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22818 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22856 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22896 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22904 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22911 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22941 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22943 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22950 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22967 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22981 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23056 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23171 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23241 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23270 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23323 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23348 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23407 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23419 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23671 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23675 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24462 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24475 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24496 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24527 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24747 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24748 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24750 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24759 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24760 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24762 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24765 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24766 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24772 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24783 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24784 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24797 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24830 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24844 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24864 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24887 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24911 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24932 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24947 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24967 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24993 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25004 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25028 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25041 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25067 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25604 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25610 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25612 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25631 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25689 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25693 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25699 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25707 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25719 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25925 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25928 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25931 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25932 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25933 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25959 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25966 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25978 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25987 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26007 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26030 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26036 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26040 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26059 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26097 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26141 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26175 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26177 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26178 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26184 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26186 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26198 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26211 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26223 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26234 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26253 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26266 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26288 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26295 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26307 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26312 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26357 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26385 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26400 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26437 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26505 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26725 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26750 | 14 | — | 0380-user-definitions.js |
| noteNames | 26765 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26784 | 8 | — | 0380-user-definitions.js |
| noArgument | 26793 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26794 | 27 | — | 0380-user-definitions.js |
| renameDef | 26825 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26836 | 5 | — | 0380-user-definitions.js |
| defsNow | 26842 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26848 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26864 | 1 | — | 0380-user-definitions.js |
| openDefs | 26865 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27020 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27028 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27047 | 9 | — | 0390-exchange-rates.js |
| openRates | 27056 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27090 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27100 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27101 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27110 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27121 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27131 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27175 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27196 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27208 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27221 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27234 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27235 | 28 | — | 0400-history-search-selection.js |
| selKey | 27268 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27269 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27293 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27318 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27326 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27355 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27363 | 12 | — | 0400-history-search-selection.js |
| selMore | 27375 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27448 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27453 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27465 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27466 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27482 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27491 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27517 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27543 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27557 | 7 | — | 0410-memory-keys.js |
| showMemory | 27564 | 10 | — | 0410-memory-keys.js |
| memOp | 27580 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27598 | 3 | — | 0410-memory-keys.js |
| memAdd | 27603 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27672 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27686 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27691 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27708 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27718 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27724 | 5 | — | 0420-what-is-new.js |
| closeNews | 27731 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27732 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27788 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27811 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27812 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27815 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27826 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27828 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27857 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27867 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27872 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27881 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27931 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27933 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27949 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27958 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27967 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27985 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28007 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28025 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28034 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28051 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28054 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28060 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28069 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28079 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28090 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28114 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28135 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28136 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28150 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28156 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28162 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28177 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28281 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28288 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28316 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28322 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28331 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28338 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28345 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28347 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28353 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28358 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28363 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28364 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28365 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28374 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28379 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28390 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28397 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28421 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28424 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28441 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28472 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28479 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28482 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28485 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28489 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28500 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28519 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28738 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28756 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28758 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28766 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28769 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28778 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28785 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28792 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28820 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28821 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28825 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28837 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28851 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28913 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28946 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29034 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29047 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 29080 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29144 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29146 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29184 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29191 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29193 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29194 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29196 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29196 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29198 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29200 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29203 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29207 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29207 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29209 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29210 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29211 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29213 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29215 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29228 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29232 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29233 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29237 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29296 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29306 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29316 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29414 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29488 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29537 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29611 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29651 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29657 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29715 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29722 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29724 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29744 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29745 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29746 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29748 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29751 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29752 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29798 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29813 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29817 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29823 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29829 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29875 | 1 | — | 0450-conversion.js |
| fuelFrom | 29876 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29879 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29898 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29900 | 5 | — | 0460-statistics-1.js |
| statNum | 29906 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29921 | 5 | — | 0460-statistics-1.js |
| statVal | 29930 | 4 | — | 0460-statistics-1.js |
| statPlain | 29942 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29953 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29965 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29977 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29990 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29997 | 4 | — | 0460-statistics-1.js |
| statMedian | 30007 | 1 | — | 0460-statistics-1.js |
| statSum | 30011 | 5 | — | 0460-statistics-1.js |
| statOne | 30017 | 17 | — | 0460-statistics-1.js |
| allSame | 30037 | 1 | — | 0460-statistics-1.js |
| statLine | 30040 | 17 | — | 0460-statistics-1.js |
| statR2 | 30059 | 10 | — | 0460-statistics-1.js |
| statModels | 30070 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30187 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30200 | 21 | — | 0460-statistics-1.js |
| slipKey | 30249 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30251 | 155 | — | 0460-statistics-1.js |
| importDecode | 30421 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30438 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30459 | 7 | — | 0460-statistics-1.js |
| importParse | 30467 | 33 | — | 0460-statistics-1.js |
| importFailText | 30500 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30511 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30526 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30601 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30625 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30631 | 2 | — | 0460-statistics-1.js |
| noteWord | 30635 | 1 | — | 0460-statistics-1.js |
| noteUses | 30637 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30651 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31325 | 9 | — | 0460-statistics-1.js |
| DISTS | 31335 | 7 | — | 0460-statistics-1.js |
| distCheck | 31344 | 7 | — | 0460-statistics-1.js |
| distPdf | 31352 | 14 | — | 0460-statistics-1.js |
| distMoments | 31387 | 7 | — | 0470-statistics-2.js |
| distRange | 31394 | 8 | — | 0470-statistics-2.js |
| distExpr | 31408 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31425 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31468 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31496 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31512 | 8 | — | 0470-statistics-2.js |
| tickNum | 31520 | 1 | — | 0470-statistics-2.js |
| binStep | 31524 | 10 | — | 0470-statistics-2.js |
| statPoly | 31535 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31556 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31558 | 1 | — | 0470-statistics-2.js |
| statsNow | 31564 | 1 | — | 0470-statistics-2.js |
| statsWith | 31571 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31583 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31606 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31620 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32362 | 5 | — | 0470-statistics-2.js |
| convertPane | 32369 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32376 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32800 | 1 | — | 0480-tools-1.js |
| toolMatches | 32801 | 6 | — | 0480-tools-1.js |
| toolTexts | 32812 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32825 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32834 | 4 | — | 0480-tools-1.js |
| toolMoment | 32843 | 1 | — | 0480-tools-1.js |
| toolCopy | 32844 | 1 | — | 0480-tools-1.js |
| toolKeep | 32845 | 1 | — | 0480-tools-1.js |
| toolMemo | 32847 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32848 | 1 | — | 0480-tools-1.js |
| itApi | 32849 | 8 | — | 0480-tools-1.js |
| loadCAD | 32858 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32864 | 4 | — | 0480-tools-1.js |
| cadApi | 32868 | 12 | — | 0480-tools-1.js |
| openCAD | 32880 | 4 | — | 0480-tools-1.js |
| pickCad | 32886 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32911 | 8 | — | 0480-tools-1.js |
| cadArrived | 32919 | 26 | — | 0480-tools-1.js |
| loadAR | 32946 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32949 | 4 | — | 0480-tools-1.js |
| arApi | 32955 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32962 | 3 | — | 0480-tools-1.js |
| loadTech | 32968 | 4 | — | 0480-tools-1.js |
| jsonOf | 32972 | 1 | — | 0480-tools-1.js |
| techApi | 32973 | 23 | — | 0480-tools-1.js |
| openTech | 32996 | 3 | — | 0480-tools-1.js |
| openToolLine | 33000 | 1 | — | 0480-tools-1.js |
| itKindOf | 33005 | 15 | — | 0480-tools-1.js |
| itWork | 33020 | 4 | — | 0480-tools-1.js |
| itPreview | 33025 | 8 | — | 0480-tools-1.js |
| itCommit | 33034 | 11 | — | 0480-tools-1.js |
| updateItBand | 33048 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33064 | 3 | — | 0480-tools-1.js |
| useTool | 33067 | 11 | — | 0480-tools-1.js |
| toolRow | 33078 | 5 | — | 0480-tools-1.js |
| openTools | 33083 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33149 | 2 | — | 0480-tools-1.js |
| PV | 33152 | 23 | — | 0480-tools-1.js |
| PHYS | 33177 | 144 | — | 0480-tools-1.js |
| sigDigits | 33322 | 8 | — | 0480-tools-1.js |
| sigRound | 33332 | 13 | — | 0480-tools-1.js |
| unitShow | 33346 | 1 | — | 0480-tools-1.js |
| supNum | 33347 | 1 | — | 0480-tools-1.js |
| unitDim | 33350 | 8 | — | 0480-tools-1.js |
| closedExpr | 33361 | 1 | — | 0480-tools-1.js |
| physValue | 33362 | 16 | — | 0480-tools-1.js |
| physParse | 33379 | 6 | — | 0480-tools-1.js |
| physSolve | 33386 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33428 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33623 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33624 | 1 | — | 0480-tools-1.js |
| prRng | 33627 | 5 | — | 0480-tools-1.js |
| prGcd | 33632 | 1 | — | 0480-tools-1.js |
| prQ | 33633 | 1 | — | 0480-tools-1.js |
| prQtext | 33634 | 1 | — | 0480-tools-1.js |
| prPoly | 33637 | 9 | — | 0480-tools-1.js |
| prMake | 33647 | 75 | — | 0480-tools-1.js |
| prSteps | 33723 | 1 | — | 0480-tools-1.js |
| prAsk | 33724 | 6 | — | 0480-tools-1.js |
| prAnswer | 33731 | 8 | — | 0480-tools-1.js |
| prParts | 33740 | 7 | — | 0480-tools-1.js |
| prJudge | 33748 | 23 | — | 0480-tools-1.js |
| prHint | 33772 | 11 | — | 0480-tools-1.js |
| prRedo | 33783 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33784 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33785 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33789 | 2 | — | 0480-tools-1.js |
| prIsIT | 33791 | 1 | — | 0480-tools-1.js |
| prSub | 33792 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33793 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33794 | 76 | — | 0480-tools-1.js |
| prAskIT | 33870 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33896 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33908 | 18 | — | 0480-tools-1.js |
| prHintIT | 33927 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33955 | 32 | — | 0480-tools-1.js |
| itGoName | 34103 | 6 | — | 0490-tools-2.js |
| itGo | 34109 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34114 | 23 | — | 0490-tools-2.js |
| openITIndex | 34137 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34151 | 13 | — | 0490-tools-2.js |
| prPrint | 34164 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34174 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34284 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34368 | 1 | — | 0490-tools-2.js |
| cardOf | 34377 | 1 | — | 0490-tools-2.js |
| levelName | 34378 | 1 | — | 0490-tools-2.js |
| openLearn | 34379 | 30 | — | 0490-tools-2.js |
| cardGraph | 34410 | 37 | — | 0490-tools-2.js |
| cardExample | 34451 | 18 | — | 0490-tools-2.js |
| cardSection | 34469 | 1 | — | 0490-tools-2.js |
| symLearned | 34486 | 1 | — | 0490-tools-2.js |
| symDictInto | 34487 | 25 | — | 0490-tools-2.js |
| symExample | 34516 | 7 | — | 0490-tools-2.js |
| symSlider | 34524 | 28 | — | 0490-tools-2.js |
| openSymCard | 34553 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34580 | 33 | — | 0490-tools-2.js |
| openCard | 34614 | 34 | — | 0490-tools-2.js |
| autoArgs | 34649 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34650 | 27 | — | 0490-tools-2.js |
| keyWhere | 34681 | 8 | — | 0490-tools-2.js |
| howShown | 34689 | 1 | — | 0490-tools-2.js |
| howGo | 34690 | 1 | — | 0490-tools-2.js |
| howRow | 34691 | 9 | — | 0490-tools-2.js |
| cardForLine | 34701 | 24 | — | 0490-tools-2.js |
| cardKeys | 34726 | 1 | — | 0490-tools-2.js |
| cardHow | 34731 | 7 | — | 0490-tools-2.js |
| lsE | 34739 | 1 | — | 0490-tools-2.js |
| lsS | 34740 | 1 | — | 0490-tools-2.js |
| ownText | 34742 | 1 | — | 0490-tools-2.js |
| lessonFill | 34753 | 10 | — | 0490-tools-2.js |
| prHow | 34765 | 1 | — | 0490-tools-2.js |
| unitSheet | 34768 | 10 | — | 0490-tools-2.js |
| newestLine | 34781 | 1 | — | 0490-tools-2.js |
| openToolId | 34782 | 1 | — | 0490-tools-2.js |
| open3dTry | 34783 | 7 | — | 0490-tools-2.js |
| needLine | 34790 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34791 | 36 | — | 0490-tools-2.js |
| openAppCard | 34827 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34846 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34851 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34859 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34871 | 8 | — | 0500-lists.js |
| openLists | 34879 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34903 | 2 | — | 0510-result-actions.js |
| copyActs | 34905 | 1 | — | 0510-result-actions.js |
| valueSheet | 34906 | 6 | — | 0510-result-actions.js |
| resultSheet | 34920 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34933 | 7 | — | 0510-result-actions.js |
| keepResult | 34947 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35121 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35329 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35371 | 1 | — | 0520-settings.js |
| updateChips | 35372 | 12 | — | 0520-settings.js |
| fitBar | 35392 | 6 | — | 0520-settings.js |
| fitEntry | 35417 | 24 | — | 0520-settings.js |
| fieldInSight | 35443 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35453 | 10 | — | 0520-settings.js |
| precisionOther | 35464 | 6 | — | 0520-settings.js |
| cycle | 35470 | 7 | — | 0520-settings.js |
| quickNow | 35481 | 1 | — | 0520-settings.js |
| quickSheet | 35482 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35504 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35526 | 5 | — | 0530-about.js |
| shareApp | 35532 | 6 | — | 0530-about.js |
| sendFeedback | 35540 | 9 | — | 0530-about.js |
| openAbout | 35549 | 51 | — | 0530-about.js |
| loadLicenses | 35601 | 10 | — | 0530-about.js |
| openLicenses | 35611 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35640 | 1 | — | 0540-pro.js |
| proPrompt | 35646 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35683 | 5 | — | 0540-pro.js |
| openTerms | 35691 | 1 | — | 0540-pro.js |
| cautionLine | 35697 | 4 | — | 0540-pro.js |
| joinSentences | 35702 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35707 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35719 | 1 | — | 0540-pro.js |
| PRO_LINE | 35721 | 24 | — | 0540-pro.js |
| PRO_INFO | 35746 | 32 | — | 0540-pro.js |
| proFeatures | 35782 | 7 | — | 0540-pro.js |
| proIco | 35812 | 6 | — | 0540-pro.js |
| freeFeatures | 35819 | 6 | — | 0540-pro.js |
| openPro | 35825 | 7 | — | 0540-pro.js |
| proStrip | 35836 | 18 | — | 0540-pro.js |
| fillPro | 35854 | 78 | — | 0540-pro.js |
| buyPro | 35932 | 4 | — | 0540-pro.js |
| restorePro | 35936 | 5 | — | 0540-pro.js |
| proChanged | 35942 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35958 | 30 | — | 0550-export.js |
| plainNumber | 35993 | 4 | — | 0550-export.js |
| clearHistImport | 36005 | 4 | histImport | 0550-export.js |
| importHistory | 36009 | 6 | histImport | 0550-export.js |
| csvContext | 36030 | 6 | — | 0550-export.js |
| readContext | 36036 | 13 | — | 0550-export.js |
| mapSnapshot | 36049 | 1 | — | 0550-export.js |
| fitFormOk | 36054 | 1 | — | 0550-export.js |
| histArith | 36055 | 1 | — | 0550-export.js |
| histValueOk | 36056 | 1 | — | 0550-export.js |
| saysExact | 36059 | 1 | — | 0550-export.js |
| keptValueOk | 36060 | 1 | — | 0550-export.js |
| histDec | 36068 | 1 | — | 0550-export.js |
| histKindCell | 36076 | 1 | — | 0550-export.js |
| histValueCell | 36084 | 1 | — | 0550-export.js |
| histSolFits | 36087 | 9 | — | 0550-export.js |
| histValueFits | 36099 | 21 | — | 0550-export.js |
| histToolFromFile | 36124 | 15 | — | 0550-export.js |
| exprForm | 36143 | 1 | — | 0550-export.js |
| histKeyExpr | 36144 | 1 | — | 0550-export.js |
| histFromComma | 36146 | 7 | — | 0550-export.js |
| histFromFile | 36157 | 6 | — | 0550-export.js |
| histExprFromFile | 36166 | 4 | — | 0550-export.js |
| histMinute | 36172 | 1 | — | 0550-export.js |
| histFileSame | 36185 | 23 | — | 0550-export.js |
| histAnswerKey | 36211 | 6 | — | 0550-export.js |
| histSameLine | 36220 | 2 | — | 0550-export.js |
| renumberRead | 36226 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36241 | 6 | — | 0550-export.js |
| parseHistoryFile | 36248 | 94 | — | 0550-export.js |
| histCsvKey | 36367 | 1 | — | 0550-export.js |
| readHistoryFile | 36376 | 85 | histPinned | 0550-export.js |
| historyFileText | 36465 | 1 | — | 0550-export.js |
| exportHistory | 36468 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36499 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36504 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36512 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36522 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36528 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36537 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36555 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36585 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36608 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36615 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36651 | 7 | — | 0570-back-pause.js |
| resetKeys | 36662 | 5 | — | 0570-back-pause.js |
| resetSheet | 36667 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36692 | 12 | — | 0570-back-pause.js |
| undoReady | 36706 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36710 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36712 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36715 | 7 | — | 0570-back-pause.js |
| resetAll | 36722 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36752 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36761 | 23 | — | 0570-back-pause.js |
| defsOf | 36784 | 1 | — | 0570-back-pause.js |
| namesGone | 36786 | 10 | — | 0570-back-pause.js |
| putBackLater | 36799 | 7 | — | 0570-back-pause.js |
| lostSheet | 36808 | 10 | — | 0570-back-pause.js |
| resetUndo | 36818 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36879 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36888 | 4 | — | 0570-back-pause.js |
| plainObj | 36892 | 1 | — | 0570-back-pause.js |
| keptInner | 36894 | 1 | — | 0570-back-pause.js |
| nameOk | 36896 | 1 | — | 0570-back-pause.js |
| textOk | 36897 | 1 | — | 0570-back-pause.js |
| defVarOk | 36898 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36899 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36902 | 2 | — | 0570-back-pause.js |
| backupValue | 36905 | 57 | — | 0570-back-pause.js |
| backupCheck | 36965 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37014 | 4 | — | 0570-back-pause.js |
| utf8Size | 37039 | 10 | — | 0570-back-pause.js |
| megabytes | 37049 | 1 | — | 0570-back-pause.js |
| groupedInt | 37050 | 1 | — | 0570-back-pause.js |
| backupOver | 37052 | 35 | — | 0570-back-pause.js |
| backupData | 37088 | 24 | — | 0570-back-pause.js |
| backupExport | 37112 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37149 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37163 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37181 | 13 | — | 0570-back-pause.js |
| backupArrived | 37195 | 7 | — | 0570-back-pause.js |
| backupSheet | 37203 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37233 | 1 | — | 0570-back-pause.js |
| defineEach | 37235 | 13 | — | 0570-back-pause.js |
| backupApply | 37248 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37299 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37300 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37333 | 3 | — | 0580-boot.js |
| activeSkin | 37336 | 1 | — | 0580-boot.js |
| skinFace | 37338 | 6 | — | 0580-boot.js |
| openSettingAt | 37345 | 8 | — | 0580-boot.js |
| openThemes | 37354 | 5 | — | 0580-boot.js |
| closeSkinTip | 37364 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37365 | 21 | skinTip | 0580-boot.js |
| tellBars | 37389 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37399 | 7 | — | 0580-boot.js |
| addKeyHint | 37407 | 4 | — | 0580-boot.js |
| syncKeyHints | 37411 | 6 | — | 0580-boot.js |
| fitKeyHints | 37419 | 13 | — | 0580-boot.js |
| applyTheme | 37433 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37464 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37488 | 19 | — | 0580-boot.js |
| chooseLanguage | 37510 | 5 | — | 0580-boot.js |
| langAutoLabel | 37516 | 5 | — | 0580-boot.js |
| langAutoNote | 37521 | 1 | — | 0580-boot.js |
| setLanguage | 37522 | 25 | — | 0580-boot.js |
| boot | 37571 | 29 | — | 0580-boot.js |
| startupMark | 37605 | 8 | — | 0580-boot.js |
| startEngine | 37613 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
