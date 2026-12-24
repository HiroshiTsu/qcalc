# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,618、ページの関数の一番上の関数 1,678、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23574 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31519 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30550 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24966 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5421 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23318 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26404 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32275 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28418 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14112 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35083 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17040 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25618 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22403 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9291 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19711 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33327 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21396 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20481 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17263 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22195 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11688 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30150 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26764 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33076 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16783 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17826 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4894 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16535 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14815 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11856 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28652 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11030 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2316 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2552 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26945 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8408 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27073 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30423 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 52 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 7 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12843 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37246 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5385 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5385 | 3 | 2 | commit, commitWork |
| skinTip | 37311 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5385 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12241 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12843 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35950 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27856 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35463 | 3 | 1 | startEngine |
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
| refreshDefined | 5909 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5937 | 16 | — | 0100-giac-1.js |
| definitionMade | 5953 | 26 | — | 0100-giac-1.js |
| setInput | 5979 | 12 | — | 0100-giac-1.js |
| hasAns | 5997 | 1 | — | 0110-giac-2.js |
| ansResolved | 5998 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6019 | 7 | — | 0110-giac-2.js |
| announce | 6051 | 7 | — | 0110-giac-2.js |
| formBoxes | 6084 | 1 | — | 0110-giac-2.js |
| cfRow | 6086 | 1 | — | 0110-giac-2.js |
| cfCol | 6087 | 1 | — | 0110-giac-2.js |
| cfOp | 6088 | 1 | — | 0110-giac-2.js |
| cfBig | 6089 | 1 | — | 0110-giac-2.js |
| cfT | 6090 | 1 | — | 0110-giac-2.js |
| cfLbl | 6091 | 1 | — | 0110-giac-2.js |
| textWidth | 6191 | 1 | — | 0110-giac-2.js |
| cfTeX | 6193 | 1 | — | 0110-giac-2.js |
| renderTeX | 6194 | 4 | — | 0110-giac-2.js |
| scanBox | 6202 | 11 | — | 0110-giac-2.js |
| boxText | 6214 | 5 | — | 0110-giac-2.js |
| asUnknown | 6222 | 5 | — | 0110-giac-2.js |
| formUnknown | 6230 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6232 | 9 | — | 0110-giac-2.js |
| formVar | 6242 | 5 | — | 0110-giac-2.js |
| formValue | 6247 | 10 | — | 0110-giac-2.js |
| eqNames | 6258 | 4 | — | 0110-giac-2.js |
| countEq | 6262 | 1 | — | 0110-giac-2.js |
| formProblems | 6264 | 36 | — | 0110-giac-2.js |
| formMissing | 6301 | 9 | — | 0110-giac-2.js |
| openForm | 6311 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6434 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6496 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6520 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6570 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6574 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6609 | 7 | — | 0110-giac-2.js |
| showCellPos | 6616 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6621 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6650 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6660 | 1 | — | 0110-giac-2.js |
| buildEquations | 6661 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6695 | 2 | — | 0110-giac-2.js |
| removeEquation | 6697 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6708 | 6 | — | 0110-giac-2.js |
| eqSide | 6715 | 5 | — | 0110-giac-2.js |
| solveExpr | 6720 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6734 | 4 | — | 0110-giac-2.js |
| closeForm | 6738 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6750 | 4 | — | 0110-giac-2.js |
| focusBox | 6757 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6766 | 11 | — | 0110-giac-2.js |
| formEnter | 6780 | 17 | — | 0110-giac-2.js |
| formChanged | 6797 | 68 | — | 0110-giac-2.js |
| revealResult | 6869 | 14 | — | 0110-giac-2.js |
| formInsert | 6884 | 17 | — | 0110-giac-2.js |
| formCalculate | 6901 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6934 | 8 | — | 0110-giac-2.js |
| formRestore | 6942 | 8 | — | 0110-giac-2.js |
| formRemember | 6951 | 19 | — | 0110-giac-2.js |
| keepDraft | 6973 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6978 | 5 | — | 0110-giac-2.js |
| formStep | 6984 | 14 | — | 0110-giac-2.js |
| formClear | 6998 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7009 | 23 | — | 0110-giac-2.js |
| matrixCells | 7033 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7043 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7056 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7073 | 11 | — | 0110-giac-2.js |
| pasteValue | 7086 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7094 | 10 | — | 0110-giac-2.js |
| pastedValues | 7105 | 12 | — | 0110-giac-2.js |
| pasteText | 7119 | 6 | — | 0110-giac-2.js |
| clipApi | 7128 | 1 | — | 0110-giac-2.js |
| clipShow | 7131 | 4 | — | 0110-giac-2.js |
| clipLook | 7135 | 8 | — | 0110-giac-2.js |
| clipPaste | 7143 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7156 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7223 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7232 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7261 | 27 | — | 0110-giac-2.js |
| parseBlock | 7288 | 17 | — | 0110-giac-2.js |
| formPaste | 7305 | 42 | — | 0110-giac-2.js |
| splitTop | 7349 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7360 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7403 | 9 | — | 0110-giac-2.js |
| hasX | 7418 | 1 | — | 0110-giac-2.js |
| r6 | 7419 | 1 | — | 0110-giac-2.js |
| eqVars | 7420 | 4 | — | 0110-giac-2.js |
| formGraphable | 7424 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7444 | 12 | — | 0110-giac-2.js |
| around | 7456 | 1 | — | 0110-giac-2.js |
| pairText | 7457 | 1 | — | 0110-giac-2.js |
| formGraph | 7458 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7542 | 11 | — | 0120-giac-3.js |
| plotSystem | 7554 | 15 | — | 0120-giac-3.js |
| matrixRows | 7580 | 15 | — | 0120-giac-3.js |
| graphRoute | 7595 | 39 | — | 0120-giac-3.js |
| graphOf | 7634 | 23 | — | 0120-giac-3.js |
| graphLabel | 7658 | 2 | — | 0120-giac-3.js |
| plottable | 7665 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7674 | 1 | — | 0120-giac-3.js |
| beforeClose | 7676 | 4 | — | 0120-giac-3.js |
| selectBox | 7682 | 17 | — | 0120-giac-3.js |
| firstPart | 7701 | 1 | — | 0120-giac-3.js |
| referenceParts | 7715 | 1 | — | 0120-giac-3.js |
| referenceText | 7716 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7717 | 1 | — | 0120-giac-3.js |
| lineRefs | 7719 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7720 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7747 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7768 | 22 | — | 0120-giac-3.js |
| putAns | 7794 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7805 | 1 | — | 0120-giac-3.js |
| isOwnName | 7816 | 1 | — | 0120-giac-3.js |
| ansApart | 7817 | 1 | — | 0120-giac-3.js |
| ansFixed | 7818 | 12 | — | 0120-giac-3.js |
| ansNot | 7830 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7844 | 1 | — | 0120-giac-3.js |
| hasConstant | 7877 | 4 | — | 0120-giac-3.js |
| rowValue | 7882 | 9 | — | 0120-giac-3.js |
| insertText | 7894 | 1 | — | 0120-giac-3.js |
| wrapValue | 7895 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7898 | 7 | — | 0120-giac-3.js |
| roundHowText | 7906 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7912 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7918 | 1 | — | 0120-giac-3.js |
| sureZeros | 7923 | 5 | — | 0120-giac-3.js |
| farFrom | 7929 | 8 | — | 0120-giac-3.js |
| halfUlp | 7938 | 1 | — | 0120-giac-3.js |
| keptValue | 7946 | 8 | — | 0120-giac-3.js |
| applyUnc | 7956 | 1 | — | 0120-giac-3.js |
| settlePM | 7961 | 1 | — | 0120-giac-3.js |
| settleUnc | 7966 | 23 | — | 0120-giac-3.js |
| pmRight | 8006 | 1 | — | 0120-giac-3.js |
| lossKind | 8007 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8022 | 1 | — | 0120-giac-3.js |
| lossFound | 8026 | 18 | — | 0120-giac-3.js |
| settleLoss | 8046 | 35 | — | 0120-giac-3.js |
| lossPreview | 8083 | 6 | — | 0120-giac-3.js |
| decParts | 8091 | 1 | — | 0120-giac-3.js |
| sigDigits | 8093 | 1 | — | 0120-giac-3.js |
| roundSig | 8095 | 1 | — | 0120-giac-3.js |
| decAgree | 8097 | 1 | — | 0120-giac-3.js |
| curPrecision | 8099 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8103 | 1 | — | 0120-giac-3.js |
| ansBack | 8119 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8137 | 1 | — | 0120-giac-3.js |
| bigGet | 8143 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8146 | 1 | — | 0120-giac-3.js |
| bigTried | 8147 | 1 | — | 0120-giac-3.js |
| hpGet | 8148 | 1 | — | 0120-giac-3.js |
| selUnc | 8152 | 5 | — | 0120-giac-3.js |
| lineUsable | 8158 | 1 | — | 0120-giac-3.js |
| refApprox | 8160 | 7 | — | 0120-giac-3.js |
| refineRefs | 8171 | 36 | — | 0120-giac-3.js |
| askExact | 8213 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8221 | 10 | — | 0120-giac-3.js |
| knowSure | 8233 | 26 | — | 0120-giac-3.js |
| sureRefs | 8260 | 6 | — | 0120-giac-3.js |
| lineAgain | 8271 | 1 | — | 0120-giac-3.js |
| ungrouped | 8272 | 1 | — | 0120-giac-3.js |
| bigExact | 8273 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8314 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8326 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8332 | 4 | — | 0120-giac-3.js |
| insertResult | 8337 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8375 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8384 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8386 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8392 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8393 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8401 | 1 | — | 0120-giac-3.js |
| renderHistory | 8409 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8448 | 4 | — | 0120-giac-3.js |
| drawOlder | 8452 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8467 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8471 | 12 | — | 0120-giac-3.js |
| historyItem | 8484 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8547 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8573 | 16 | — | 0120-giac-3.js |
| oneItems | 8596 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8597 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8598 | 11 | — | 0120-giac-3.js |
| oneLines | 8609 | 14 | — | 0120-giac-3.js |
| edgeFade | 8625 | 6 | — | 0120-giac-3.js |
| fadeSel | 8635 | 1 | — | 0120-giac-3.js |
| fadesIn | 8636 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8649 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8661 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8692 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8744 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8745 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8753 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8788 | 1 | — | 0120-giac-3.js |
| historyMenu | 8789 | 93 | — | 0120-giac-3.js |
| functionOfX | 8885 | 8 | — | 0120-giac-3.js |
| outerParens | 8894 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8913 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8972 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8982 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8992 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9005 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9009 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9021 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9023 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9036 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9039 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9059 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9065 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9066 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9073 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9103 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9104 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9108 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9126 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9244 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9291 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9482 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9544 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9579 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9600 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10714 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10728 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10731 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10737 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10738 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10755 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10759 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10760 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10772 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10782 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10844 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10884 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11014 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11056 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11063 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11064 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11076 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11077 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11078 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11079 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11085 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11111 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11122 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11136 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11202 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11244 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11253 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11262 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11271 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11281 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11295 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11311 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11316 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11328 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11329 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11331 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11334 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11340 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11353 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11354 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11356 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11363 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11381 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11392 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11397 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11411 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11427 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11434 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11442 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11443 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11492 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11494 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11538 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11556 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11564 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11585 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11586 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11599 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11615 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11649 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11663 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11670 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11671 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11683 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11688 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11848 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11858 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11876 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11885 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11906 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11912 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11933 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11939 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11949 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11964 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11996 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12001 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12040 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12070 | 4 | — | 0150-a-line-of-the.js |
| layers | 12074 | 17 | — | 0150-a-line-of-the.js |
| panel | 12093 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12138 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12213 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12221 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12242 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12247 | 14 | — | 0160-examples.js |
| runStarter | 12261 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12271 | 1 | — | 0160-examples.js |
| useExample | 12413 | 5 | — | 0160-examples.js |
| openExamples | 12418 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12452 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12492 | 7 | — | 0170-catalogs.js |
| catName | 12536 | 1 | — | 0170-catalogs.js |
| openCatalog | 12689 | 73 | — | 0170-catalogs.js |
| localName | 12767 | 8 | — | 0170-catalogs.js |
| catalogRow | 12775 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12816 | 11 | — | 0170-catalogs.js |
| useItem | 12827 | 5 | — | 0170-catalogs.js |
| unitText | 12869 | 5 | — | 0170-catalogs.js |
| loadSugData | 12874 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12881 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12909 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12925 | 15 | — | 0170-catalogs.js |
| unitsIn | 12942 | 14 | — | 0170-catalogs.js |
| unitNote | 12956 | 1 | — | 0170-catalogs.js |
| conversionChips | 12994 | 13 | — | 0170-catalogs.js |
| nameChips | 13009 | 40 | — | 0170-catalogs.js |
| unitCategory | 13050 | 4 | — | 0170-catalogs.js |
| showSuggest | 13054 | 11 | — | 0170-catalogs.js |
| applySuggest | 13066 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13087 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13129 | 62 | — | 0170-catalogs.js |
| argContext | 13197 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13215 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13252 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13280 | 1 | — | 0180-plot.js |
| topParts | 13282 | 12 | — | 0180-plot.js |
| topEquals | 13295 | 9 | — | 0180-plot.js |
| polarText | 13305 | 1 | — | 0180-plot.js |
| lineItems | 13307 | 28 | — | 0180-plot.js |
| equal2dKey | 13339 | 1 | — | 0180-plot.js |
| equal2dFor | 13340 | 9 | — | 0180-plot.js |
| plotItems | 13349 | 7 | — | 0180-plot.js |
| itemDefines | 13359 | 1 | — | 0180-plot.js |
| boxKind | 13374 | 1 | — | 0180-plot.js |
| tRange | 13376 | 1 | — | 0180-plot.js |
| sampleCurve | 13378 | 28 | — | 0180-plot.js |
| marchCells | 13408 | 48 | — | 0180-plot.js |
| gridAxis | 13456 | 1 | — | 0180-plot.js |
| computeImplicit | 13458 | 50 | — | 0180-plot.js |
| implicitWindow | 13509 | 8 | — | 0180-plot.js |
| shownExpr | 13520 | 1 | — | 0180-plot.js |
| setItems | 13521 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13561 | 1 | — | 0190-sliders.js |
| fkLetters | 13564 | 4 | — | 0190-sliders.js |
| sliderLetters | 13568 | 10 | — | 0190-sliders.js |
| withSliders | 13579 | 4 | — | 0190-sliders.js |
| sliderOf | 13586 | 9 | — | 0190-sliders.js |
| sliderSet | 13595 | 5 | — | 0190-sliders.js |
| sliderValues | 13600 | 5 | — | 0190-sliders.js |
| sliderShown | 13605 | 1 | — | 0190-sliders.js |
| sliderBox | 13608 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13736 | 22 | — | 0190-sliders.js |
| sliderGif | 13760 | 39 | — | 0190-sliders.js |
| frameWithBand | 13800 | 12 | — | 0190-sliders.js |
| closedCurve | 13814 | 6 | — | 0190-sliders.js |
| selfCrossings | 13826 | 35 | — | 0190-sliders.js |
| crossesItself | 13861 | 38 | — | 0190-sliders.js |
| polarCover | 13908 | 40 | — | 0190-sliders.js |
| overlapShare | 13948 | 38 | — | 0190-sliders.js |
| polarAreaParts | 13988 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14019 | 1 | — | 0190-sliders.js |
| curveValue | 14020 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14038 | 23 | — | 0190-sliders.js |
| computeCurves | 14061 | 12 | — | 0190-sliders.js |
| curvesBox | 14074 | 8 | — | 0190-sliders.js |
| drawCurves | 14082 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14102 | 10 | — | 0190-sliders.js |
| openPlot | 14112 | 212 | — | 0190-sliders.js |
| openPlotWith | 14332 | 30 | — | 0190-sliders.js |
| askEngine | 14367 | 4 | — | 0190-sliders.js |
| askNumber | 14376 | 4 | — | 0190-sliders.js |
| askText | 14382 | 1 | — | 0190-sliders.js |
| withoutC | 14386 | 8 | — | 0190-sliders.js |
| applyPending | 14395 | 45 | — | 0190-sliders.js |
| compute | 14440 | 98 | — | 0190-sliders.js |
| autoView | 14538 | 50 | — | 0190-sliders.js |
| ctlRoom | 14589 | 4 | — | 0190-sliders.js |
| withoutRoom | 14594 | 5 | — | 0190-sliders.js |
| gifRoom | 14600 | 5 | — | 0190-sliders.js |
| niceStep | 14605 | 6 | — | 0190-sliders.js |
| fmt | 14612 | 7 | — | 0190-sliders.js |
| gridValues | 14621 | 8 | — | 0190-sliders.js |
| viewOk | 14630 | 4 | — | 0190-sliders.js |
| draw | 14634 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14745 | 27 | — | 0190-sliders.js |
| shortValue | 14774 | 10 | — | 0190-sliders.js |
| zoom | 14784 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14815 | 134 | — | 0190-sliders.js |
| showPoint | 14949 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14975 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15023 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15024 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15029 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15045 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15049 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15050 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15065 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15094 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15104 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15125 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15177 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15188 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15199 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15210 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15220 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15246 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15262 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15283 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15290 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15297 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15316 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15334 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15336 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15349 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15376 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15378 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15383 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15396 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15404 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15406 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15426 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15449 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15455 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15462 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15481 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15512 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15524 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15537 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15539 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15544 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15550 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15551 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15553 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15554 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15561 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15572 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15600 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15668 | 62 | — | 0230-area.js |
| syncAreaBox | 15731 | 8 | — | 0230-area.js |
| setAreaOpen | 15741 | 11 | — | 0230-area.js |
| revToggled | 15754 | 11 | — | 0230-area.js |
| revFailed | 15773 | 6 | — | 0230-area.js |
| revLit | 15779 | 1 | — | 0230-area.js |
| revTo3d | 15780 | 25 | — | 0230-area.js |
| revHint | 15807 | 13 | — | 0230-area.js |
| revReady | 15822 | 7 | — | 0230-area.js |
| buildShapes | 15833 | 27 | — | 0230-area.js |
| buildShapes2d | 15860 | 1 | — | 0230-area.js |
| drawShape2d | 15863 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15875 | 23 | — | 0230-area.js |
| areaG | 15898 | 1 | — | 0230-area.js |
| areaTyped | 15902 | 1 | — | 0230-area.js |
| areaPairChanged | 15903 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15975 | 16 | — | 0230-area.js |
| findCrossings | 15995 | 35 | — | 0230-area.js |
| crossingsOver | 16033 | 12 | — | 0230-area.js |
| niceNumber | 16047 | 14 | — | 0230-area.js |
| short | 16061 | 1 | — | 0230-area.js |
| splitRoots | 16063 | 8 | — | 0230-area.js |
| computeArea | 16074 | 11 | — | 0230-area.js |
| areaNotDrawn | 16086 | 10 | — | 0230-area.js |
| areaKey | 16097 | 4 | — | 0230-area.js |
| showAreaMode | 16101 | 7 | — | 0230-area.js |
| setAreaMode | 16108 | 11 | — | 0230-area.js |
| revealArea | 16120 | 9 | — | 0230-area.js |
| computeAreaOnly | 16130 | 75 | — | 0230-area.js |
| seriesY | 16207 | 11 | — | 0230-area.js |
| drawArea | 16218 | 88 | — | 0230-area.js |
| fmtK | 16307 | 5 | — | 0230-area.js |
| revState | 16313 | 4 | — | 0230-area.js |
| revUndoable | 16317 | 12 | — | 0230-area.js |
| revRestore | 16329 | 7 | — | 0230-area.js |
| revOpen | 16337 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16356 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16357 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16359 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16364 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16376 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16379 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16394 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16428 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16435 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16443 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16464 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16474 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16478 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16533 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16535 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16673 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16700 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16783 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16929 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16961 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16974 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16990 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16991 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16993 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17005 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17018 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17025 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17029 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17040 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17246 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17263 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17428 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17446 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17449 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17473 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17493 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17500 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17525 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17538 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17604 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17717 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17752 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17765 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17795 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17817 | 1 | — | 0260-volume.js |
| shapeTo3d | 17819 | 7 | — | 0260-volume.js |
| buildVolume3d | 17826 | 143 | — | 0260-volume.js |
| volumeAuto | 17971 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17983 | 6 | — | 0260-volume.js |
| drawSphere | 17991 | 26 | — | 0260-volume.js |
| clearVolume | 18018 | 8 | — | 0260-volume.js |
| setVolumeShade | 18028 | 15 | — | 0260-volume.js |
| solidNow | 18051 | 7 | — | 0260-volume.js |
| showSolidValues | 18058 | 17 | — | 0260-volume.js |
| solidRefresh | 18076 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18081 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18088 | 30 | — | 0260-volume.js |
| volumeSetup | 18119 | 10 | — | 0260-volume.js |
| realRegion | 18139 | 10 | — | 0260-volume.js |
| findRealRegion | 18149 | 58 | — | 0260-volume.js |
| signChanges | 18208 | 9 | — | 0260-volume.js |
| polar | 18217 | 1 | — | 0260-volume.js |
| regionExpr | 18220 | 6 | — | 0260-volume.js |
| regionNumeric | 18228 | 10 | — | 0260-volume.js |
| regionDigits | 18239 | 1 | — | 0260-volume.js |
| regionExact | 18245 | 1 | — | 0260-volume.js |
| regionIntegral | 18248 | 9 | — | 0260-volume.js |
| aboutValue | 18258 | 1 | — | 0260-volume.js |
| computeVolume | 18261 | 32 | — | 0260-volume.js |
| encOffer | 18296 | 9 | — | 0260-volume.js |
| computeSurface | 18307 | 64 | — | 0260-volume.js |
| encD | 18394 | 1 | — | 0260-volume.js |
| encGrid | 18396 | 5 | — | 0260-volume.js |
| encParts | 18402 | 22 | — | 0260-volume.js |
| encEdge | 18426 | 14 | — | 0260-volume.js |
| nearSimples | 18441 | 12 | — | 0260-volume.js |
| nearSimple | 18453 | 1 | — | 0260-volume.js |
| shiftSq | 18455 | 1 | — | 0260-volume.js |
| encValues | 18457 | 1 | — | 0260-volume.js |
| encRound | 18459 | 39 | — | 0260-volume.js |
| encRect | 18500 | 33 | — | 0260-volume.js |
| encSum | 18535 | 28 | — | 0260-volume.js |
| encNumeric | 18565 | 6 | — | 0260-volume.js |
| encText | 18572 | 12 | — | 0260-volume.js |
| encExpr | 18586 | 13 | — | 0260-volume.js |
| encIntegral | 18601 | 20 | — | 0260-volume.js |
| encRegion | 18624 | 34 | — | 0260-volume.js |
| computeEnclosed | 18659 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18749 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18750 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18763 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18775 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18796 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18798 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18898 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18971 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18988 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18988 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18990 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18997 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19012 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19020 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19026 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19060 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19070 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19082 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19166 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19172 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19181 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19260 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19262 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19271 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19296 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19327 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19393 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19413 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19426 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19437 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19438 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19444 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19502 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19503 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19503 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19504 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19505 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19506 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19507 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19544 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19558 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19559 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19565 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19589 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19598 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19633 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19640 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19643 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19650 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19668 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19672 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19698 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19705 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19710 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19711 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19899 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19912 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19962 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19970 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19986 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20020 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20038 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20039 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20046 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20052 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20064 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20069 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20084 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20103 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20124 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20174 | 10 | — | 0290-3d-plot-1.js |
| labText | 20185 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20188 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20189 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20200 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20215 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20220 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20239 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20254 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20283 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20285 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20287 | 1 | — | 0290-3d-plot-1.js |
| digits | 20289 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20299 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20303 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20310 | 29 | — | 0290-3d-plot-1.js |
| digText | 20340 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20349 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20351 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20353 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20357 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20369 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20449 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20458 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20474 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20481 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20654 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20681 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20710 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20731 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20743 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20756 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20769 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20827 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20830 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20859 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20937 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20968 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21009 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21054 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21061 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21067 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21076 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21081 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21087 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21088 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21089 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21093 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21094 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21095 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21103 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21155 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21179 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21236 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21266 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21299 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21323 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21330 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21389 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21396 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21607 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21626 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21669 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21672 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21673 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21675 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21679 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21685 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21800 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21849 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21869 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22004 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22017 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22074 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22195 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22360 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22403 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22604 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22625 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22627 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22638 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22657 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22688 | 1 | — | 0310-3d-plot-3.js |
| pp | 22690 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22693 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22700 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22710 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22717 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22755 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22795 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22803 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22810 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22840 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22842 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22849 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22866 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22880 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22955 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23070 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23140 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23169 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23222 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23247 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23306 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23318 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23570 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23574 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24361 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24374 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24395 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24426 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24646 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24647 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24649 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24658 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24659 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24661 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24664 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24665 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24671 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24682 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24683 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24696 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24729 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24743 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24763 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24786 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24810 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24831 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24846 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24866 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24892 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24903 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24927 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24940 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24966 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25503 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25509 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25511 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25530 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25588 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25592 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25598 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25606 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25618 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25824 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25827 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25830 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25831 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25832 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25858 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25865 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25877 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25886 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25906 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25929 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25935 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25939 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25958 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25996 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26040 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26074 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26076 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26077 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26083 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26085 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26097 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26110 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26122 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26133 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26152 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26165 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26187 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26194 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26206 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26211 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26256 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26284 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26299 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26336 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26404 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26624 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26649 | 14 | — | 0380-user-definitions.js |
| noteNames | 26664 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26683 | 8 | — | 0380-user-definitions.js |
| noArgument | 26692 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26693 | 27 | — | 0380-user-definitions.js |
| renameDef | 26724 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26735 | 5 | — | 0380-user-definitions.js |
| defsNow | 26741 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26747 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26763 | 1 | — | 0380-user-definitions.js |
| openDefs | 26764 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 26919 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26927 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26946 | 9 | — | 0390-exchange-rates.js |
| openRates | 26955 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26989 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26999 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27000 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27009 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27020 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27030 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27074 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27095 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27107 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27120 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27133 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27134 | 28 | — | 0400-history-search-selection.js |
| selKey | 27167 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27168 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27192 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27217 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27225 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27254 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27262 | 12 | — | 0400-history-search-selection.js |
| selMore | 27274 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27347 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27352 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27364 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27365 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27381 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27390 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27416 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27442 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27456 | 7 | — | 0410-memory-keys.js |
| showMemory | 27463 | 10 | — | 0410-memory-keys.js |
| memOp | 27479 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27497 | 3 | — | 0410-memory-keys.js |
| memAdd | 27502 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27571 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27585 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27590 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27607 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27617 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27623 | 5 | — | 0420-what-is-new.js |
| closeNews | 27630 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27631 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27687 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27710 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27711 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27714 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27725 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27727 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27756 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27766 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27771 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27780 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27830 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27832 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27848 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27857 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27866 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27884 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27906 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27924 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27933 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27950 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27953 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27959 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27968 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27978 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27989 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28013 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28034 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28035 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28049 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28055 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28061 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28076 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28180 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28187 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28215 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28221 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28230 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28237 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28244 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28246 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28252 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28257 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28262 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28263 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28264 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28273 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28278 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28289 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28296 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28320 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28323 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28340 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28371 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28378 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28381 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28384 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28388 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28399 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28418 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28637 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28655 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28657 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28665 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28668 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28677 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28684 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28691 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28719 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28720 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28724 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28736 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28750 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28812 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28845 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28933 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28946 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28979 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29043 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29045 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29083 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29090 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29092 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29093 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29095 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29095 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29097 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29099 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29102 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29106 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29106 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29108 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29109 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29110 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29112 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29114 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29127 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29131 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29132 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29136 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29195 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29205 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29215 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29313 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29387 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29436 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29510 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29550 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29556 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29614 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29621 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29623 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29643 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29644 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29645 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29647 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29650 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29651 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29697 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29712 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29716 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29722 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29728 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29774 | 1 | — | 0450-conversion.js |
| fuelFrom | 29775 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29778 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29797 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29799 | 5 | — | 0460-statistics-1.js |
| statNum | 29805 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29820 | 5 | — | 0460-statistics-1.js |
| statVal | 29829 | 4 | — | 0460-statistics-1.js |
| statPlain | 29841 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29852 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29864 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29876 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29889 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29896 | 4 | — | 0460-statistics-1.js |
| statMedian | 29906 | 1 | — | 0460-statistics-1.js |
| statSum | 29910 | 5 | — | 0460-statistics-1.js |
| statOne | 29916 | 17 | — | 0460-statistics-1.js |
| allSame | 29936 | 1 | — | 0460-statistics-1.js |
| statLine | 29939 | 17 | — | 0460-statistics-1.js |
| statR2 | 29958 | 10 | — | 0460-statistics-1.js |
| statModels | 29969 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30086 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30099 | 21 | — | 0460-statistics-1.js |
| slipKey | 30148 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30150 | 155 | — | 0460-statistics-1.js |
| importDecode | 30320 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30337 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30358 | 7 | — | 0460-statistics-1.js |
| importParse | 30366 | 33 | — | 0460-statistics-1.js |
| importFailText | 30399 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30410 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30425 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30500 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30524 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30530 | 2 | — | 0460-statistics-1.js |
| noteWord | 30534 | 1 | — | 0460-statistics-1.js |
| noteUses | 30536 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30550 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31224 | 9 | — | 0460-statistics-1.js |
| DISTS | 31234 | 7 | — | 0460-statistics-1.js |
| distCheck | 31243 | 7 | — | 0460-statistics-1.js |
| distPdf | 31251 | 14 | — | 0460-statistics-1.js |
| distMoments | 31286 | 7 | — | 0470-statistics-2.js |
| distRange | 31293 | 8 | — | 0470-statistics-2.js |
| distExpr | 31307 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31324 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31367 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31395 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31411 | 8 | — | 0470-statistics-2.js |
| tickNum | 31419 | 1 | — | 0470-statistics-2.js |
| binStep | 31423 | 10 | — | 0470-statistics-2.js |
| statPoly | 31434 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31455 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31457 | 1 | — | 0470-statistics-2.js |
| statsNow | 31463 | 1 | — | 0470-statistics-2.js |
| statsWith | 31470 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31482 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31505 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31519 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32261 | 5 | — | 0470-statistics-2.js |
| convertPane | 32268 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32275 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32699 | 1 | — | 0480-tools-1.js |
| toolMatches | 32700 | 6 | — | 0480-tools-1.js |
| toolTexts | 32711 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32724 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32733 | 4 | — | 0480-tools-1.js |
| toolMoment | 32742 | 1 | — | 0480-tools-1.js |
| toolCopy | 32743 | 1 | — | 0480-tools-1.js |
| toolKeep | 32744 | 1 | — | 0480-tools-1.js |
| toolMemo | 32746 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32747 | 1 | — | 0480-tools-1.js |
| itApi | 32748 | 8 | — | 0480-tools-1.js |
| loadCAD | 32757 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32763 | 4 | — | 0480-tools-1.js |
| cadApi | 32767 | 12 | — | 0480-tools-1.js |
| openCAD | 32779 | 4 | — | 0480-tools-1.js |
| pickCad | 32785 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32810 | 8 | — | 0480-tools-1.js |
| cadArrived | 32818 | 26 | — | 0480-tools-1.js |
| loadAR | 32845 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32848 | 4 | — | 0480-tools-1.js |
| arApi | 32854 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32861 | 3 | — | 0480-tools-1.js |
| loadTech | 32867 | 4 | — | 0480-tools-1.js |
| jsonOf | 32871 | 1 | — | 0480-tools-1.js |
| techApi | 32872 | 23 | — | 0480-tools-1.js |
| openTech | 32895 | 3 | — | 0480-tools-1.js |
| openToolLine | 32899 | 1 | — | 0480-tools-1.js |
| itKindOf | 32904 | 15 | — | 0480-tools-1.js |
| itWork | 32919 | 4 | — | 0480-tools-1.js |
| itPreview | 32924 | 8 | — | 0480-tools-1.js |
| itCommit | 32933 | 11 | — | 0480-tools-1.js |
| updateItBand | 32947 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32963 | 3 | — | 0480-tools-1.js |
| useTool | 32966 | 11 | — | 0480-tools-1.js |
| toolRow | 32977 | 5 | — | 0480-tools-1.js |
| openTools | 32982 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33048 | 2 | — | 0480-tools-1.js |
| PV | 33051 | 23 | — | 0480-tools-1.js |
| PHYS | 33076 | 144 | — | 0480-tools-1.js |
| sigDigits | 33221 | 8 | — | 0480-tools-1.js |
| sigRound | 33231 | 13 | — | 0480-tools-1.js |
| unitShow | 33245 | 1 | — | 0480-tools-1.js |
| supNum | 33246 | 1 | — | 0480-tools-1.js |
| unitDim | 33249 | 8 | — | 0480-tools-1.js |
| closedExpr | 33260 | 1 | — | 0480-tools-1.js |
| physValue | 33261 | 16 | — | 0480-tools-1.js |
| physParse | 33278 | 6 | — | 0480-tools-1.js |
| physSolve | 33285 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33327 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33522 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33523 | 1 | — | 0480-tools-1.js |
| prRng | 33526 | 5 | — | 0480-tools-1.js |
| prGcd | 33531 | 1 | — | 0480-tools-1.js |
| prQ | 33532 | 1 | — | 0480-tools-1.js |
| prQtext | 33533 | 1 | — | 0480-tools-1.js |
| prPoly | 33536 | 9 | — | 0480-tools-1.js |
| prMake | 33546 | 75 | — | 0480-tools-1.js |
| prSteps | 33622 | 1 | — | 0480-tools-1.js |
| prAsk | 33623 | 6 | — | 0480-tools-1.js |
| prAnswer | 33630 | 8 | — | 0480-tools-1.js |
| prParts | 33639 | 7 | — | 0480-tools-1.js |
| prJudge | 33647 | 23 | — | 0480-tools-1.js |
| prHint | 33671 | 11 | — | 0480-tools-1.js |
| prRedo | 33682 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33683 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33684 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33688 | 2 | — | 0480-tools-1.js |
| prIsIT | 33690 | 1 | — | 0480-tools-1.js |
| prSub | 33691 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33692 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33693 | 76 | — | 0480-tools-1.js |
| prAskIT | 33769 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33795 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33807 | 18 | — | 0480-tools-1.js |
| prHintIT | 33826 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33854 | 32 | — | 0480-tools-1.js |
| itGoName | 34002 | 6 | — | 0490-tools-2.js |
| itGo | 34008 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34013 | 23 | — | 0490-tools-2.js |
| openITIndex | 34036 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34050 | 13 | — | 0490-tools-2.js |
| prPrint | 34063 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34073 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34183 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34267 | 1 | — | 0490-tools-2.js |
| cardOf | 34276 | 1 | — | 0490-tools-2.js |
| levelName | 34277 | 1 | — | 0490-tools-2.js |
| openLearn | 34278 | 30 | — | 0490-tools-2.js |
| cardGraph | 34309 | 37 | — | 0490-tools-2.js |
| cardExample | 34350 | 18 | — | 0490-tools-2.js |
| cardSection | 34368 | 1 | — | 0490-tools-2.js |
| symLearned | 34385 | 1 | — | 0490-tools-2.js |
| symDictInto | 34386 | 26 | — | 0490-tools-2.js |
| symExample | 34416 | 7 | — | 0490-tools-2.js |
| symSlider | 34424 | 28 | — | 0490-tools-2.js |
| openSymCard | 34453 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34480 | 33 | — | 0490-tools-2.js |
| openCard | 34514 | 34 | — | 0490-tools-2.js |
| autoArgs | 34549 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34559 | 27 | — | 0490-tools-2.js |
| keyWhere | 34590 | 8 | — | 0490-tools-2.js |
| howShown | 34598 | 1 | — | 0490-tools-2.js |
| howGo | 34599 | 1 | — | 0490-tools-2.js |
| howRow | 34600 | 9 | — | 0490-tools-2.js |
| cardForLine | 34610 | 24 | — | 0490-tools-2.js |
| cardKeys | 34635 | 1 | — | 0490-tools-2.js |
| cardHow | 34640 | 7 | — | 0490-tools-2.js |
| lsE | 34648 | 1 | — | 0490-tools-2.js |
| lsS | 34649 | 1 | — | 0490-tools-2.js |
| ownText | 34651 | 1 | — | 0490-tools-2.js |
| lessonFill | 34662 | 10 | — | 0490-tools-2.js |
| prHow | 34674 | 1 | — | 0490-tools-2.js |
| unitSheet | 34677 | 10 | — | 0490-tools-2.js |
| newestLine | 34690 | 1 | — | 0490-tools-2.js |
| openToolId | 34691 | 1 | — | 0490-tools-2.js |
| open3dTry | 34692 | 7 | — | 0490-tools-2.js |
| needLine | 34699 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34700 | 36 | — | 0490-tools-2.js |
| openAppCard | 34736 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34755 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34760 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34768 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34780 | 8 | — | 0500-lists.js |
| openLists | 34788 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34798 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34865 | 2 | — | 0510-result-actions.js |
| copyActs | 34867 | 1 | — | 0510-result-actions.js |
| valueSheet | 34868 | 6 | — | 0510-result-actions.js |
| resultSheet | 34882 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34895 | 7 | — | 0510-result-actions.js |
| keepResult | 34909 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35083 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35291 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35333 | 1 | — | 0520-settings.js |
| updateChips | 35334 | 12 | — | 0520-settings.js |
| fitBar | 35354 | 6 | — | 0520-settings.js |
| fitEntry | 35374 | 15 | — | 0520-settings.js |
| fieldInSight | 35390 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35400 | 10 | — | 0520-settings.js |
| precisionOther | 35411 | 6 | — | 0520-settings.js |
| cycle | 35417 | 7 | — | 0520-settings.js |
| quickNow | 35428 | 1 | — | 0520-settings.js |
| quickSheet | 35429 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35451 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35473 | 5 | — | 0530-about.js |
| shareApp | 35479 | 6 | — | 0530-about.js |
| sendFeedback | 35487 | 9 | — | 0530-about.js |
| openAbout | 35496 | 51 | — | 0530-about.js |
| loadLicenses | 35548 | 10 | — | 0530-about.js |
| openLicenses | 35558 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35588 | 1 | — | 0540-pro.js |
| proPrompt | 35594 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35631 | 5 | — | 0540-pro.js |
| openTerms | 35639 | 1 | — | 0540-pro.js |
| cautionLine | 35645 | 4 | — | 0540-pro.js |
| joinSentences | 35650 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35655 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35667 | 1 | — | 0540-pro.js |
| PRO_LINE | 35669 | 24 | — | 0540-pro.js |
| PRO_INFO | 35694 | 32 | — | 0540-pro.js |
| proFeatures | 35730 | 7 | — | 0540-pro.js |
| proIco | 35760 | 6 | — | 0540-pro.js |
| freeFeatures | 35767 | 6 | — | 0540-pro.js |
| openPro | 35773 | 7 | — | 0540-pro.js |
| proStrip | 35784 | 18 | — | 0540-pro.js |
| fillPro | 35802 | 78 | — | 0540-pro.js |
| buyPro | 35880 | 4 | — | 0540-pro.js |
| restorePro | 35884 | 5 | — | 0540-pro.js |
| proChanged | 35890 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35906 | 30 | — | 0550-export.js |
| plainNumber | 35941 | 4 | — | 0550-export.js |
| clearHistImport | 35953 | 4 | histImport | 0550-export.js |
| importHistory | 35957 | 6 | histImport | 0550-export.js |
| csvContext | 35978 | 6 | — | 0550-export.js |
| readContext | 35984 | 13 | — | 0550-export.js |
| mapSnapshot | 35997 | 1 | — | 0550-export.js |
| fitFormOk | 36002 | 1 | — | 0550-export.js |
| histArith | 36003 | 1 | — | 0550-export.js |
| histValueOk | 36004 | 1 | — | 0550-export.js |
| saysExact | 36007 | 1 | — | 0550-export.js |
| keptValueOk | 36008 | 1 | — | 0550-export.js |
| histDec | 36016 | 1 | — | 0550-export.js |
| histKindCell | 36024 | 1 | — | 0550-export.js |
| histValueCell | 36032 | 1 | — | 0550-export.js |
| histSolFits | 36035 | 9 | — | 0550-export.js |
| histValueFits | 36047 | 21 | — | 0550-export.js |
| histToolFromFile | 36072 | 15 | — | 0550-export.js |
| exprForm | 36091 | 1 | — | 0550-export.js |
| histKeyExpr | 36092 | 1 | — | 0550-export.js |
| histFromComma | 36094 | 7 | — | 0550-export.js |
| histFromFile | 36105 | 6 | — | 0550-export.js |
| histExprFromFile | 36114 | 4 | — | 0550-export.js |
| histMinute | 36120 | 1 | — | 0550-export.js |
| histFileSame | 36133 | 23 | — | 0550-export.js |
| histAnswerKey | 36159 | 6 | — | 0550-export.js |
| histSameLine | 36168 | 2 | — | 0550-export.js |
| renumberRead | 36174 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36189 | 6 | — | 0550-export.js |
| parseHistoryFile | 36196 | 94 | — | 0550-export.js |
| histCsvKey | 36315 | 1 | — | 0550-export.js |
| readHistoryFile | 36324 | 85 | histPinned | 0550-export.js |
| historyFileText | 36413 | 1 | — | 0550-export.js |
| exportHistory | 36416 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36447 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36452 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36460 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36470 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36476 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36485 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36503 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36533 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36556 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36563 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36599 | 7 | — | 0570-back-pause.js |
| resetKeys | 36610 | 5 | — | 0570-back-pause.js |
| resetSheet | 36615 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36640 | 12 | — | 0570-back-pause.js |
| undoReady | 36654 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36658 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36660 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36663 | 7 | — | 0570-back-pause.js |
| resetAll | 36670 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36700 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36709 | 23 | — | 0570-back-pause.js |
| defsOf | 36732 | 1 | — | 0570-back-pause.js |
| namesGone | 36734 | 10 | — | 0570-back-pause.js |
| putBackLater | 36747 | 7 | — | 0570-back-pause.js |
| lostSheet | 36756 | 10 | — | 0570-back-pause.js |
| resetUndo | 36766 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36827 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36836 | 4 | — | 0570-back-pause.js |
| plainObj | 36840 | 1 | — | 0570-back-pause.js |
| keptInner | 36842 | 1 | — | 0570-back-pause.js |
| nameOk | 36844 | 1 | — | 0570-back-pause.js |
| textOk | 36845 | 1 | — | 0570-back-pause.js |
| defVarOk | 36846 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36847 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36850 | 2 | — | 0570-back-pause.js |
| backupValue | 36853 | 57 | — | 0570-back-pause.js |
| backupCheck | 36913 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36962 | 4 | — | 0570-back-pause.js |
| utf8Size | 36987 | 10 | — | 0570-back-pause.js |
| megabytes | 36997 | 1 | — | 0570-back-pause.js |
| groupedInt | 36998 | 1 | — | 0570-back-pause.js |
| backupOver | 37000 | 35 | — | 0570-back-pause.js |
| backupData | 37036 | 24 | — | 0570-back-pause.js |
| backupExport | 37060 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37097 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37111 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37129 | 13 | — | 0570-back-pause.js |
| backupArrived | 37143 | 7 | — | 0570-back-pause.js |
| backupSheet | 37151 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37181 | 1 | — | 0570-back-pause.js |
| defineEach | 37183 | 13 | — | 0570-back-pause.js |
| backupApply | 37196 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37247 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37248 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37281 | 3 | — | 0580-boot.js |
| activeSkin | 37284 | 1 | — | 0580-boot.js |
| skinFace | 37286 | 6 | — | 0580-boot.js |
| openSettingAt | 37293 | 8 | — | 0580-boot.js |
| openThemes | 37302 | 5 | — | 0580-boot.js |
| closeSkinTip | 37312 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37313 | 21 | skinTip | 0580-boot.js |
| tellBars | 37337 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37347 | 7 | — | 0580-boot.js |
| addKeyHint | 37355 | 4 | — | 0580-boot.js |
| syncKeyHints | 37359 | 6 | — | 0580-boot.js |
| fitKeyHints | 37367 | 13 | — | 0580-boot.js |
| applyTheme | 37381 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37412 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37436 | 19 | — | 0580-boot.js |
| chooseLanguage | 37458 | 5 | — | 0580-boot.js |
| langAutoLabel | 37464 | 5 | — | 0580-boot.js |
| langAutoNote | 37469 | 1 | — | 0580-boot.js |
| setLanguage | 37470 | 25 | — | 0580-boot.js |
| boot | 37519 | 29 | — | 0580-boot.js |
| startupMark | 37553 | 8 | — | 0580-boot.js |
| startEngine | 37561 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
