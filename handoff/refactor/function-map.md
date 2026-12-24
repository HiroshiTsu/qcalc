# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,414、ページの関数の一番上の関数 1,673、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23362 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31315 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30346 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24754 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5355 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23106 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26192 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32071 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28214 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13902 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34879 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16829 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25406 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22191 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9205 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33123 | 187 | tools | 0480-tools-1.js |
| build3d | 19500 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21184 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20269 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17052 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21983 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11602 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29946 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26561 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 32872 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16572 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17615 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4828 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16324 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14604 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11770 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28448 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10944 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2316 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2552 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26742 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8322 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26870 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30219 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 52 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 7 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12721 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37042 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5319 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5319 | 3 | 2 | commit, commitWork |
| skinTip | 37107 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5319 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12155 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12721 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35746 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27652 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35259 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1825 | 2 | 1 | showPreview |
| progEl | 2488 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3487 | 2 | 1 | exprChanged |
| busyTimer | 5319 | 2 | 1 | commitWork |
| flashTimer | 5644 | 2 | 1 | flashRecorded |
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
| keptGoesOn | 5641 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5645 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5654 | 12 | — | 0100-giac-1.js |
| keepLine | 5666 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5707 | 20 | — | 0100-giac-1.js |
| releaseKept | 5729 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5761 | 1 | — | 0100-giac-1.js |
| keptCut | 5768 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5819 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5844 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5854 | 16 | — | 0100-giac-1.js |
| definitionMade | 5870 | 25 | — | 0100-giac-1.js |
| setInput | 5895 | 12 | — | 0100-giac-1.js |
| hasAns | 5913 | 1 | — | 0110-giac-2.js |
| ansResolved | 5914 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5935 | 7 | — | 0110-giac-2.js |
| announce | 5967 | 7 | — | 0110-giac-2.js |
| formBoxes | 6000 | 1 | — | 0110-giac-2.js |
| cfRow | 6002 | 1 | — | 0110-giac-2.js |
| cfCol | 6003 | 1 | — | 0110-giac-2.js |
| cfOp | 6004 | 1 | — | 0110-giac-2.js |
| cfBig | 6005 | 1 | — | 0110-giac-2.js |
| cfT | 6006 | 1 | — | 0110-giac-2.js |
| cfLbl | 6007 | 1 | — | 0110-giac-2.js |
| textWidth | 6107 | 1 | — | 0110-giac-2.js |
| cfTeX | 6109 | 1 | — | 0110-giac-2.js |
| renderTeX | 6110 | 4 | — | 0110-giac-2.js |
| scanBox | 6118 | 11 | — | 0110-giac-2.js |
| boxText | 6130 | 5 | — | 0110-giac-2.js |
| asUnknown | 6138 | 5 | — | 0110-giac-2.js |
| formUnknown | 6146 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6148 | 9 | — | 0110-giac-2.js |
| formVar | 6158 | 5 | — | 0110-giac-2.js |
| formValue | 6163 | 10 | — | 0110-giac-2.js |
| eqNames | 6174 | 4 | — | 0110-giac-2.js |
| countEq | 6178 | 1 | — | 0110-giac-2.js |
| formProblems | 6180 | 36 | — | 0110-giac-2.js |
| formMissing | 6217 | 9 | — | 0110-giac-2.js |
| openForm | 6227 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6350 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6412 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6436 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6486 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6490 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6525 | 7 | — | 0110-giac-2.js |
| showCellPos | 6532 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6537 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6566 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6576 | 1 | — | 0110-giac-2.js |
| buildEquations | 6577 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6611 | 2 | — | 0110-giac-2.js |
| removeEquation | 6613 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6624 | 6 | — | 0110-giac-2.js |
| eqSide | 6631 | 5 | — | 0110-giac-2.js |
| solveExpr | 6636 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6650 | 4 | — | 0110-giac-2.js |
| closeForm | 6654 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6666 | 4 | — | 0110-giac-2.js |
| focusBox | 6673 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6682 | 11 | — | 0110-giac-2.js |
| formEnter | 6696 | 17 | — | 0110-giac-2.js |
| formChanged | 6713 | 68 | — | 0110-giac-2.js |
| revealResult | 6785 | 14 | — | 0110-giac-2.js |
| formInsert | 6800 | 17 | — | 0110-giac-2.js |
| formCalculate | 6817 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6850 | 8 | — | 0110-giac-2.js |
| formRestore | 6858 | 8 | — | 0110-giac-2.js |
| formRemember | 6867 | 19 | — | 0110-giac-2.js |
| keepDraft | 6889 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6894 | 5 | — | 0110-giac-2.js |
| formStep | 6900 | 14 | — | 0110-giac-2.js |
| formClear | 6914 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6925 | 23 | — | 0110-giac-2.js |
| matrixCells | 6949 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6959 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6972 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6989 | 11 | — | 0110-giac-2.js |
| pasteValue | 7002 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7010 | 10 | — | 0110-giac-2.js |
| pastedValues | 7021 | 12 | — | 0110-giac-2.js |
| pasteText | 7035 | 6 | — | 0110-giac-2.js |
| clipApi | 7044 | 1 | — | 0110-giac-2.js |
| clipShow | 7047 | 4 | — | 0110-giac-2.js |
| clipLook | 7051 | 8 | — | 0110-giac-2.js |
| clipPaste | 7059 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7072 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7139 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7148 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7177 | 27 | — | 0110-giac-2.js |
| parseBlock | 7204 | 17 | — | 0110-giac-2.js |
| formPaste | 7221 | 42 | — | 0110-giac-2.js |
| splitTop | 7265 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7276 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7319 | 9 | — | 0110-giac-2.js |
| hasX | 7334 | 1 | — | 0110-giac-2.js |
| r6 | 7335 | 1 | — | 0110-giac-2.js |
| eqVars | 7336 | 4 | — | 0110-giac-2.js |
| formGraphable | 7340 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7360 | 12 | — | 0110-giac-2.js |
| around | 7372 | 1 | — | 0110-giac-2.js |
| pairText | 7373 | 1 | — | 0110-giac-2.js |
| formGraph | 7374 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7458 | 11 | — | 0120-giac-3.js |
| plotSystem | 7470 | 15 | — | 0120-giac-3.js |
| matrixRows | 7496 | 15 | — | 0120-giac-3.js |
| graphRoute | 7511 | 39 | — | 0120-giac-3.js |
| graphOf | 7550 | 23 | — | 0120-giac-3.js |
| graphLabel | 7574 | 2 | — | 0120-giac-3.js |
| plottable | 7581 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7590 | 1 | — | 0120-giac-3.js |
| beforeClose | 7592 | 4 | — | 0120-giac-3.js |
| selectBox | 7598 | 17 | — | 0120-giac-3.js |
| firstPart | 7617 | 1 | — | 0120-giac-3.js |
| referenceParts | 7631 | 1 | — | 0120-giac-3.js |
| referenceText | 7632 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7633 | 1 | — | 0120-giac-3.js |
| lineRefs | 7635 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7636 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7663 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7684 | 22 | — | 0120-giac-3.js |
| putAns | 7710 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7721 | 1 | — | 0120-giac-3.js |
| isOwnName | 7732 | 1 | — | 0120-giac-3.js |
| ansApart | 7733 | 1 | — | 0120-giac-3.js |
| ansFixed | 7734 | 12 | — | 0120-giac-3.js |
| ansNot | 7746 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7760 | 1 | — | 0120-giac-3.js |
| hasConstant | 7791 | 4 | — | 0120-giac-3.js |
| rowValue | 7796 | 9 | — | 0120-giac-3.js |
| insertText | 7808 | 1 | — | 0120-giac-3.js |
| wrapValue | 7809 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7812 | 7 | — | 0120-giac-3.js |
| roundHowText | 7820 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7826 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7832 | 1 | — | 0120-giac-3.js |
| sureZeros | 7837 | 5 | — | 0120-giac-3.js |
| farFrom | 7843 | 8 | — | 0120-giac-3.js |
| halfUlp | 7852 | 1 | — | 0120-giac-3.js |
| keptValue | 7860 | 8 | — | 0120-giac-3.js |
| applyUnc | 7870 | 1 | — | 0120-giac-3.js |
| settlePM | 7875 | 1 | — | 0120-giac-3.js |
| settleUnc | 7880 | 23 | — | 0120-giac-3.js |
| pmRight | 7920 | 1 | — | 0120-giac-3.js |
| lossKind | 7921 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7936 | 1 | — | 0120-giac-3.js |
| lossFound | 7940 | 18 | — | 0120-giac-3.js |
| settleLoss | 7960 | 35 | — | 0120-giac-3.js |
| lossPreview | 7997 | 6 | — | 0120-giac-3.js |
| decParts | 8005 | 1 | — | 0120-giac-3.js |
| sigDigits | 8007 | 1 | — | 0120-giac-3.js |
| roundSig | 8009 | 1 | — | 0120-giac-3.js |
| decAgree | 8011 | 1 | — | 0120-giac-3.js |
| curPrecision | 8013 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8017 | 1 | — | 0120-giac-3.js |
| ansBack | 8033 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8051 | 1 | — | 0120-giac-3.js |
| bigGet | 8057 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8060 | 1 | — | 0120-giac-3.js |
| bigTried | 8061 | 1 | — | 0120-giac-3.js |
| hpGet | 8062 | 1 | — | 0120-giac-3.js |
| selUnc | 8066 | 5 | — | 0120-giac-3.js |
| lineUsable | 8072 | 1 | — | 0120-giac-3.js |
| refApprox | 8074 | 7 | — | 0120-giac-3.js |
| refineRefs | 8085 | 36 | — | 0120-giac-3.js |
| askExact | 8127 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8135 | 10 | — | 0120-giac-3.js |
| knowSure | 8147 | 26 | — | 0120-giac-3.js |
| sureRefs | 8174 | 6 | — | 0120-giac-3.js |
| lineAgain | 8185 | 1 | — | 0120-giac-3.js |
| ungrouped | 8186 | 1 | — | 0120-giac-3.js |
| bigExact | 8187 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8228 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8240 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8246 | 4 | — | 0120-giac-3.js |
| insertResult | 8251 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8289 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8298 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8300 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8306 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8307 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8315 | 1 | — | 0120-giac-3.js |
| renderHistory | 8323 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8362 | 4 | — | 0120-giac-3.js |
| drawOlder | 8366 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8381 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8385 | 12 | — | 0120-giac-3.js |
| historyItem | 8398 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8461 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8487 | 16 | — | 0120-giac-3.js |
| oneItems | 8510 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8511 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8512 | 11 | — | 0120-giac-3.js |
| oneLines | 8523 | 14 | — | 0120-giac-3.js |
| edgeFade | 8539 | 6 | — | 0120-giac-3.js |
| fadeSel | 8549 | 1 | — | 0120-giac-3.js |
| fadesIn | 8550 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8563 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8575 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8606 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8658 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8659 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8667 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8702 | 1 | — | 0120-giac-3.js |
| historyMenu | 8703 | 93 | — | 0120-giac-3.js |
| functionOfX | 8799 | 8 | — | 0120-giac-3.js |
| outerParens | 8808 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8827 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8886 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8896 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8906 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8919 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8923 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8935 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8937 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8950 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8953 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8973 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8979 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8980 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8987 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9017 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9018 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9022 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9040 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9158 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9205 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9396 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9458 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9493 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9514 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10628 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10642 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10645 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10651 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10652 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10669 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10673 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10674 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10686 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10696 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10758 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10798 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10928 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10970 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10977 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10978 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10990 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10991 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10992 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10993 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10999 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11025 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11036 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11050 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11116 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11158 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11167 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11176 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11185 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11195 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11209 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11225 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11230 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11242 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11243 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11245 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11248 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11254 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11267 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11268 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11270 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11277 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11295 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11306 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11311 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11325 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11341 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11348 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11356 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11357 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11406 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11408 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11452 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11470 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11478 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11499 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11500 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11513 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11529 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11563 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11577 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11584 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11585 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11597 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11602 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11762 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11772 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11790 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11799 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11820 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11826 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11847 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11853 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11863 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11878 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11910 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11915 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11954 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11984 | 4 | — | 0150-a-line-of-the.js |
| layers | 11988 | 17 | — | 0150-a-line-of-the.js |
| panel | 12007 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12052 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12127 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12135 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12156 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12161 | 14 | — | 0160-examples.js |
| runStarter | 12175 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12185 | 1 | — | 0160-examples.js |
| useExample | 12327 | 5 | — | 0160-examples.js |
| openExamples | 12332 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12366 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12406 | 7 | — | 0170-catalogs.js |
| catName | 12450 | 1 | — | 0170-catalogs.js |
| openCatalog | 12569 | 73 | — | 0170-catalogs.js |
| localName | 12647 | 6 | — | 0170-catalogs.js |
| catalogRow | 12653 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12694 | 11 | — | 0170-catalogs.js |
| useItem | 12705 | 5 | — | 0170-catalogs.js |
| unitText | 12747 | 5 | — | 0170-catalogs.js |
| loadSugData | 12752 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12759 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12787 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12803 | 15 | — | 0170-catalogs.js |
| unitsIn | 12820 | 14 | — | 0170-catalogs.js |
| unitNote | 12834 | 1 | — | 0170-catalogs.js |
| conversionChips | 12873 | 13 | — | 0170-catalogs.js |
| nameChips | 12888 | 40 | — | 0170-catalogs.js |
| unitCategory | 12929 | 4 | — | 0170-catalogs.js |
| showSuggest | 12933 | 11 | — | 0170-catalogs.js |
| applySuggest | 12945 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12966 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13008 | 62 | — | 0170-catalogs.js |
| argContext | 13076 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13094 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13131 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13159 | 1 | — | 0180-plot.js |
| topParts | 13161 | 12 | — | 0180-plot.js |
| topEquals | 13174 | 9 | — | 0180-plot.js |
| polarText | 13184 | 1 | — | 0180-plot.js |
| lineItems | 13186 | 28 | — | 0180-plot.js |
| equal2dKey | 13218 | 1 | — | 0180-plot.js |
| equal2dFor | 13219 | 9 | — | 0180-plot.js |
| plotItems | 13228 | 7 | — | 0180-plot.js |
| itemDefines | 13238 | 1 | — | 0180-plot.js |
| boxKind | 13253 | 1 | — | 0180-plot.js |
| tRange | 13255 | 1 | — | 0180-plot.js |
| sampleCurve | 13257 | 27 | — | 0180-plot.js |
| marchCells | 13286 | 48 | — | 0180-plot.js |
| gridAxis | 13334 | 1 | — | 0180-plot.js |
| computeImplicit | 13336 | 50 | — | 0180-plot.js |
| implicitWindow | 13387 | 8 | — | 0180-plot.js |
| shownExpr | 13398 | 1 | — | 0180-plot.js |
| setItems | 13399 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13439 | 1 | — | 0190-sliders.js |
| sliderLetters | 13441 | 10 | — | 0190-sliders.js |
| withSliders | 13452 | 4 | — | 0190-sliders.js |
| sliderOf | 13459 | 9 | — | 0190-sliders.js |
| sliderSet | 13468 | 5 | — | 0190-sliders.js |
| sliderValues | 13473 | 5 | — | 0190-sliders.js |
| sliderShown | 13478 | 1 | — | 0190-sliders.js |
| sliderBox | 13481 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13609 | 22 | — | 0190-sliders.js |
| sliderGif | 13633 | 39 | — | 0190-sliders.js |
| frameWithBand | 13673 | 12 | — | 0190-sliders.js |
| closedCurve | 13687 | 6 | — | 0190-sliders.js |
| selfCrossings | 13699 | 35 | — | 0190-sliders.js |
| crossesItself | 13734 | 38 | — | 0190-sliders.js |
| overlapShare | 13775 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13811 | 1 | — | 0190-sliders.js |
| curveValue | 13812 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13828 | 23 | — | 0190-sliders.js |
| computeCurves | 13851 | 12 | — | 0190-sliders.js |
| curvesBox | 13864 | 8 | — | 0190-sliders.js |
| drawCurves | 13872 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13892 | 10 | — | 0190-sliders.js |
| openPlot | 13902 | 211 | — | 0190-sliders.js |
| openPlotWith | 14121 | 30 | — | 0190-sliders.js |
| askEngine | 14156 | 4 | — | 0190-sliders.js |
| askNumber | 14165 | 4 | — | 0190-sliders.js |
| askText | 14171 | 1 | — | 0190-sliders.js |
| withoutC | 14175 | 8 | — | 0190-sliders.js |
| applyPending | 14184 | 45 | — | 0190-sliders.js |
| compute | 14229 | 98 | — | 0190-sliders.js |
| autoView | 14327 | 50 | — | 0190-sliders.js |
| ctlRoom | 14378 | 4 | — | 0190-sliders.js |
| withoutRoom | 14383 | 5 | — | 0190-sliders.js |
| gifRoom | 14389 | 5 | — | 0190-sliders.js |
| niceStep | 14394 | 6 | — | 0190-sliders.js |
| fmt | 14401 | 7 | — | 0190-sliders.js |
| gridValues | 14410 | 8 | — | 0190-sliders.js |
| viewOk | 14419 | 4 | — | 0190-sliders.js |
| draw | 14423 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14534 | 27 | — | 0190-sliders.js |
| shortValue | 14563 | 10 | — | 0190-sliders.js |
| zoom | 14573 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14604 | 134 | — | 0190-sliders.js |
| showPoint | 14738 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14764 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14812 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14813 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14818 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14834 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14838 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14839 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14854 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14883 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14893 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14914 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14966 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14970 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14973 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14977 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14988 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14999 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15009 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15035 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15051 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15072 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15079 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15086 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15105 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15123 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15125 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15138 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15167 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15172 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15195 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15215 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15238 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15244 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15251 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15270 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15301 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15313 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15326 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15328 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15333 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15339 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15340 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15342 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15343 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15350 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15361 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15389 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15457 | 62 | — | 0230-area.js |
| syncAreaBox | 15520 | 8 | — | 0230-area.js |
| setAreaOpen | 15530 | 11 | — | 0230-area.js |
| revToggled | 15543 | 11 | — | 0230-area.js |
| revFailed | 15562 | 6 | — | 0230-area.js |
| revLit | 15568 | 1 | — | 0230-area.js |
| revTo3d | 15569 | 25 | — | 0230-area.js |
| revHint | 15596 | 13 | — | 0230-area.js |
| revReady | 15611 | 7 | — | 0230-area.js |
| buildShapes | 15622 | 27 | — | 0230-area.js |
| buildShapes2d | 15649 | 1 | — | 0230-area.js |
| drawShape2d | 15652 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15664 | 23 | — | 0230-area.js |
| areaG | 15687 | 1 | — | 0230-area.js |
| areaTyped | 15691 | 1 | — | 0230-area.js |
| areaPairChanged | 15692 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15764 | 16 | — | 0230-area.js |
| findCrossings | 15784 | 35 | — | 0230-area.js |
| crossingsOver | 15822 | 12 | — | 0230-area.js |
| niceNumber | 15836 | 14 | — | 0230-area.js |
| short | 15850 | 1 | — | 0230-area.js |
| splitRoots | 15852 | 8 | — | 0230-area.js |
| computeArea | 15863 | 11 | — | 0230-area.js |
| areaNotDrawn | 15875 | 10 | — | 0230-area.js |
| areaKey | 15886 | 4 | — | 0230-area.js |
| showAreaMode | 15890 | 7 | — | 0230-area.js |
| setAreaMode | 15897 | 11 | — | 0230-area.js |
| revealArea | 15909 | 9 | — | 0230-area.js |
| computeAreaOnly | 15919 | 75 | — | 0230-area.js |
| seriesY | 15996 | 11 | — | 0230-area.js |
| drawArea | 16007 | 88 | — | 0230-area.js |
| fmtK | 16096 | 5 | — | 0230-area.js |
| revState | 16102 | 4 | — | 0230-area.js |
| revUndoable | 16106 | 12 | — | 0230-area.js |
| revRestore | 16118 | 7 | — | 0230-area.js |
| revOpen | 16126 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16145 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16146 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16148 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16153 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16165 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16168 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16183 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16217 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16224 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16232 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16253 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16263 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16267 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16322 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16324 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16462 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16489 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16572 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16718 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16750 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16763 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16779 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16780 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16782 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16794 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16807 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16814 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16818 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16829 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17035 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17052 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17217 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17235 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17238 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17262 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17282 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17289 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17314 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17327 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17393 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17506 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17541 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17554 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17584 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17606 | 1 | — | 0260-volume.js |
| shapeTo3d | 17608 | 7 | — | 0260-volume.js |
| buildVolume3d | 17615 | 143 | — | 0260-volume.js |
| volumeAuto | 17760 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17772 | 6 | — | 0260-volume.js |
| drawSphere | 17780 | 26 | — | 0260-volume.js |
| clearVolume | 17807 | 8 | — | 0260-volume.js |
| setVolumeShade | 17817 | 15 | — | 0260-volume.js |
| solidNow | 17840 | 7 | — | 0260-volume.js |
| showSolidValues | 17847 | 17 | — | 0260-volume.js |
| solidRefresh | 17865 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17870 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17877 | 30 | — | 0260-volume.js |
| volumeSetup | 17908 | 10 | — | 0260-volume.js |
| realRegion | 17928 | 10 | — | 0260-volume.js |
| findRealRegion | 17938 | 58 | — | 0260-volume.js |
| signChanges | 17997 | 9 | — | 0260-volume.js |
| polar | 18006 | 1 | — | 0260-volume.js |
| regionExpr | 18009 | 6 | — | 0260-volume.js |
| regionNumeric | 18017 | 10 | — | 0260-volume.js |
| regionDigits | 18028 | 1 | — | 0260-volume.js |
| regionExact | 18034 | 1 | — | 0260-volume.js |
| regionIntegral | 18037 | 9 | — | 0260-volume.js |
| aboutValue | 18047 | 1 | — | 0260-volume.js |
| computeVolume | 18050 | 32 | — | 0260-volume.js |
| encOffer | 18085 | 9 | — | 0260-volume.js |
| computeSurface | 18096 | 64 | — | 0260-volume.js |
| encD | 18183 | 1 | — | 0260-volume.js |
| encGrid | 18185 | 5 | — | 0260-volume.js |
| encParts | 18191 | 22 | — | 0260-volume.js |
| encEdge | 18215 | 14 | — | 0260-volume.js |
| nearSimples | 18230 | 12 | — | 0260-volume.js |
| nearSimple | 18242 | 1 | — | 0260-volume.js |
| shiftSq | 18244 | 1 | — | 0260-volume.js |
| encValues | 18246 | 1 | — | 0260-volume.js |
| encRound | 18248 | 39 | — | 0260-volume.js |
| encRect | 18289 | 33 | — | 0260-volume.js |
| encSum | 18324 | 28 | — | 0260-volume.js |
| encNumeric | 18354 | 6 | — | 0260-volume.js |
| encText | 18361 | 12 | — | 0260-volume.js |
| encExpr | 18375 | 13 | — | 0260-volume.js |
| encIntegral | 18390 | 20 | — | 0260-volume.js |
| encRegion | 18413 | 34 | — | 0260-volume.js |
| computeEnclosed | 18448 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18538 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18539 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18552 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18564 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18585 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18587 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18687 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18760 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18777 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18777 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18779 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18786 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18801 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18809 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18815 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18849 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18859 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18871 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18955 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18961 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18970 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19049 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19051 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19060 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19085 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19116 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19182 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19202 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19215 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19226 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19227 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19233 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19291 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19292 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19292 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19293 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19294 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19295 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19296 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19333 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19347 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19348 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19354 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19378 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19387 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19422 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19429 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19432 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19439 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19457 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19461 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19487 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19494 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19499 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19500 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19687 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19700 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19750 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19758 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19774 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19808 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19826 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19827 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19834 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19840 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19852 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19857 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19872 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19891 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19912 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19962 | 10 | — | 0290-3d-plot-1.js |
| labText | 19973 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19976 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19977 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19988 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20003 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20008 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20027 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20042 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20071 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20073 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20075 | 1 | — | 0290-3d-plot-1.js |
| digits | 20077 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20087 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20091 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20098 | 29 | — | 0290-3d-plot-1.js |
| digText | 20128 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20137 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20139 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20141 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20145 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20157 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20237 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20246 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20262 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20269 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20442 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20469 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20498 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20519 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20531 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20544 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20557 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20615 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20618 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20647 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20725 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20756 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20797 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20842 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20849 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20855 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20864 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20869 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20875 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20876 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20877 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20881 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20882 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20883 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20891 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20943 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20967 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21024 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21054 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21087 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21111 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21118 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21177 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21184 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21395 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21414 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21457 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21460 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21461 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21463 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21467 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21473 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21588 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21637 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21657 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21792 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21805 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21862 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21983 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22148 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22191 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22392 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22413 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22415 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22426 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22445 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22476 | 1 | — | 0310-3d-plot-3.js |
| pp | 22478 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22481 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22488 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22498 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22505 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22543 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22583 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22591 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22598 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22628 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22630 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22637 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22654 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22668 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22743 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22858 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22928 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22957 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23010 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23035 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23094 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23106 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23358 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23362 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24149 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24162 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24183 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24214 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24434 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24435 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24437 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24446 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24447 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24449 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24452 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24453 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24459 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24470 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24471 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24484 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24517 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24531 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24551 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24574 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24598 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24619 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24634 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24654 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24680 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24691 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24715 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24728 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24754 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25291 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25297 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25299 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25318 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25376 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25380 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25386 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25394 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25406 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25612 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25615 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25618 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25619 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25620 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25646 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25653 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25665 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25674 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25694 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25717 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25723 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25727 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25746 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25784 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25828 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25862 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25864 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25865 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25871 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25873 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25885 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25898 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25910 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25921 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25940 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25953 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25975 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25982 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25994 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25999 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26044 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26072 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26087 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26124 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26192 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26412 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26437 | 14 | — | 0380-user-definitions.js |
| noteNames | 26452 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26471 | 8 | — | 0380-user-definitions.js |
| noArgument | 26480 | 1 | — | 0380-user-definitions.js |
| savedForm | 26482 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26487 | 30 | — | 0380-user-definitions.js |
| renameDef | 26521 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26532 | 5 | — | 0380-user-definitions.js |
| defsNow | 26538 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26544 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26560 | 1 | — | 0380-user-definitions.js |
| openDefs | 26561 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 26716 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26724 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26743 | 9 | — | 0390-exchange-rates.js |
| openRates | 26752 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26786 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26796 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26797 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26806 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26817 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26827 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26871 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26892 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26904 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26917 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26930 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26931 | 28 | — | 0400-history-search-selection.js |
| selKey | 26964 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26965 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26989 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27014 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27022 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27051 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27059 | 12 | — | 0400-history-search-selection.js |
| selMore | 27071 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27144 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27149 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27161 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27162 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27178 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27187 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27213 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27239 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27253 | 7 | — | 0410-memory-keys.js |
| showMemory | 27260 | 10 | — | 0410-memory-keys.js |
| memOp | 27276 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27294 | 3 | — | 0410-memory-keys.js |
| memAdd | 27299 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27367 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27381 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27386 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27403 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27413 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27419 | 5 | — | 0420-what-is-new.js |
| closeNews | 27426 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27427 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27483 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27506 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27507 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27510 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27521 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27523 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27552 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27562 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27567 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27576 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27626 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27628 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27644 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27653 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27662 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27680 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27702 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27720 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27729 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27746 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27749 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27755 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27764 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27774 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27785 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27809 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27830 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27831 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27845 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27851 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27857 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27872 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27976 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27983 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28011 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28017 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28026 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28033 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28040 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28042 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28048 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28053 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28058 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28059 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28060 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28069 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28074 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28085 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28092 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28116 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28119 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28136 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28167 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28174 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28177 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28180 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28184 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28195 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28214 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28433 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28451 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28453 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28461 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28464 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28473 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28480 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28487 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28515 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28516 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28520 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28532 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28546 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28608 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28641 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28729 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28742 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28775 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28839 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28841 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28879 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28886 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28888 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28889 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28893 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28895 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28898 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28902 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28902 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28904 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28905 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28906 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28908 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28910 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28923 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28927 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28928 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28932 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28991 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29001 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29011 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29109 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29183 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29232 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29306 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29346 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29352 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29410 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29417 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29419 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29439 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29440 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29441 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29443 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29446 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29447 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29493 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29508 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29512 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29518 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29524 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29570 | 1 | — | 0450-conversion.js |
| fuelFrom | 29571 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29574 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29593 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29595 | 5 | — | 0460-statistics-1.js |
| statNum | 29601 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29616 | 5 | — | 0460-statistics-1.js |
| statVal | 29625 | 4 | — | 0460-statistics-1.js |
| statPlain | 29637 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29648 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29660 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29672 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29685 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29692 | 4 | — | 0460-statistics-1.js |
| statMedian | 29702 | 1 | — | 0460-statistics-1.js |
| statSum | 29706 | 5 | — | 0460-statistics-1.js |
| statOne | 29712 | 17 | — | 0460-statistics-1.js |
| allSame | 29732 | 1 | — | 0460-statistics-1.js |
| statLine | 29735 | 17 | — | 0460-statistics-1.js |
| statR2 | 29754 | 10 | — | 0460-statistics-1.js |
| statModels | 29765 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29882 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29895 | 21 | — | 0460-statistics-1.js |
| slipKey | 29944 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29946 | 155 | — | 0460-statistics-1.js |
| importDecode | 30116 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30133 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30154 | 7 | — | 0460-statistics-1.js |
| importParse | 30162 | 33 | — | 0460-statistics-1.js |
| importFailText | 30195 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30206 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30221 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30296 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30320 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30326 | 2 | — | 0460-statistics-1.js |
| noteWord | 30330 | 1 | — | 0460-statistics-1.js |
| noteUses | 30332 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30346 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31020 | 9 | — | 0460-statistics-1.js |
| DISTS | 31030 | 7 | — | 0460-statistics-1.js |
| distCheck | 31039 | 7 | — | 0460-statistics-1.js |
| distPdf | 31047 | 14 | — | 0460-statistics-1.js |
| distMoments | 31082 | 7 | — | 0470-statistics-2.js |
| distRange | 31089 | 8 | — | 0470-statistics-2.js |
| distExpr | 31103 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31120 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31163 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31191 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31207 | 8 | — | 0470-statistics-2.js |
| tickNum | 31215 | 1 | — | 0470-statistics-2.js |
| binStep | 31219 | 10 | — | 0470-statistics-2.js |
| statPoly | 31230 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31251 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31253 | 1 | — | 0470-statistics-2.js |
| statsNow | 31259 | 1 | — | 0470-statistics-2.js |
| statsWith | 31266 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31278 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31301 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31315 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32057 | 5 | — | 0470-statistics-2.js |
| convertPane | 32064 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32071 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32495 | 1 | — | 0480-tools-1.js |
| toolMatches | 32496 | 6 | — | 0480-tools-1.js |
| toolTexts | 32507 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32520 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32529 | 4 | — | 0480-tools-1.js |
| toolMoment | 32538 | 1 | — | 0480-tools-1.js |
| toolCopy | 32539 | 1 | — | 0480-tools-1.js |
| toolKeep | 32540 | 1 | — | 0480-tools-1.js |
| toolMemo | 32542 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32543 | 1 | — | 0480-tools-1.js |
| itApi | 32544 | 8 | — | 0480-tools-1.js |
| loadCAD | 32553 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32559 | 4 | — | 0480-tools-1.js |
| cadApi | 32563 | 12 | — | 0480-tools-1.js |
| openCAD | 32575 | 4 | — | 0480-tools-1.js |
| pickCad | 32581 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32606 | 8 | — | 0480-tools-1.js |
| cadArrived | 32614 | 26 | — | 0480-tools-1.js |
| loadAR | 32641 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32644 | 4 | — | 0480-tools-1.js |
| arApi | 32650 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32657 | 3 | — | 0480-tools-1.js |
| loadTech | 32663 | 4 | — | 0480-tools-1.js |
| jsonOf | 32667 | 1 | — | 0480-tools-1.js |
| techApi | 32668 | 23 | — | 0480-tools-1.js |
| openTech | 32691 | 3 | — | 0480-tools-1.js |
| openToolLine | 32695 | 1 | — | 0480-tools-1.js |
| itKindOf | 32700 | 15 | — | 0480-tools-1.js |
| itWork | 32715 | 4 | — | 0480-tools-1.js |
| itPreview | 32720 | 8 | — | 0480-tools-1.js |
| itCommit | 32729 | 11 | — | 0480-tools-1.js |
| updateItBand | 32743 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32759 | 3 | — | 0480-tools-1.js |
| useTool | 32762 | 11 | — | 0480-tools-1.js |
| toolRow | 32773 | 5 | — | 0480-tools-1.js |
| openTools | 32778 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32844 | 2 | — | 0480-tools-1.js |
| PV | 32847 | 23 | — | 0480-tools-1.js |
| PHYS | 32872 | 144 | — | 0480-tools-1.js |
| sigDigits | 33017 | 8 | — | 0480-tools-1.js |
| sigRound | 33027 | 13 | — | 0480-tools-1.js |
| unitShow | 33041 | 1 | — | 0480-tools-1.js |
| supNum | 33042 | 1 | — | 0480-tools-1.js |
| unitDim | 33045 | 8 | — | 0480-tools-1.js |
| closedExpr | 33056 | 1 | — | 0480-tools-1.js |
| physValue | 33057 | 16 | — | 0480-tools-1.js |
| physParse | 33074 | 6 | — | 0480-tools-1.js |
| physSolve | 33081 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33123 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33318 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33319 | 1 | — | 0480-tools-1.js |
| prRng | 33322 | 5 | — | 0480-tools-1.js |
| prGcd | 33327 | 1 | — | 0480-tools-1.js |
| prQ | 33328 | 1 | — | 0480-tools-1.js |
| prQtext | 33329 | 1 | — | 0480-tools-1.js |
| prPoly | 33332 | 9 | — | 0480-tools-1.js |
| prMake | 33342 | 75 | — | 0480-tools-1.js |
| prSteps | 33418 | 1 | — | 0480-tools-1.js |
| prAsk | 33419 | 6 | — | 0480-tools-1.js |
| prAnswer | 33426 | 8 | — | 0480-tools-1.js |
| prParts | 33435 | 7 | — | 0480-tools-1.js |
| prJudge | 33443 | 23 | — | 0480-tools-1.js |
| prHint | 33467 | 11 | — | 0480-tools-1.js |
| prRedo | 33478 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33479 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33480 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33484 | 2 | — | 0480-tools-1.js |
| prIsIT | 33486 | 1 | — | 0480-tools-1.js |
| prSub | 33487 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33488 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33489 | 76 | — | 0480-tools-1.js |
| prAskIT | 33565 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33591 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33603 | 18 | — | 0480-tools-1.js |
| prHintIT | 33622 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33650 | 32 | — | 0480-tools-1.js |
| itGoName | 33798 | 6 | — | 0490-tools-2.js |
| itGo | 33804 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33809 | 23 | — | 0490-tools-2.js |
| openITIndex | 33832 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33846 | 13 | — | 0490-tools-2.js |
| prPrint | 33859 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33869 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33979 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34063 | 1 | — | 0490-tools-2.js |
| cardOf | 34072 | 1 | — | 0490-tools-2.js |
| levelName | 34073 | 1 | — | 0490-tools-2.js |
| openLearn | 34074 | 30 | — | 0490-tools-2.js |
| cardGraph | 34105 | 37 | — | 0490-tools-2.js |
| cardExample | 34146 | 18 | — | 0490-tools-2.js |
| cardSection | 34164 | 1 | — | 0490-tools-2.js |
| symLearned | 34181 | 1 | — | 0490-tools-2.js |
| symDictInto | 34182 | 26 | — | 0490-tools-2.js |
| symExample | 34212 | 7 | — | 0490-tools-2.js |
| symSlider | 34220 | 28 | — | 0490-tools-2.js |
| openSymCard | 34249 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34276 | 33 | — | 0490-tools-2.js |
| openCard | 34310 | 34 | — | 0490-tools-2.js |
| autoArgs | 34345 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34355 | 27 | — | 0490-tools-2.js |
| keyWhere | 34386 | 8 | — | 0490-tools-2.js |
| howShown | 34394 | 1 | — | 0490-tools-2.js |
| howGo | 34395 | 1 | — | 0490-tools-2.js |
| howRow | 34396 | 9 | — | 0490-tools-2.js |
| cardForLine | 34406 | 24 | — | 0490-tools-2.js |
| cardKeys | 34431 | 1 | — | 0490-tools-2.js |
| cardHow | 34436 | 7 | — | 0490-tools-2.js |
| lsE | 34444 | 1 | — | 0490-tools-2.js |
| lsS | 34445 | 1 | — | 0490-tools-2.js |
| ownText | 34447 | 1 | — | 0490-tools-2.js |
| lessonFill | 34458 | 10 | — | 0490-tools-2.js |
| prHow | 34470 | 1 | — | 0490-tools-2.js |
| unitSheet | 34473 | 10 | — | 0490-tools-2.js |
| newestLine | 34486 | 1 | — | 0490-tools-2.js |
| openToolId | 34487 | 1 | — | 0490-tools-2.js |
| open3dTry | 34488 | 7 | — | 0490-tools-2.js |
| needLine | 34495 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34496 | 36 | — | 0490-tools-2.js |
| openAppCard | 34532 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34551 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34556 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34564 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34576 | 8 | — | 0500-lists.js |
| openLists | 34584 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34594 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34661 | 2 | — | 0510-result-actions.js |
| copyActs | 34663 | 1 | — | 0510-result-actions.js |
| valueSheet | 34664 | 6 | — | 0510-result-actions.js |
| resultSheet | 34678 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34691 | 7 | — | 0510-result-actions.js |
| keepResult | 34705 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34879 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35087 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35129 | 1 | — | 0520-settings.js |
| updateChips | 35130 | 12 | — | 0520-settings.js |
| fitBar | 35150 | 6 | — | 0520-settings.js |
| fitEntry | 35170 | 15 | — | 0520-settings.js |
| fieldInSight | 35186 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35196 | 10 | — | 0520-settings.js |
| precisionOther | 35207 | 6 | — | 0520-settings.js |
| cycle | 35213 | 7 | — | 0520-settings.js |
| quickNow | 35224 | 1 | — | 0520-settings.js |
| quickSheet | 35225 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35247 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35269 | 5 | — | 0530-about.js |
| shareApp | 35275 | 6 | — | 0530-about.js |
| sendFeedback | 35283 | 9 | — | 0530-about.js |
| openAbout | 35292 | 51 | — | 0530-about.js |
| loadLicenses | 35344 | 10 | — | 0530-about.js |
| openLicenses | 35354 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35384 | 1 | — | 0540-pro.js |
| proPrompt | 35390 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35427 | 5 | — | 0540-pro.js |
| openTerms | 35435 | 1 | — | 0540-pro.js |
| cautionLine | 35441 | 4 | — | 0540-pro.js |
| joinSentences | 35446 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35451 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35463 | 1 | — | 0540-pro.js |
| PRO_LINE | 35465 | 24 | — | 0540-pro.js |
| PRO_INFO | 35490 | 32 | — | 0540-pro.js |
| proFeatures | 35526 | 7 | — | 0540-pro.js |
| proIco | 35556 | 6 | — | 0540-pro.js |
| freeFeatures | 35563 | 6 | — | 0540-pro.js |
| openPro | 35569 | 7 | — | 0540-pro.js |
| proStrip | 35580 | 18 | — | 0540-pro.js |
| fillPro | 35598 | 78 | — | 0540-pro.js |
| buyPro | 35676 | 4 | — | 0540-pro.js |
| restorePro | 35680 | 5 | — | 0540-pro.js |
| proChanged | 35686 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35702 | 30 | — | 0550-export.js |
| plainNumber | 35737 | 4 | — | 0550-export.js |
| clearHistImport | 35749 | 4 | histImport | 0550-export.js |
| importHistory | 35753 | 6 | histImport | 0550-export.js |
| csvContext | 35774 | 6 | — | 0550-export.js |
| readContext | 35780 | 13 | — | 0550-export.js |
| mapSnapshot | 35793 | 1 | — | 0550-export.js |
| fitFormOk | 35798 | 1 | — | 0550-export.js |
| histArith | 35799 | 1 | — | 0550-export.js |
| histValueOk | 35800 | 1 | — | 0550-export.js |
| saysExact | 35803 | 1 | — | 0550-export.js |
| keptValueOk | 35804 | 1 | — | 0550-export.js |
| histDec | 35812 | 1 | — | 0550-export.js |
| histKindCell | 35820 | 1 | — | 0550-export.js |
| histValueCell | 35828 | 1 | — | 0550-export.js |
| histSolFits | 35831 | 9 | — | 0550-export.js |
| histValueFits | 35843 | 21 | — | 0550-export.js |
| histToolFromFile | 35868 | 15 | — | 0550-export.js |
| exprForm | 35887 | 1 | — | 0550-export.js |
| histKeyExpr | 35888 | 1 | — | 0550-export.js |
| histFromComma | 35890 | 7 | — | 0550-export.js |
| histFromFile | 35901 | 6 | — | 0550-export.js |
| histExprFromFile | 35910 | 4 | — | 0550-export.js |
| histMinute | 35916 | 1 | — | 0550-export.js |
| histFileSame | 35929 | 23 | — | 0550-export.js |
| histAnswerKey | 35955 | 6 | — | 0550-export.js |
| histSameLine | 35964 | 2 | — | 0550-export.js |
| renumberRead | 35970 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35985 | 6 | — | 0550-export.js |
| parseHistoryFile | 35992 | 94 | — | 0550-export.js |
| histCsvKey | 36111 | 1 | — | 0550-export.js |
| readHistoryFile | 36120 | 85 | histPinned | 0550-export.js |
| historyFileText | 36209 | 1 | — | 0550-export.js |
| exportHistory | 36212 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36243 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36248 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36256 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36266 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36272 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36281 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36299 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36329 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36352 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36359 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36395 | 7 | — | 0570-back-pause.js |
| resetKeys | 36406 | 5 | — | 0570-back-pause.js |
| resetSheet | 36411 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36436 | 12 | — | 0570-back-pause.js |
| undoReady | 36450 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36454 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36456 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36459 | 7 | — | 0570-back-pause.js |
| resetAll | 36466 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36496 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36505 | 23 | — | 0570-back-pause.js |
| defsOf | 36528 | 1 | — | 0570-back-pause.js |
| namesGone | 36530 | 10 | — | 0570-back-pause.js |
| putBackLater | 36543 | 7 | — | 0570-back-pause.js |
| lostSheet | 36552 | 10 | — | 0570-back-pause.js |
| resetUndo | 36562 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36623 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36632 | 4 | — | 0570-back-pause.js |
| plainObj | 36636 | 1 | — | 0570-back-pause.js |
| keptInner | 36638 | 1 | — | 0570-back-pause.js |
| nameOk | 36640 | 1 | — | 0570-back-pause.js |
| textOk | 36641 | 1 | — | 0570-back-pause.js |
| defVarOk | 36642 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36643 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36646 | 2 | — | 0570-back-pause.js |
| backupValue | 36649 | 57 | — | 0570-back-pause.js |
| backupCheck | 36709 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36758 | 4 | — | 0570-back-pause.js |
| utf8Size | 36783 | 10 | — | 0570-back-pause.js |
| megabytes | 36793 | 1 | — | 0570-back-pause.js |
| groupedInt | 36794 | 1 | — | 0570-back-pause.js |
| backupOver | 36796 | 35 | — | 0570-back-pause.js |
| backupData | 36832 | 24 | — | 0570-back-pause.js |
| backupExport | 36856 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36893 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36907 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36925 | 13 | — | 0570-back-pause.js |
| backupArrived | 36939 | 7 | — | 0570-back-pause.js |
| backupSheet | 36947 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36977 | 1 | — | 0570-back-pause.js |
| defineEach | 36979 | 13 | — | 0570-back-pause.js |
| backupApply | 36992 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37043 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37044 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37077 | 3 | — | 0580-boot.js |
| activeSkin | 37080 | 1 | — | 0580-boot.js |
| skinFace | 37082 | 6 | — | 0580-boot.js |
| openSettingAt | 37089 | 8 | — | 0580-boot.js |
| openThemes | 37098 | 5 | — | 0580-boot.js |
| closeSkinTip | 37108 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37109 | 21 | skinTip | 0580-boot.js |
| tellBars | 37133 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37143 | 7 | — | 0580-boot.js |
| addKeyHint | 37151 | 4 | — | 0580-boot.js |
| syncKeyHints | 37155 | 6 | — | 0580-boot.js |
| fitKeyHints | 37163 | 13 | — | 0580-boot.js |
| applyTheme | 37177 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37208 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37232 | 19 | — | 0580-boot.js |
| chooseLanguage | 37254 | 5 | — | 0580-boot.js |
| langAutoLabel | 37260 | 5 | — | 0580-boot.js |
| langAutoNote | 37265 | 1 | — | 0580-boot.js |
| setLanguage | 37266 | 25 | — | 0580-boot.js |
| boot | 37315 | 29 | — | 0580-boot.js |
| startupMark | 37349 | 8 | — | 0580-boot.js |
| startEngine | 37357 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
