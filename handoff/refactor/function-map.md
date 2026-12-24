# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,644、ページの関数の一番上の関数 1,682、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23662 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31607 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30638 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25054 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5444 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23406 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26492 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32363 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28506 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14200 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35109 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17128 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25706 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22491 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9314 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19799 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33415 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21484 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20569 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17351 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22283 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11711 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30238 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26852 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33164 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16871 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17914 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4917 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16623 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14903 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11879 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28740 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11053 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2316 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2552 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 27033 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8431 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27161 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30511 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 52 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 7 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12931 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37272 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5408 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5408 | 3 | 2 | commit, commitWork |
| skinTip | 37337 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5408 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12317 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12931 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35976 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27944 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35489 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1825 | 2 | 1 | showPreview |
| progEl | 2488 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3518 | 2 | 1 | exprChanged |
| busyTimer | 5408 | 2 | 1 | commitWork |
| flashTimer | 5731 | 2 | 1 | flashRecorded |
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
| updateMathView | 3596 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3626 | 9 | — | 0090-elements-2.js |
| mathMarks | 3638 | 9 | — | 0090-elements-2.js |
| naturalSource | 3651 | 8 | — | 0090-elements-2.js |
| revealAt | 3659 | 10 | — | 0090-elements-2.js |
| revealIn | 3670 | 5 | — | 0090-elements-2.js |
| inputNotes | 3707 | 75 | — | 0090-elements-2.js |
| withNotes | 3784 | 10 | — | 0090-elements-2.js |
| previewFor | 3796 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3821 | 9 | — | 0090-elements-2.js |
| previewRefs | 3833 | 9 | — | 0090-elements-2.js |
| runPreview | 3842 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3879 | 16 | — | 0090-elements-2.js |
| shownText | 3896 | 6 | — | 0090-elements-2.js |
| displayResult | 3902 | 6 | — | 0090-elements-2.js |
| copyResultText | 3910 | 5 | — | 0090-elements-2.js |
| latexOf | 3918 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3952 | 20 | — | 0090-elements-2.js |
| ungroupText | 3974 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3980 | 4 | — | 0090-elements-2.js |
| resultText | 3984 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3995 | 40 | — | 0090-elements-2.js |
| supText | 4048 | 1 | — | 0090-elements-2.js |
| topApprox | 4050 | 13 | — | 0090-elements-2.js |
| resultLines | 4064 | 7 | — | 0090-elements-2.js |
| hasUnits | 4072 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4078 | 7 | — | 0090-elements-2.js |
| numberNodes | 4088 | 41 | — | 0090-elements-2.js |
| plainInto | 4130 | 14 | — | 0090-elements-2.js |
| groupText | 4150 | 14 | — | 0090-elements-2.js |
| mathWords | 4168 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4232 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4263 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4300 | 7 | — | 0090-elements-2.js |
| showResult | 4307 | 20 | — | 0090-elements-2.js |
| showReply | 4327 | 1 | — | 0090-elements-2.js |
| fitLines | 4330 | 33 | — | 0090-elements-2.js |
| isMathWord | 4366 | 1 | — | 0090-elements-2.js |
| mathResult | 4369 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4580 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4581 | 6 | — | 0090-elements-2.js |
| argName | 4667 | 8 | — | 0090-elements-2.js |
| argNames | 4675 | 1 | — | 0090-elements-2.js |
| kindText | 4676 | 7 | — | 0090-elements-2.js |
| localMessage | 4685 | 16 | — | 0090-elements-2.js |
| sayable | 4709 | 1 | — | 0090-elements-2.js |
| POLE | 4710 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4711 | 1 | — | 0090-elements-2.js |
| typedCall | 4713 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4717 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4728 | 1 | — | 0100-giac-1.js |
| casKind | 4732 | 4 | — | 0100-giac-1.js |
| lateReply | 4736 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4738 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4749 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4750 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4760 | 7 | — | 0100-giac-1.js |
| casHint | 4768 | 13 | — | 0100-giac-1.js |
| casLoad | 4784 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4788 | 9 | — | 0100-giac-1.js |
| casFailText | 4799 | 1 | — | 0100-giac-1.js |
| casPlain | 4806 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4807 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4812 | 6 | — | 0100-giac-1.js |
| casChecks | 4821 | 1 | — | 0100-giac-1.js |
| casSame | 4822 | 1 | — | 0100-giac-1.js |
| casClose | 4822 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4823 | 1 | — | 0100-giac-1.js |
| casCheck | 4823 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4830 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4860 | 21 | — | 0100-giac-1.js |
| casAngled | 4886 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4892 | 12 | — | 0100-giac-1.js |
| casSigned | 4907 | 9 | — | 0100-giac-1.js |
| casTry | 4917 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5063 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5086 | 64 | — | 0100-giac-1.js |
| whyNone | 5151 | 6 | — | 0100-giac-1.js |
| topArgs | 5158 | 10 | — | 0100-giac-1.js |
| orderNote | 5170 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5173 | 1 | — | 0100-giac-1.js |
| engineForm | 5174 | 1 | — | 0100-giac-1.js |
| exactAgain | 5185 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5196 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5234 | 15 | — | 0100-giac-1.js |
| quantityName | 5249 | 1 | — | 0100-giac-1.js |
| dimText | 5251 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5263 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5268 | 25 | — | 0100-giac-1.js |
| showPreview | 5301 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5313 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5314 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5315 | 36 | — | 0100-giac-1.js |
| inchHint | 5354 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5365 | 1 | — | 0100-giac-1.js |
| symbolNote | 5368 | 21 | — | 0100-giac-1.js |
| inchNote | 5389 | 11 | — | 0100-giac-1.js |
| cutMessage | 5401 | 6 | — | 0100-giac-1.js |
| commit | 5425 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5441 | 3 | — | 0100-giac-1.js |
| commitWork | 5444 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5725 | 1 | — | 0100-giac-1.js |
| keptStale | 5726 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5728 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5732 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5742 | 12 | — | 0100-giac-1.js |
| keepLine | 5754 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5795 | 20 | — | 0100-giac-1.js |
| releaseKept | 5817 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5849 | 1 | — | 0100-giac-1.js |
| keptCut | 5856 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5907 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5932 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5960 | 16 | — | 0100-giac-1.js |
| definitionMade | 5976 | 26 | — | 0100-giac-1.js |
| setInput | 6002 | 12 | — | 0100-giac-1.js |
| hasAns | 6020 | 1 | — | 0110-giac-2.js |
| ansResolved | 6021 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6042 | 7 | — | 0110-giac-2.js |
| announce | 6074 | 7 | — | 0110-giac-2.js |
| formBoxes | 6107 | 1 | — | 0110-giac-2.js |
| cfRow | 6109 | 1 | — | 0110-giac-2.js |
| cfCol | 6110 | 1 | — | 0110-giac-2.js |
| cfOp | 6111 | 1 | — | 0110-giac-2.js |
| cfBig | 6112 | 1 | — | 0110-giac-2.js |
| cfT | 6113 | 1 | — | 0110-giac-2.js |
| cfLbl | 6114 | 1 | — | 0110-giac-2.js |
| textWidth | 6214 | 1 | — | 0110-giac-2.js |
| cfTeX | 6216 | 1 | — | 0110-giac-2.js |
| renderTeX | 6217 | 4 | — | 0110-giac-2.js |
| scanBox | 6225 | 11 | — | 0110-giac-2.js |
| boxText | 6237 | 5 | — | 0110-giac-2.js |
| asUnknown | 6245 | 5 | — | 0110-giac-2.js |
| formUnknown | 6253 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6255 | 9 | — | 0110-giac-2.js |
| formVar | 6265 | 5 | — | 0110-giac-2.js |
| formValue | 6270 | 10 | — | 0110-giac-2.js |
| eqNames | 6281 | 4 | — | 0110-giac-2.js |
| countEq | 6285 | 1 | — | 0110-giac-2.js |
| formProblems | 6287 | 36 | — | 0110-giac-2.js |
| formMissing | 6324 | 9 | — | 0110-giac-2.js |
| openForm | 6334 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6457 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6519 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6543 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6593 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6597 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6632 | 7 | — | 0110-giac-2.js |
| showCellPos | 6639 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6644 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6673 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6683 | 1 | — | 0110-giac-2.js |
| buildEquations | 6684 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6718 | 2 | — | 0110-giac-2.js |
| removeEquation | 6720 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6731 | 6 | — | 0110-giac-2.js |
| eqSide | 6738 | 5 | — | 0110-giac-2.js |
| solveExpr | 6743 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6757 | 4 | — | 0110-giac-2.js |
| closeForm | 6761 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6773 | 4 | — | 0110-giac-2.js |
| focusBox | 6780 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6789 | 11 | — | 0110-giac-2.js |
| formEnter | 6803 | 17 | — | 0110-giac-2.js |
| formChanged | 6820 | 68 | — | 0110-giac-2.js |
| revealResult | 6892 | 14 | — | 0110-giac-2.js |
| formInsert | 6907 | 17 | — | 0110-giac-2.js |
| formCalculate | 6924 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6957 | 8 | — | 0110-giac-2.js |
| formRestore | 6965 | 8 | — | 0110-giac-2.js |
| formRemember | 6974 | 19 | — | 0110-giac-2.js |
| keepDraft | 6996 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7001 | 5 | — | 0110-giac-2.js |
| formStep | 7007 | 14 | — | 0110-giac-2.js |
| formClear | 7021 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7032 | 23 | — | 0110-giac-2.js |
| matrixCells | 7056 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7066 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7079 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7096 | 11 | — | 0110-giac-2.js |
| pasteValue | 7109 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7117 | 10 | — | 0110-giac-2.js |
| pastedValues | 7128 | 12 | — | 0110-giac-2.js |
| pasteText | 7142 | 6 | — | 0110-giac-2.js |
| clipApi | 7151 | 1 | — | 0110-giac-2.js |
| clipShow | 7154 | 4 | — | 0110-giac-2.js |
| clipLook | 7158 | 8 | — | 0110-giac-2.js |
| clipPaste | 7166 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7179 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7246 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7255 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7284 | 27 | — | 0110-giac-2.js |
| parseBlock | 7311 | 17 | — | 0110-giac-2.js |
| formPaste | 7328 | 42 | — | 0110-giac-2.js |
| splitTop | 7372 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7383 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7426 | 9 | — | 0110-giac-2.js |
| hasX | 7441 | 1 | — | 0110-giac-2.js |
| r6 | 7442 | 1 | — | 0110-giac-2.js |
| eqVars | 7443 | 4 | — | 0110-giac-2.js |
| formGraphable | 7447 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7467 | 12 | — | 0110-giac-2.js |
| around | 7479 | 1 | — | 0110-giac-2.js |
| pairText | 7480 | 1 | — | 0110-giac-2.js |
| formGraph | 7481 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7565 | 11 | — | 0120-giac-3.js |
| plotSystem | 7577 | 15 | — | 0120-giac-3.js |
| matrixRows | 7603 | 15 | — | 0120-giac-3.js |
| graphRoute | 7618 | 39 | — | 0120-giac-3.js |
| graphOf | 7657 | 23 | — | 0120-giac-3.js |
| graphLabel | 7681 | 2 | — | 0120-giac-3.js |
| plottable | 7688 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7697 | 1 | — | 0120-giac-3.js |
| beforeClose | 7699 | 4 | — | 0120-giac-3.js |
| selectBox | 7705 | 17 | — | 0120-giac-3.js |
| firstPart | 7724 | 1 | — | 0120-giac-3.js |
| referenceParts | 7738 | 1 | — | 0120-giac-3.js |
| referenceText | 7739 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7740 | 1 | — | 0120-giac-3.js |
| lineRefs | 7742 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7743 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7770 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7791 | 22 | — | 0120-giac-3.js |
| putAns | 7817 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7828 | 1 | — | 0120-giac-3.js |
| isOwnName | 7839 | 1 | — | 0120-giac-3.js |
| ansApart | 7840 | 1 | — | 0120-giac-3.js |
| ansFixed | 7841 | 12 | — | 0120-giac-3.js |
| ansNot | 7853 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7867 | 1 | — | 0120-giac-3.js |
| hasConstant | 7900 | 4 | — | 0120-giac-3.js |
| rowValue | 7905 | 9 | — | 0120-giac-3.js |
| insertText | 7917 | 1 | — | 0120-giac-3.js |
| wrapValue | 7918 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7921 | 7 | — | 0120-giac-3.js |
| roundHowText | 7929 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7935 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7941 | 1 | — | 0120-giac-3.js |
| sureZeros | 7946 | 5 | — | 0120-giac-3.js |
| farFrom | 7952 | 8 | — | 0120-giac-3.js |
| halfUlp | 7961 | 1 | — | 0120-giac-3.js |
| keptValue | 7969 | 8 | — | 0120-giac-3.js |
| applyUnc | 7979 | 1 | — | 0120-giac-3.js |
| settlePM | 7984 | 1 | — | 0120-giac-3.js |
| settleUnc | 7989 | 23 | — | 0120-giac-3.js |
| pmRight | 8029 | 1 | — | 0120-giac-3.js |
| lossKind | 8030 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8045 | 1 | — | 0120-giac-3.js |
| lossFound | 8049 | 18 | — | 0120-giac-3.js |
| settleLoss | 8069 | 35 | — | 0120-giac-3.js |
| lossPreview | 8106 | 6 | — | 0120-giac-3.js |
| decParts | 8114 | 1 | — | 0120-giac-3.js |
| sigDigits | 8116 | 1 | — | 0120-giac-3.js |
| roundSig | 8118 | 1 | — | 0120-giac-3.js |
| decAgree | 8120 | 1 | — | 0120-giac-3.js |
| curPrecision | 8122 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8126 | 1 | — | 0120-giac-3.js |
| ansBack | 8142 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8160 | 1 | — | 0120-giac-3.js |
| bigGet | 8166 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8169 | 1 | — | 0120-giac-3.js |
| bigTried | 8170 | 1 | — | 0120-giac-3.js |
| hpGet | 8171 | 1 | — | 0120-giac-3.js |
| selUnc | 8175 | 5 | — | 0120-giac-3.js |
| lineUsable | 8181 | 1 | — | 0120-giac-3.js |
| refApprox | 8183 | 7 | — | 0120-giac-3.js |
| refineRefs | 8194 | 36 | — | 0120-giac-3.js |
| askExact | 8236 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8244 | 10 | — | 0120-giac-3.js |
| knowSure | 8256 | 26 | — | 0120-giac-3.js |
| sureRefs | 8283 | 6 | — | 0120-giac-3.js |
| lineAgain | 8294 | 1 | — | 0120-giac-3.js |
| ungrouped | 8295 | 1 | — | 0120-giac-3.js |
| bigExact | 8296 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8337 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8349 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8355 | 4 | — | 0120-giac-3.js |
| insertResult | 8360 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8398 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8407 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8409 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8415 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8416 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8424 | 1 | — | 0120-giac-3.js |
| renderHistory | 8432 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8471 | 4 | — | 0120-giac-3.js |
| drawOlder | 8475 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8490 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8494 | 12 | — | 0120-giac-3.js |
| historyItem | 8507 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8570 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8596 | 16 | — | 0120-giac-3.js |
| oneItems | 8619 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8620 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8621 | 11 | — | 0120-giac-3.js |
| oneLines | 8632 | 14 | — | 0120-giac-3.js |
| edgeFade | 8648 | 6 | — | 0120-giac-3.js |
| fadeSel | 8658 | 1 | — | 0120-giac-3.js |
| fadesIn | 8659 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8672 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8684 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8715 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8767 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8768 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8776 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8811 | 1 | — | 0120-giac-3.js |
| historyMenu | 8812 | 93 | — | 0120-giac-3.js |
| functionOfX | 8908 | 8 | — | 0120-giac-3.js |
| outerParens | 8917 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8936 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8995 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9005 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9015 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9028 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9032 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9044 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9046 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9059 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9062 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9082 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9088 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9089 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9096 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9126 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9127 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9131 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9149 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9267 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9314 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9505 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9567 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9602 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9623 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10737 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10751 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10754 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10760 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10761 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10778 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10782 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10783 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10795 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10805 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10867 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10907 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11037 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11079 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11086 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11087 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11099 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11100 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11101 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11102 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11108 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11134 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11145 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11159 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11225 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11267 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11276 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11285 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11294 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11304 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11318 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11334 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11339 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11351 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11352 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11354 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11357 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11363 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11376 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11377 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11379 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11386 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11404 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11415 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11420 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11434 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11450 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11457 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11465 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11466 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11515 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11517 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11561 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11579 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11587 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11608 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11609 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11622 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11638 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11672 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11686 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11693 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11694 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11706 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11711 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11871 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11881 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11899 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11908 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11929 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11935 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11956 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11962 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11972 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11987 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12019 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12024 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12063 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12093 | 4 | — | 0150-a-line-of-the.js |
| layers | 12097 | 17 | — | 0150-a-line-of-the.js |
| panel | 12116 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12161 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12236 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12244 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12261 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12318 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12323 | 14 | — | 0160-examples.js |
| runStarter | 12337 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12347 | 1 | — | 0160-examples.js |
| useExample | 12489 | 5 | — | 0160-examples.js |
| openExamples | 12494 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12528 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12568 | 7 | — | 0170-catalogs.js |
| catName | 12612 | 1 | — | 0170-catalogs.js |
| openCatalog | 12765 | 73 | — | 0170-catalogs.js |
| localName | 12843 | 8 | — | 0170-catalogs.js |
| catalogRow | 12851 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12891 | 6 | — | 0170-catalogs.js |
| argSep | 12899 | 1 | — | 0170-catalogs.js |
| syntaxText | 12900 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12911 | 4 | — | 0170-catalogs.js |
| useItem | 12915 | 5 | — | 0170-catalogs.js |
| unitText | 12957 | 5 | — | 0170-catalogs.js |
| loadSugData | 12962 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12969 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12997 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13013 | 15 | — | 0170-catalogs.js |
| unitsIn | 13030 | 14 | — | 0170-catalogs.js |
| unitNote | 13044 | 1 | — | 0170-catalogs.js |
| conversionChips | 13082 | 13 | — | 0170-catalogs.js |
| nameChips | 13097 | 40 | — | 0170-catalogs.js |
| unitCategory | 13138 | 4 | — | 0170-catalogs.js |
| showSuggest | 13142 | 11 | — | 0170-catalogs.js |
| applySuggest | 13154 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13175 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13217 | 62 | — | 0170-catalogs.js |
| argContext | 13285 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13303 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13340 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13368 | 1 | — | 0180-plot.js |
| topParts | 13370 | 12 | — | 0180-plot.js |
| topEquals | 13383 | 9 | — | 0180-plot.js |
| polarText | 13393 | 1 | — | 0180-plot.js |
| lineItems | 13395 | 28 | — | 0180-plot.js |
| equal2dKey | 13427 | 1 | — | 0180-plot.js |
| equal2dFor | 13428 | 9 | — | 0180-plot.js |
| plotItems | 13437 | 7 | — | 0180-plot.js |
| itemDefines | 13447 | 1 | — | 0180-plot.js |
| boxKind | 13462 | 1 | — | 0180-plot.js |
| tRange | 13464 | 1 | — | 0180-plot.js |
| sampleCurve | 13466 | 28 | — | 0180-plot.js |
| marchCells | 13496 | 48 | — | 0180-plot.js |
| gridAxis | 13544 | 1 | — | 0180-plot.js |
| computeImplicit | 13546 | 50 | — | 0180-plot.js |
| implicitWindow | 13597 | 8 | — | 0180-plot.js |
| shownExpr | 13608 | 1 | — | 0180-plot.js |
| setItems | 13609 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13649 | 1 | — | 0190-sliders.js |
| fkLetters | 13652 | 4 | — | 0190-sliders.js |
| sliderLetters | 13656 | 10 | — | 0190-sliders.js |
| withSliders | 13667 | 4 | — | 0190-sliders.js |
| sliderOf | 13674 | 9 | — | 0190-sliders.js |
| sliderSet | 13683 | 5 | — | 0190-sliders.js |
| sliderValues | 13688 | 5 | — | 0190-sliders.js |
| sliderShown | 13693 | 1 | — | 0190-sliders.js |
| sliderBox | 13696 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13824 | 22 | — | 0190-sliders.js |
| sliderGif | 13848 | 39 | — | 0190-sliders.js |
| frameWithBand | 13888 | 12 | — | 0190-sliders.js |
| closedCurve | 13902 | 6 | — | 0190-sliders.js |
| selfCrossings | 13914 | 35 | — | 0190-sliders.js |
| crossesItself | 13949 | 38 | — | 0190-sliders.js |
| polarCover | 13996 | 40 | — | 0190-sliders.js |
| overlapShare | 14036 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14076 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14107 | 1 | — | 0190-sliders.js |
| curveValue | 14108 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14126 | 23 | — | 0190-sliders.js |
| computeCurves | 14149 | 12 | — | 0190-sliders.js |
| curvesBox | 14162 | 8 | — | 0190-sliders.js |
| drawCurves | 14170 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14190 | 10 | — | 0190-sliders.js |
| openPlot | 14200 | 212 | — | 0190-sliders.js |
| openPlotWith | 14420 | 30 | — | 0190-sliders.js |
| askEngine | 14455 | 4 | — | 0190-sliders.js |
| askNumber | 14464 | 4 | — | 0190-sliders.js |
| askText | 14470 | 1 | — | 0190-sliders.js |
| withoutC | 14474 | 8 | — | 0190-sliders.js |
| applyPending | 14483 | 45 | — | 0190-sliders.js |
| compute | 14528 | 98 | — | 0190-sliders.js |
| autoView | 14626 | 50 | — | 0190-sliders.js |
| ctlRoom | 14677 | 4 | — | 0190-sliders.js |
| withoutRoom | 14682 | 5 | — | 0190-sliders.js |
| gifRoom | 14688 | 5 | — | 0190-sliders.js |
| niceStep | 14693 | 6 | — | 0190-sliders.js |
| fmt | 14700 | 7 | — | 0190-sliders.js |
| gridValues | 14709 | 8 | — | 0190-sliders.js |
| viewOk | 14718 | 4 | — | 0190-sliders.js |
| draw | 14722 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14833 | 27 | — | 0190-sliders.js |
| shortValue | 14862 | 10 | — | 0190-sliders.js |
| zoom | 14872 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14903 | 134 | — | 0190-sliders.js |
| showPoint | 15037 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15063 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15111 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15112 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15117 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15133 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15137 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15138 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15153 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15182 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15192 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15213 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15265 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15269 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15270 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15272 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15276 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15287 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15298 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15308 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15334 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15350 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15371 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15378 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15385 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15404 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15422 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15424 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15437 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15466 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15471 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15494 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15514 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15537 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15543 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15550 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15569 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15600 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15612 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15625 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15627 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15632 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15638 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15639 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15641 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15642 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15649 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15660 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15688 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15756 | 62 | — | 0230-area.js |
| syncAreaBox | 15819 | 8 | — | 0230-area.js |
| setAreaOpen | 15829 | 11 | — | 0230-area.js |
| revToggled | 15842 | 11 | — | 0230-area.js |
| revFailed | 15861 | 6 | — | 0230-area.js |
| revLit | 15867 | 1 | — | 0230-area.js |
| revTo3d | 15868 | 25 | — | 0230-area.js |
| revHint | 15895 | 13 | — | 0230-area.js |
| revReady | 15910 | 7 | — | 0230-area.js |
| buildShapes | 15921 | 27 | — | 0230-area.js |
| buildShapes2d | 15948 | 1 | — | 0230-area.js |
| drawShape2d | 15951 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15963 | 23 | — | 0230-area.js |
| areaG | 15986 | 1 | — | 0230-area.js |
| areaTyped | 15990 | 1 | — | 0230-area.js |
| areaPairChanged | 15991 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16063 | 16 | — | 0230-area.js |
| findCrossings | 16083 | 35 | — | 0230-area.js |
| crossingsOver | 16121 | 12 | — | 0230-area.js |
| niceNumber | 16135 | 14 | — | 0230-area.js |
| short | 16149 | 1 | — | 0230-area.js |
| splitRoots | 16151 | 8 | — | 0230-area.js |
| computeArea | 16162 | 11 | — | 0230-area.js |
| areaNotDrawn | 16174 | 10 | — | 0230-area.js |
| areaKey | 16185 | 4 | — | 0230-area.js |
| showAreaMode | 16189 | 7 | — | 0230-area.js |
| setAreaMode | 16196 | 11 | — | 0230-area.js |
| revealArea | 16208 | 9 | — | 0230-area.js |
| computeAreaOnly | 16218 | 75 | — | 0230-area.js |
| seriesY | 16295 | 11 | — | 0230-area.js |
| drawArea | 16306 | 88 | — | 0230-area.js |
| fmtK | 16395 | 5 | — | 0230-area.js |
| revState | 16401 | 4 | — | 0230-area.js |
| revUndoable | 16405 | 12 | — | 0230-area.js |
| revRestore | 16417 | 7 | — | 0230-area.js |
| revOpen | 16425 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16444 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16445 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16447 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16452 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16464 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16467 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16482 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16516 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16523 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16531 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16552 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16562 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16566 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16621 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16623 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16761 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16788 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16871 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17017 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17049 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17062 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17078 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17079 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17081 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17093 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17106 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17113 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17117 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17128 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17334 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17351 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17516 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17534 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17537 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17561 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17581 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17588 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17613 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17626 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17692 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17805 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17840 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17853 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17883 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17905 | 1 | — | 0260-volume.js |
| shapeTo3d | 17907 | 7 | — | 0260-volume.js |
| buildVolume3d | 17914 | 143 | — | 0260-volume.js |
| volumeAuto | 18059 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18071 | 6 | — | 0260-volume.js |
| drawSphere | 18079 | 26 | — | 0260-volume.js |
| clearVolume | 18106 | 8 | — | 0260-volume.js |
| setVolumeShade | 18116 | 15 | — | 0260-volume.js |
| solidNow | 18139 | 7 | — | 0260-volume.js |
| showSolidValues | 18146 | 17 | — | 0260-volume.js |
| solidRefresh | 18164 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18169 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18176 | 30 | — | 0260-volume.js |
| volumeSetup | 18207 | 10 | — | 0260-volume.js |
| realRegion | 18227 | 10 | — | 0260-volume.js |
| findRealRegion | 18237 | 58 | — | 0260-volume.js |
| signChanges | 18296 | 9 | — | 0260-volume.js |
| polar | 18305 | 1 | — | 0260-volume.js |
| regionExpr | 18308 | 6 | — | 0260-volume.js |
| regionNumeric | 18316 | 10 | — | 0260-volume.js |
| regionDigits | 18327 | 1 | — | 0260-volume.js |
| regionExact | 18333 | 1 | — | 0260-volume.js |
| regionIntegral | 18336 | 9 | — | 0260-volume.js |
| aboutValue | 18346 | 1 | — | 0260-volume.js |
| computeVolume | 18349 | 32 | — | 0260-volume.js |
| encOffer | 18384 | 9 | — | 0260-volume.js |
| computeSurface | 18395 | 64 | — | 0260-volume.js |
| encD | 18482 | 1 | — | 0260-volume.js |
| encGrid | 18484 | 5 | — | 0260-volume.js |
| encParts | 18490 | 22 | — | 0260-volume.js |
| encEdge | 18514 | 14 | — | 0260-volume.js |
| nearSimples | 18529 | 12 | — | 0260-volume.js |
| nearSimple | 18541 | 1 | — | 0260-volume.js |
| shiftSq | 18543 | 1 | — | 0260-volume.js |
| encValues | 18545 | 1 | — | 0260-volume.js |
| encRound | 18547 | 39 | — | 0260-volume.js |
| encRect | 18588 | 33 | — | 0260-volume.js |
| encSum | 18623 | 28 | — | 0260-volume.js |
| encNumeric | 18653 | 6 | — | 0260-volume.js |
| encText | 18660 | 12 | — | 0260-volume.js |
| encExpr | 18674 | 13 | — | 0260-volume.js |
| encIntegral | 18689 | 20 | — | 0260-volume.js |
| encRegion | 18712 | 34 | — | 0260-volume.js |
| computeEnclosed | 18747 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18837 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18838 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18851 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18863 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18884 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18886 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18986 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19059 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19076 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19076 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19078 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19085 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19100 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19108 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19114 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19148 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19158 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19170 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19254 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19260 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19269 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19348 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19350 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19359 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19384 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19415 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19481 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19501 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19514 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19525 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19526 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19532 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19590 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19591 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19591 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19592 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19593 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19594 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19595 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19632 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19646 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19647 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19653 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19677 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19686 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19721 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19728 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19731 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19738 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19756 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19760 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19786 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19793 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19798 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19799 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19987 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20000 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20050 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20058 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20074 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20108 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20126 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20127 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20134 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20140 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20152 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20157 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20172 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20191 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20212 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20262 | 10 | — | 0290-3d-plot-1.js |
| labText | 20273 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20276 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20277 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20288 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20303 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20308 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20327 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20342 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20371 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20373 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20375 | 1 | — | 0290-3d-plot-1.js |
| digits | 20377 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20387 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20391 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20398 | 29 | — | 0290-3d-plot-1.js |
| digText | 20428 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20437 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20439 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20441 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20445 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20457 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20537 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20546 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20562 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20569 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20742 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20769 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20798 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20819 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20831 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20844 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20857 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20915 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20918 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20947 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21025 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21056 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21097 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21142 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21149 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21155 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21164 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21169 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21175 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21176 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21177 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21181 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21182 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21183 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21191 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21243 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21267 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21324 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21354 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21387 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21411 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21418 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21477 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21484 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21695 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21714 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21757 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21760 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21761 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21763 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21767 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21773 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21888 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21937 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21957 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22092 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22105 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22162 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22283 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22448 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22491 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22692 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22713 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22715 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22726 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22745 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22776 | 1 | — | 0310-3d-plot-3.js |
| pp | 22778 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22781 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22788 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22798 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22805 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22843 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22883 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22891 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22898 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22928 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22930 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22937 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22954 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22968 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23043 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23158 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23228 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23257 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23310 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23335 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23394 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23406 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23658 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23662 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24449 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24462 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24483 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24514 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24734 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24735 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24737 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24746 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24747 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24749 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24752 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24753 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24759 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24770 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24771 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24784 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24817 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24831 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24851 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24874 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24898 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24919 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24934 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24954 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24980 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24991 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25015 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25028 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25054 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25591 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25597 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25599 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25618 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25676 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25680 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25686 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25694 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25706 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25912 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25915 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25918 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25919 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25920 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25946 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25953 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25965 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25974 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25994 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26017 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26023 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26027 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26046 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26084 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26128 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26162 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26164 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26165 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26171 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26173 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26185 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26198 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26210 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26221 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26240 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26253 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26275 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26282 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26294 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26299 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26344 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26372 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26387 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26424 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26492 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26712 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26737 | 14 | — | 0380-user-definitions.js |
| noteNames | 26752 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26771 | 8 | — | 0380-user-definitions.js |
| noArgument | 26780 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26781 | 27 | — | 0380-user-definitions.js |
| renameDef | 26812 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26823 | 5 | — | 0380-user-definitions.js |
| defsNow | 26829 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26835 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26851 | 1 | — | 0380-user-definitions.js |
| openDefs | 26852 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27007 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27015 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27034 | 9 | — | 0390-exchange-rates.js |
| openRates | 27043 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27077 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27087 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27088 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27097 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27108 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27118 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27162 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27183 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27195 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27208 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27221 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27222 | 28 | — | 0400-history-search-selection.js |
| selKey | 27255 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27256 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27280 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27305 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27313 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27342 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27350 | 12 | — | 0400-history-search-selection.js |
| selMore | 27362 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27435 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27440 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27452 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27453 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27469 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27478 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27504 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27530 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27544 | 7 | — | 0410-memory-keys.js |
| showMemory | 27551 | 10 | — | 0410-memory-keys.js |
| memOp | 27567 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27585 | 3 | — | 0410-memory-keys.js |
| memAdd | 27590 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27659 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27673 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27678 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27695 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27705 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27711 | 5 | — | 0420-what-is-new.js |
| closeNews | 27718 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27719 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27775 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27798 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27799 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27802 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27813 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27815 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27844 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27854 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27859 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27868 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27918 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27920 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27936 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27945 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27954 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27972 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27994 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28012 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28021 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28038 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28041 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28047 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28056 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28066 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28077 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28101 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28122 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28123 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28137 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28143 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28149 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28164 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28268 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28275 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28303 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28309 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28318 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28325 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28332 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28334 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28340 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28345 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28350 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28351 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28352 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28361 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28366 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28377 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28384 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28408 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28411 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28428 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28459 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28466 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28469 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28472 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28476 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28487 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28506 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28725 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28743 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28745 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28753 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28756 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28765 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28772 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28779 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28807 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28808 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28812 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28824 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28838 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28900 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28933 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29021 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29034 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 29067 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29131 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29133 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29171 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29178 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29180 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29181 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29183 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29183 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29185 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29187 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29190 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29194 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29194 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29196 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29197 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29198 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29200 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29202 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29215 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29219 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29220 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29224 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29283 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29293 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29303 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29401 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29475 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29524 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29598 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29638 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29644 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29702 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29709 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29711 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29731 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29732 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29733 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29735 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29738 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29739 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29785 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29800 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29804 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29810 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29816 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29862 | 1 | — | 0450-conversion.js |
| fuelFrom | 29863 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29866 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29885 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29887 | 5 | — | 0460-statistics-1.js |
| statNum | 29893 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29908 | 5 | — | 0460-statistics-1.js |
| statVal | 29917 | 4 | — | 0460-statistics-1.js |
| statPlain | 29929 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29940 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29952 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29964 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29977 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29984 | 4 | — | 0460-statistics-1.js |
| statMedian | 29994 | 1 | — | 0460-statistics-1.js |
| statSum | 29998 | 5 | — | 0460-statistics-1.js |
| statOne | 30004 | 17 | — | 0460-statistics-1.js |
| allSame | 30024 | 1 | — | 0460-statistics-1.js |
| statLine | 30027 | 17 | — | 0460-statistics-1.js |
| statR2 | 30046 | 10 | — | 0460-statistics-1.js |
| statModels | 30057 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30174 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30187 | 21 | — | 0460-statistics-1.js |
| slipKey | 30236 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30238 | 155 | — | 0460-statistics-1.js |
| importDecode | 30408 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30425 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30446 | 7 | — | 0460-statistics-1.js |
| importParse | 30454 | 33 | — | 0460-statistics-1.js |
| importFailText | 30487 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30498 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30513 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30588 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30612 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30618 | 2 | — | 0460-statistics-1.js |
| noteWord | 30622 | 1 | — | 0460-statistics-1.js |
| noteUses | 30624 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30638 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31312 | 9 | — | 0460-statistics-1.js |
| DISTS | 31322 | 7 | — | 0460-statistics-1.js |
| distCheck | 31331 | 7 | — | 0460-statistics-1.js |
| distPdf | 31339 | 14 | — | 0460-statistics-1.js |
| distMoments | 31374 | 7 | — | 0470-statistics-2.js |
| distRange | 31381 | 8 | — | 0470-statistics-2.js |
| distExpr | 31395 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31412 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31455 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31483 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31499 | 8 | — | 0470-statistics-2.js |
| tickNum | 31507 | 1 | — | 0470-statistics-2.js |
| binStep | 31511 | 10 | — | 0470-statistics-2.js |
| statPoly | 31522 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31543 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31545 | 1 | — | 0470-statistics-2.js |
| statsNow | 31551 | 1 | — | 0470-statistics-2.js |
| statsWith | 31558 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31570 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31593 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31607 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32349 | 5 | — | 0470-statistics-2.js |
| convertPane | 32356 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32363 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32787 | 1 | — | 0480-tools-1.js |
| toolMatches | 32788 | 6 | — | 0480-tools-1.js |
| toolTexts | 32799 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32812 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32821 | 4 | — | 0480-tools-1.js |
| toolMoment | 32830 | 1 | — | 0480-tools-1.js |
| toolCopy | 32831 | 1 | — | 0480-tools-1.js |
| toolKeep | 32832 | 1 | — | 0480-tools-1.js |
| toolMemo | 32834 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32835 | 1 | — | 0480-tools-1.js |
| itApi | 32836 | 8 | — | 0480-tools-1.js |
| loadCAD | 32845 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32851 | 4 | — | 0480-tools-1.js |
| cadApi | 32855 | 12 | — | 0480-tools-1.js |
| openCAD | 32867 | 4 | — | 0480-tools-1.js |
| pickCad | 32873 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32898 | 8 | — | 0480-tools-1.js |
| cadArrived | 32906 | 26 | — | 0480-tools-1.js |
| loadAR | 32933 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32936 | 4 | — | 0480-tools-1.js |
| arApi | 32942 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32949 | 3 | — | 0480-tools-1.js |
| loadTech | 32955 | 4 | — | 0480-tools-1.js |
| jsonOf | 32959 | 1 | — | 0480-tools-1.js |
| techApi | 32960 | 23 | — | 0480-tools-1.js |
| openTech | 32983 | 3 | — | 0480-tools-1.js |
| openToolLine | 32987 | 1 | — | 0480-tools-1.js |
| itKindOf | 32992 | 15 | — | 0480-tools-1.js |
| itWork | 33007 | 4 | — | 0480-tools-1.js |
| itPreview | 33012 | 8 | — | 0480-tools-1.js |
| itCommit | 33021 | 11 | — | 0480-tools-1.js |
| updateItBand | 33035 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33051 | 3 | — | 0480-tools-1.js |
| useTool | 33054 | 11 | — | 0480-tools-1.js |
| toolRow | 33065 | 5 | — | 0480-tools-1.js |
| openTools | 33070 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33136 | 2 | — | 0480-tools-1.js |
| PV | 33139 | 23 | — | 0480-tools-1.js |
| PHYS | 33164 | 144 | — | 0480-tools-1.js |
| sigDigits | 33309 | 8 | — | 0480-tools-1.js |
| sigRound | 33319 | 13 | — | 0480-tools-1.js |
| unitShow | 33333 | 1 | — | 0480-tools-1.js |
| supNum | 33334 | 1 | — | 0480-tools-1.js |
| unitDim | 33337 | 8 | — | 0480-tools-1.js |
| closedExpr | 33348 | 1 | — | 0480-tools-1.js |
| physValue | 33349 | 16 | — | 0480-tools-1.js |
| physParse | 33366 | 6 | — | 0480-tools-1.js |
| physSolve | 33373 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33415 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33610 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33611 | 1 | — | 0480-tools-1.js |
| prRng | 33614 | 5 | — | 0480-tools-1.js |
| prGcd | 33619 | 1 | — | 0480-tools-1.js |
| prQ | 33620 | 1 | — | 0480-tools-1.js |
| prQtext | 33621 | 1 | — | 0480-tools-1.js |
| prPoly | 33624 | 9 | — | 0480-tools-1.js |
| prMake | 33634 | 75 | — | 0480-tools-1.js |
| prSteps | 33710 | 1 | — | 0480-tools-1.js |
| prAsk | 33711 | 6 | — | 0480-tools-1.js |
| prAnswer | 33718 | 8 | — | 0480-tools-1.js |
| prParts | 33727 | 7 | — | 0480-tools-1.js |
| prJudge | 33735 | 23 | — | 0480-tools-1.js |
| prHint | 33759 | 11 | — | 0480-tools-1.js |
| prRedo | 33770 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33771 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33772 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33776 | 2 | — | 0480-tools-1.js |
| prIsIT | 33778 | 1 | — | 0480-tools-1.js |
| prSub | 33779 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33780 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33781 | 76 | — | 0480-tools-1.js |
| prAskIT | 33857 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33883 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33895 | 18 | — | 0480-tools-1.js |
| prHintIT | 33914 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33942 | 32 | — | 0480-tools-1.js |
| itGoName | 34090 | 6 | — | 0490-tools-2.js |
| itGo | 34096 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34101 | 23 | — | 0490-tools-2.js |
| openITIndex | 34124 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34138 | 13 | — | 0490-tools-2.js |
| prPrint | 34151 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34161 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34271 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34355 | 1 | — | 0490-tools-2.js |
| cardOf | 34364 | 1 | — | 0490-tools-2.js |
| levelName | 34365 | 1 | — | 0490-tools-2.js |
| openLearn | 34366 | 30 | — | 0490-tools-2.js |
| cardGraph | 34397 | 37 | — | 0490-tools-2.js |
| cardExample | 34438 | 18 | — | 0490-tools-2.js |
| cardSection | 34456 | 1 | — | 0490-tools-2.js |
| symLearned | 34473 | 1 | — | 0490-tools-2.js |
| symDictInto | 34474 | 26 | — | 0490-tools-2.js |
| symExample | 34504 | 7 | — | 0490-tools-2.js |
| symSlider | 34512 | 28 | — | 0490-tools-2.js |
| openSymCard | 34541 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34568 | 33 | — | 0490-tools-2.js |
| openCard | 34602 | 34 | — | 0490-tools-2.js |
| autoArgs | 34637 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34638 | 27 | — | 0490-tools-2.js |
| keyWhere | 34669 | 8 | — | 0490-tools-2.js |
| howShown | 34677 | 1 | — | 0490-tools-2.js |
| howGo | 34678 | 1 | — | 0490-tools-2.js |
| howRow | 34679 | 9 | — | 0490-tools-2.js |
| cardForLine | 34689 | 24 | — | 0490-tools-2.js |
| cardKeys | 34714 | 1 | — | 0490-tools-2.js |
| cardHow | 34719 | 7 | — | 0490-tools-2.js |
| lsE | 34727 | 1 | — | 0490-tools-2.js |
| lsS | 34728 | 1 | — | 0490-tools-2.js |
| ownText | 34730 | 1 | — | 0490-tools-2.js |
| lessonFill | 34741 | 10 | — | 0490-tools-2.js |
| prHow | 34753 | 1 | — | 0490-tools-2.js |
| unitSheet | 34756 | 10 | — | 0490-tools-2.js |
| newestLine | 34769 | 1 | — | 0490-tools-2.js |
| openToolId | 34770 | 1 | — | 0490-tools-2.js |
| open3dTry | 34771 | 7 | — | 0490-tools-2.js |
| needLine | 34778 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34779 | 36 | — | 0490-tools-2.js |
| openAppCard | 34815 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34834 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34839 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34847 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34859 | 8 | — | 0500-lists.js |
| openLists | 34867 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34891 | 2 | — | 0510-result-actions.js |
| copyActs | 34893 | 1 | — | 0510-result-actions.js |
| valueSheet | 34894 | 6 | — | 0510-result-actions.js |
| resultSheet | 34908 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34921 | 7 | — | 0510-result-actions.js |
| keepResult | 34935 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35109 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35317 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35359 | 1 | — | 0520-settings.js |
| updateChips | 35360 | 12 | — | 0520-settings.js |
| fitBar | 35380 | 6 | — | 0520-settings.js |
| fitEntry | 35400 | 15 | — | 0520-settings.js |
| fieldInSight | 35416 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35426 | 10 | — | 0520-settings.js |
| precisionOther | 35437 | 6 | — | 0520-settings.js |
| cycle | 35443 | 7 | — | 0520-settings.js |
| quickNow | 35454 | 1 | — | 0520-settings.js |
| quickSheet | 35455 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35477 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35499 | 5 | — | 0530-about.js |
| shareApp | 35505 | 6 | — | 0530-about.js |
| sendFeedback | 35513 | 9 | — | 0530-about.js |
| openAbout | 35522 | 51 | — | 0530-about.js |
| loadLicenses | 35574 | 10 | — | 0530-about.js |
| openLicenses | 35584 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35614 | 1 | — | 0540-pro.js |
| proPrompt | 35620 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35657 | 5 | — | 0540-pro.js |
| openTerms | 35665 | 1 | — | 0540-pro.js |
| cautionLine | 35671 | 4 | — | 0540-pro.js |
| joinSentences | 35676 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35681 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35693 | 1 | — | 0540-pro.js |
| PRO_LINE | 35695 | 24 | — | 0540-pro.js |
| PRO_INFO | 35720 | 32 | — | 0540-pro.js |
| proFeatures | 35756 | 7 | — | 0540-pro.js |
| proIco | 35786 | 6 | — | 0540-pro.js |
| freeFeatures | 35793 | 6 | — | 0540-pro.js |
| openPro | 35799 | 7 | — | 0540-pro.js |
| proStrip | 35810 | 18 | — | 0540-pro.js |
| fillPro | 35828 | 78 | — | 0540-pro.js |
| buyPro | 35906 | 4 | — | 0540-pro.js |
| restorePro | 35910 | 5 | — | 0540-pro.js |
| proChanged | 35916 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35932 | 30 | — | 0550-export.js |
| plainNumber | 35967 | 4 | — | 0550-export.js |
| clearHistImport | 35979 | 4 | histImport | 0550-export.js |
| importHistory | 35983 | 6 | histImport | 0550-export.js |
| csvContext | 36004 | 6 | — | 0550-export.js |
| readContext | 36010 | 13 | — | 0550-export.js |
| mapSnapshot | 36023 | 1 | — | 0550-export.js |
| fitFormOk | 36028 | 1 | — | 0550-export.js |
| histArith | 36029 | 1 | — | 0550-export.js |
| histValueOk | 36030 | 1 | — | 0550-export.js |
| saysExact | 36033 | 1 | — | 0550-export.js |
| keptValueOk | 36034 | 1 | — | 0550-export.js |
| histDec | 36042 | 1 | — | 0550-export.js |
| histKindCell | 36050 | 1 | — | 0550-export.js |
| histValueCell | 36058 | 1 | — | 0550-export.js |
| histSolFits | 36061 | 9 | — | 0550-export.js |
| histValueFits | 36073 | 21 | — | 0550-export.js |
| histToolFromFile | 36098 | 15 | — | 0550-export.js |
| exprForm | 36117 | 1 | — | 0550-export.js |
| histKeyExpr | 36118 | 1 | — | 0550-export.js |
| histFromComma | 36120 | 7 | — | 0550-export.js |
| histFromFile | 36131 | 6 | — | 0550-export.js |
| histExprFromFile | 36140 | 4 | — | 0550-export.js |
| histMinute | 36146 | 1 | — | 0550-export.js |
| histFileSame | 36159 | 23 | — | 0550-export.js |
| histAnswerKey | 36185 | 6 | — | 0550-export.js |
| histSameLine | 36194 | 2 | — | 0550-export.js |
| renumberRead | 36200 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36215 | 6 | — | 0550-export.js |
| parseHistoryFile | 36222 | 94 | — | 0550-export.js |
| histCsvKey | 36341 | 1 | — | 0550-export.js |
| readHistoryFile | 36350 | 85 | histPinned | 0550-export.js |
| historyFileText | 36439 | 1 | — | 0550-export.js |
| exportHistory | 36442 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36473 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36478 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36486 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36496 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36502 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36511 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36529 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36559 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36582 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36589 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36625 | 7 | — | 0570-back-pause.js |
| resetKeys | 36636 | 5 | — | 0570-back-pause.js |
| resetSheet | 36641 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36666 | 12 | — | 0570-back-pause.js |
| undoReady | 36680 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36684 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36686 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36689 | 7 | — | 0570-back-pause.js |
| resetAll | 36696 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36726 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36735 | 23 | — | 0570-back-pause.js |
| defsOf | 36758 | 1 | — | 0570-back-pause.js |
| namesGone | 36760 | 10 | — | 0570-back-pause.js |
| putBackLater | 36773 | 7 | — | 0570-back-pause.js |
| lostSheet | 36782 | 10 | — | 0570-back-pause.js |
| resetUndo | 36792 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36853 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36862 | 4 | — | 0570-back-pause.js |
| plainObj | 36866 | 1 | — | 0570-back-pause.js |
| keptInner | 36868 | 1 | — | 0570-back-pause.js |
| nameOk | 36870 | 1 | — | 0570-back-pause.js |
| textOk | 36871 | 1 | — | 0570-back-pause.js |
| defVarOk | 36872 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36873 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36876 | 2 | — | 0570-back-pause.js |
| backupValue | 36879 | 57 | — | 0570-back-pause.js |
| backupCheck | 36939 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36988 | 4 | — | 0570-back-pause.js |
| utf8Size | 37013 | 10 | — | 0570-back-pause.js |
| megabytes | 37023 | 1 | — | 0570-back-pause.js |
| groupedInt | 37024 | 1 | — | 0570-back-pause.js |
| backupOver | 37026 | 35 | — | 0570-back-pause.js |
| backupData | 37062 | 24 | — | 0570-back-pause.js |
| backupExport | 37086 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37123 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37137 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37155 | 13 | — | 0570-back-pause.js |
| backupArrived | 37169 | 7 | — | 0570-back-pause.js |
| backupSheet | 37177 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37207 | 1 | — | 0570-back-pause.js |
| defineEach | 37209 | 13 | — | 0570-back-pause.js |
| backupApply | 37222 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37273 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37274 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37307 | 3 | — | 0580-boot.js |
| activeSkin | 37310 | 1 | — | 0580-boot.js |
| skinFace | 37312 | 6 | — | 0580-boot.js |
| openSettingAt | 37319 | 8 | — | 0580-boot.js |
| openThemes | 37328 | 5 | — | 0580-boot.js |
| closeSkinTip | 37338 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37339 | 21 | skinTip | 0580-boot.js |
| tellBars | 37363 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37373 | 7 | — | 0580-boot.js |
| addKeyHint | 37381 | 4 | — | 0580-boot.js |
| syncKeyHints | 37385 | 6 | — | 0580-boot.js |
| fitKeyHints | 37393 | 13 | — | 0580-boot.js |
| applyTheme | 37407 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37438 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37462 | 19 | — | 0580-boot.js |
| chooseLanguage | 37484 | 5 | — | 0580-boot.js |
| langAutoLabel | 37490 | 5 | — | 0580-boot.js |
| langAutoNote | 37495 | 1 | — | 0580-boot.js |
| setLanguage | 37496 | 25 | — | 0580-boot.js |
| boot | 37545 | 29 | — | 0580-boot.js |
| startupMark | 37579 | 8 | — | 0580-boot.js |
| startEngine | 37587 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
