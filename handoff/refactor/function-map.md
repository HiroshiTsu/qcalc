# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,912、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24530 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32615 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31626 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25947 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5680 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24274 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33507 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27396 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29429 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14613 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36350 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17976 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26606 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23359 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9621 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20665 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34645 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22352 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21437 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18199 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23151 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12054 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31224 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27768 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18763 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34342 | 146 | tools | 0480-tools-1.js |
| revShells | 17455 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17719 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4996 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15317 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12223 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1850 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2845 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29666 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1672 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11363 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1857 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2350 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27949 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8737 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2812 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28062 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31498 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1854 | 57 | 2 | keepLine, releaseKept |
| histSel | 1832 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1859 | 8 | 2 | liveCell, liveCellOff |
| page | 2141 | 7 | 2 | setPage, settingsChanged |
| sugData | 13365 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1834 | 5 | 2 | memAdd, memOp |
| backupTip | 38539 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1832 | 4 | 2 | closeNews, showNews |
| fromBand | 1860 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5609 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5609 | 3 | 2 | commit, commitWork |
| skinTip | 38604 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1832 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1859 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1930 | 2 | 2 | autoFold, foldKeys |
| refitT | 843 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 924 | 1 | 2 | openSettings, saveSettings |
| livePending | 1858 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5609 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12712 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13365 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37242 | 1 | 2 | clearHistImport, importHistory |
| S | 892 | 81 | 1 | openSettings |
| NF | 956 | 46 | 1 | applyNumFmt |
| commaMode | 956 | 30 | 1 | applyNumFmt |
| engineReady | 3558 | 11 | 1 | startEngine |
| ansNos | 1690 | 10 | 1 | setAnsNos |
| PRO | 1235 | 6 | 1 | proChanged |
| keysFolded | 2394 | 6 | 1 | foldKeys |
| rpnKeys | 2305 | 5 | 1 | buildKeypad |
| dualKeys | 2350 | 5 | 1 | applyDualKeys |
| histTouching | 1873 | 4 | 1 | histTouchEnd |
| digitsSeen | 28851 | 4 | 1 | digitsMark |
| histReveal | 1863 | 3 | 1 | revealHistLine |
| pinch | 1990 | 3 | 1 | bindPinch |
| engineName | 36756 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1858 | 2 | 1 | showPreview |
| progEl | 2522 | 2 | 1 | progBand |
| rpnEl | 2722 | 2 | 1 | rpnPaint |
| previewTimer | 3558 | 2 | 1 | exprChanged |
| busyTimer | 5609 | 2 | 1 | commitWork |
| flashTimer | 5974 | 2 | 1 | flashRecorded |
| iRad | 15723 | 2 | 1 | computeCurveSolid |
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
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 821 | 1 | — | 0040-settings.js |
| clampText | 822 | 1 | — | 0040-settings.js |
| textFactor | 823 | 1 | — | 0040-settings.js |
| textScale | 824 | 1 | — | 0040-settings.js |
| histScale | 825 | 1 | — | 0040-settings.js |
| wrapMode | 833 | 1 | — | 0040-settings.js |
| wrapChars | 834 | 1 | — | 0040-settings.js |
| applyWrap | 835 | 5 | — | 0040-settings.js |
| applyTextSize | 844 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 860 | 5 | refitT | 0040-settings.js |
| setTextFactor | 867 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 938 | 4 | — | 0050-number-format.js |
| localeFormat | 945 | 11 | — | 0050-number-format.js |
| groupLike | 963 | 14 | — | 0050-number-format.js |
| applyNumFmt | 978 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1010 | 14 | — | 0050-number-format.js |
| isDigit | 1024 | 1 | — | 0050-number-format.js |
| ungroupDots | 1030 | 5 | — | 0050-number-format.js |
| unApart | 1038 | 1 | — | 0050-number-format.js |
| toInternal | 1039 | 12 | — | 0050-number-format.js |
| basedPoint | 1052 | 1 | — | 0050-number-format.js |
| toDisplay | 1057 | 1 | — | 0050-number-format.js |
| answerDisplay | 1059 | 1 | — | 0050-number-format.js |
| withSigns | 1060 | 7 | — | 0050-number-format.js |
| displayed | 1067 | 8 | — | 0050-number-format.js |
| mathSource | 1092 | 13 | — | 0050-number-format.js |
| commaMath | 1106 | 17 | — | 0050-number-format.js |
| decSign | 1124 | 1 | — | 0050-number-format.js |
| digitSpaces | 1136 | 27 | — | 0050-number-format.js |
| groupedRun | 1166 | 11 | — | 0050-number-format.js |
| barsProblem | 1180 | 5 | — | 0050-number-format.js |
| formatProblem | 1186 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1236 | 8 | — | 0060-pro.js |
| proOffered | 1244 | 1 | — | 0060-pro.js |
| hasPro | 1245 | 1 | — | 0060-pro.js |
| proGate | 1316 | 6 | — | 0060-pro.js |
| maxPrecision | 1322 | 1 | — | 0060-pro.js |
| try3dLeft | 1332 | 4 | — | 0060-pro.js |
| can3d | 1336 | 1 | — | 0060-pro.js |
| may3d | 1338 | 1 | — | 0060-pro.js |
| open3dOk | 1340 | 6 | — | 0060-pro.js |
| startTry3d | 1346 | 6 | — | 0060-pro.js |
| endTry3d | 1353 | 7 | — | 0060-pro.js |
| showTry3d | 1360 | 1 | — | 0060-pro.js |
| trycadLeft | 1365 | 1 | — | 0060-pro.js |
| trycadMark | 1369 | 1 | — | 0060-pro.js |
| trycadWasOn | 1370 | 1 | — | 0060-pro.js |
| cadOk | 1371 | 12 | — | 0060-pro.js |
| endTrycad | 1383 | 6 | — | 0060-pro.js |
| left3d | 1391 | 6 | — | 0060-pro.js |
| reviewApi | 1421 | 4 | — | 0060-pro.js |
| reviewRec | 1425 | 1 | — | 0060-pro.js |
| installTime | 1433 | 6 | — | 0060-pro.js |
| reviewWhy | 1440 | 22 | — | 0060-pro.js |
| reviewMoment | 1463 | 6 | — | 0060-pro.js |
| askReview | 1469 | 6 | — | 0060-pro.js |
| reviewNote | 1475 | 1 | — | 0060-pro.js |
| noteUse | 1481 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1486 | 9 | — | 0060-pro.js |
| reviewDone | 1496 | 7 | — | 0060-pro.js |
| decimalsOnly | 1510 | 1 | — | 0060-pro.js |
| optsFor | 1511 | 4 | — | 0060-pro.js |
| addNotes | 1518 | 4 | — | 0060-pro.js |
| exactBeside | 1525 | 4 | — | 0060-pro.js |
| plainerForms | 1529 | 18 | — | 0060-pro.js |
| engineOpts | 1547 | 7 | — | 0060-pro.js |
| timeLimit | 1577 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1595 | 14 | — | 0070-history.js |
| histLineCheck | 1637 | 16 | — | 0070-history.js |
| validAnsNo | 1653 | 1 | — | 0070-history.js |
| histNoOf | 1671 | 1 | — | 0070-history.js |
| numberLines | 1674 | 6 | histNo | 0070-history.js |
| ansSkip | 1689 | 1 | — | 0070-history.js |
| setAnsNos | 1698 | 4 | ansNos | 0070-history.js |
| ansOf | 1704 | 13 | — | 0070-history.js |
| ansFollowHistory | 1719 | 9 | — | 0070-history.js |
| ansOfNow | 1729 | 7 | — | 0070-history.js |
| keepAsAns | 1738 | 15 | — | 0070-history.js |
| ansAgain | 1753 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1776 | 6 | — | 0070-history.js |
| ansNowAt | 1783 | 6 | — | 0070-history.js |
| toAsk | 1804 | 1 | — | 0070-history.js |
| askUses | 1805 | 16 | — | 0070-history.js |
| saveHistoryNow | 1822 | 1 | — | 0070-history.js |
| trimHistory | 1825 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1884 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1890 | 1 | — | 0080-elements-1.js |
| histUser | 1891 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1892 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1918 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1933 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1944 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1966 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1972 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1991 | 1 | — | 0080-elements-1.js |
| pinchApply | 1994 | 9 | — | 0080-elements-1.js |
| freezeLong | 2007 | 9 | — | 0080-elements-1.js |
| thawLong | 2016 | 1 | — | 0080-elements-1.js |
| bindPinch | 2017 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2127 | 1 | — | 0080-elements-1.js |
| makeKey | 2166 | 46 | — | 0080-elements-1.js |
| bindPress | 2215 | 25 | — | 0080-elements-1.js |
| openVarPop | 2243 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2255 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2261 | 1 | — | 0080-elements-1.js |
| symPage | 2265 | 23 | — | 0080-elements-1.js |
| symFields | 2289 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2306 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2352 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2375 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2376 | 12 | — | 0080-elements-1.js |
| foldKeys | 2395 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2411 | 35 | — | 0080-elements-1.js |
| setPage | 2446 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2459 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2472 | 9 | — | 0080-elements-1.js |
| progOn | 2492 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2493 | 4 | — | 0080-elements-1.js |
| progType | 2498 | 7 | — | 0080-elements-1.js |
| progInt | 2506 | 5 | — | 0080-elements-1.js |
| progParts | 2511 | 11 | — | 0080-elements-1.js |
| progBand | 2523 | 10 | progEl | 0080-elements-1.js |
| progSave | 2533 | 1 | — | 0080-elements-1.js |
| rpnClean | 2549 | 10 | — | 0080-elements-1.js |
| rpnItem | 2560 | 8 | — | 0080-elements-1.js |
| rpnLine | 2569 | 1 | — | 0080-elements-1.js |
| rpnFill | 2571 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2578 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2585 | 1 | — | 0080-elements-1.js |
| rpnSave | 2587 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2588 | 1 | — | 0080-elements-1.js |
| rpnKey | 2592 | 7 | — | 0080-elements-1.js |
| rpnArg | 2602 | 14 | — | 0080-elements-1.js |
| rpnWork | 2619 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2629 | 1 | — | 0080-elements-1.js |
| rpnTake | 2630 | 16 | — | 0080-elements-1.js |
| rpnOp | 2646 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2671 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2682 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2693 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2699 | 7 | — | 0080-elements-1.js |
| rpnShown | 2710 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2723 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2752 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2755 | 6 | — | 0080-elements-1.js |
| progRefresh | 2762 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2767 | 37 | — | 0080-elements-1.js |
| offerUndo | 2813 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2818 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2836 | 6 | — | 0080-elements-1.js |
| nfOpts | 2846 | 1 | — | 0080-elements-1.js |
| tgt | 2850 | 1 | — | 0080-elements-1.js |
| boxed | 2850 | 1 | — | 0080-elements-1.js |
| targetChanged | 2853 | 1 | — | 0080-elements-1.js |
| boxSelected | 2855 | 1 | — | 0080-elements-1.js |
| insert | 2858 | 34 | — | 0080-elements-1.js |
| naturalKey | 2897 | 17 | — | 0080-elements-1.js |
| naturalMove | 2916 | 11 | — | 0080-elements-1.js |
| mlOn | 2935 | 1 | — | 0080-elements-1.js |
| mlSetup | 2946 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2977 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2979 | 1 | — | 0080-elements-1.js |
| mlFromField | 2983 | 22 | — | 0080-elements-1.js |
| mlPlain | 3005 | 5 | — | 0080-elements-1.js |
| mlChanged | 3012 | 9 | — | 0080-elements-1.js |
| mlText | 3021 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3022 | 2 | — | 0080-elements-1.js |
| mlWords | 3025 | 5 | — | 0080-elements-1.js |
| mlInsert | 3031 | 14 | — | 0080-elements-1.js |
| mlAction | 3046 | 8 | — | 0080-elements-1.js |
| action | 3054 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3144 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3263 | 14 | — | 0080-elements-1.js |
| autosize | 3277 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3299 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3306 | 15 | — | 0080-elements-1.js |
| revealX | 3321 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3344 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3379 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3380 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3416 | 1 | — | 0086-key-modes.js |
| kmParen | 3418 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3424 | 5 | — | 0086-key-modes.js |
| kmBuild | 3429 | 12 | — | 0086-key-modes.js |
| kmTitle | 3441 | 1 | — | 0086-key-modes.js |
| kmChoose | 3442 | 5 | — | 0086-key-modes.js |
| kmSet | 3447 | 4 | — | 0086-key-modes.js |
| kmSync | 3452 | 22 | — | 0086-key-modes.js |
| kmLeave | 3475 | 1 | — | 0086-key-modes.js |
| focusExpr | 3476 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3490 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3509 | 9 | — | 0090-elements-2.js |
| givenExpr | 3525 | 23 | — | 0090-elements-2.js |
| normalizeField | 3548 | 7 | — | 0090-elements-2.js |
| noteField | 3565 | 9 | — | 0090-elements-2.js |
| stepField | 3574 | 13 | — | 0090-elements-2.js |
| syncTyping | 3589 | 1 | — | 0090-elements-2.js |
| exprChanged | 3590 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3611 | 1 | — | 0090-elements-2.js |
| asRead | 3612 | 1 | — | 0090-elements-2.js |
| treeProblem | 3614 | 23 | — | 0090-elements-2.js |
| isOpen | 3638 | 1 | — | 0090-elements-2.js |
| updateMathView | 3642 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3675 | 9 | — | 0090-elements-2.js |
| mathMarks | 3687 | 9 | — | 0090-elements-2.js |
| naturalSource | 3700 | 8 | — | 0090-elements-2.js |
| revealAt | 3708 | 10 | — | 0090-elements-2.js |
| revealIn | 3719 | 5 | — | 0090-elements-2.js |
| inputNotes | 3769 | 72 | — | 0090-elements-2.js |
| withNotes | 3843 | 10 | — | 0090-elements-2.js |
| previewFor | 3855 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3880 | 9 | — | 0090-elements-2.js |
| previewRefs | 3892 | 9 | — | 0090-elements-2.js |
| runPreview | 3901 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3939 | 17 | — | 0090-elements-2.js |
| resultOf | 3958 | 1 | — | 0090-elements-2.js |
| shownText | 3959 | 6 | — | 0090-elements-2.js |
| displayResult | 3965 | 7 | — | 0090-elements-2.js |
| copyResultText | 3974 | 5 | — | 0090-elements-2.js |
| latexOf | 3982 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4016 | 20 | — | 0090-elements-2.js |
| ungroupText | 4038 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4044 | 4 | — | 0090-elements-2.js |
| resultText | 4048 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4059 | 40 | — | 0090-elements-2.js |
| supText | 4112 | 1 | — | 0090-elements-2.js |
| topApprox | 4114 | 13 | — | 0090-elements-2.js |
| answerWords | 4130 | 6 | — | 0090-elements-2.js |
| resultLines | 4137 | 7 | — | 0090-elements-2.js |
| hasUnits | 4145 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4151 | 7 | — | 0090-elements-2.js |
| numberNodes | 4161 | 41 | — | 0090-elements-2.js |
| plainInto | 4203 | 14 | — | 0090-elements-2.js |
| groupText | 4223 | 14 | — | 0090-elements-2.js |
| mathWords | 4241 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4305 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4336 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4373 | 7 | — | 0090-elements-2.js |
| showResult | 4380 | 20 | — | 0090-elements-2.js |
| showReply | 4400 | 1 | — | 0090-elements-2.js |
| fitLines | 4403 | 33 | — | 0090-elements-2.js |
| isMathWord | 4439 | 1 | — | 0090-elements-2.js |
| mathResult | 4442 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4653 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4654 | 6 | — | 0090-elements-2.js |
| argName | 4740 | 8 | — | 0090-elements-2.js |
| argNames | 4748 | 1 | — | 0090-elements-2.js |
| kindText | 4749 | 7 | — | 0090-elements-2.js |
| localMessage | 4758 | 16 | — | 0090-elements-2.js |
| sayable | 4782 | 1 | — | 0090-elements-2.js |
| POLE | 4783 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4784 | 1 | — | 0090-elements-2.js |
| typedCall | 4786 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4790 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4801 | 1 | — | 0100-giac-1.js |
| casKind | 4805 | 4 | — | 0100-giac-1.js |
| lateReply | 4809 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4811 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4824 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4825 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4835 | 7 | — | 0100-giac-1.js |
| casHint | 4843 | 13 | — | 0100-giac-1.js |
| casLoad | 4859 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4863 | 9 | — | 0100-giac-1.js |
| casFailText | 4874 | 1 | — | 0100-giac-1.js |
| casPlain | 4881 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4882 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4887 | 6 | — | 0100-giac-1.js |
| casChecks | 4896 | 1 | — | 0100-giac-1.js |
| casSame | 4897 | 1 | — | 0100-giac-1.js |
| casClose | 4897 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4898 | 1 | — | 0100-giac-1.js |
| casCheck | 4898 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4905 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4935 | 21 | — | 0100-giac-1.js |
| casAngled | 4961 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4967 | 16 | — | 0100-giac-1.js |
| casSigned | 4986 | 9 | — | 0100-giac-1.js |
| casTry | 4996 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5144 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5167 | 64 | — | 0100-giac-1.js |
| whyNone | 5232 | 6 | — | 0100-giac-1.js |
| topArgs | 5239 | 10 | — | 0100-giac-1.js |
| orderNote | 5251 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5254 | 1 | — | 0100-giac-1.js |
| engineForm | 5255 | 1 | — | 0100-giac-1.js |
| exactAgain | 5266 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5277 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5315 | 15 | — | 0100-giac-1.js |
| quantityName | 5330 | 1 | — | 0100-giac-1.js |
| dimText | 5332 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5344 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5354 | 11 | — | 0100-giac-1.js |
| targetOf | 5365 | 19 | — | 0100-giac-1.js |
| dimSum | 5385 | 1 | — | 0100-giac-1.js |
| powersOf | 5386 | 1 | — | 0100-giac-1.js |
| sourceOf | 5388 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5407 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5408 | 1 | — | 0100-giac-1.js |
| otherKind | 5409 | 1 | — | 0100-giac-1.js |
| nearKind | 5412 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5462 | 25 | — | 0100-giac-1.js |
| showPreview | 5495 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5507 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5508 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5509 | 36 | — | 0100-giac-1.js |
| inchHint | 5548 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5562 | 1 | — | 0100-giac-1.js |
| symbolNote | 5565 | 21 | — | 0100-giac-1.js |
| inNote | 5587 | 4 | — | 0100-giac-1.js |
| inchNote | 5591 | 10 | — | 0100-giac-1.js |
| cutMessage | 5602 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5624 | 1 | — | 0100-giac-1.js |
| fieldStep | 5625 | 1 | — | 0100-giac-1.js |
| later | 5626 | 1 | — | 0100-giac-1.js |
| waits | 5627 | 1 | — | 0100-giac-1.js |
| commit | 5648 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5667 | 7 | — | 0100-giac-1.js |
| exactCame | 5677 | 3 | — | 0100-giac-1.js |
| commitWork | 5680 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5966 | 1 | — | 0100-giac-1.js |
| keptStale | 5967 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5971 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5975 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5985 | 12 | — | 0100-giac-1.js |
| keepLine | 5997 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6038 | 20 | — | 0100-giac-1.js |
| releaseKept | 6060 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6092 | 1 | — | 0100-giac-1.js |
| keptCut | 6099 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6150 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6175 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6206 | 16 | — | 0100-giac-1.js |
| definitionMade | 6222 | 27 | — | 0100-giac-1.js |
| setInput | 6249 | 12 | — | 0100-giac-1.js |
| hasAns | 6267 | 1 | — | 0110-giac-2.js |
| ansResolved | 6268 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6289 | 7 | — | 0110-giac-2.js |
| announce | 6321 | 7 | — | 0110-giac-2.js |
| formBoxes | 6354 | 1 | — | 0110-giac-2.js |
| cfRow | 6356 | 1 | — | 0110-giac-2.js |
| cfCol | 6357 | 1 | — | 0110-giac-2.js |
| cfOp | 6358 | 1 | — | 0110-giac-2.js |
| cfBig | 6359 | 1 | — | 0110-giac-2.js |
| cfT | 6360 | 1 | — | 0110-giac-2.js |
| cfLbl | 6361 | 1 | — | 0110-giac-2.js |
| textWidth | 6461 | 1 | — | 0110-giac-2.js |
| cfTeX | 6463 | 1 | — | 0110-giac-2.js |
| renderTeX | 6464 | 4 | — | 0110-giac-2.js |
| scanBox | 6472 | 11 | — | 0110-giac-2.js |
| boxText | 6484 | 5 | — | 0110-giac-2.js |
| asUnknown | 6492 | 5 | — | 0110-giac-2.js |
| formUnknown | 6500 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6502 | 9 | — | 0110-giac-2.js |
| formVar | 6512 | 5 | — | 0110-giac-2.js |
| formValue | 6517 | 10 | — | 0110-giac-2.js |
| eqNames | 6528 | 4 | — | 0110-giac-2.js |
| countEq | 6532 | 1 | — | 0110-giac-2.js |
| formProblems | 6534 | 36 | — | 0110-giac-2.js |
| formMissing | 6571 | 9 | — | 0110-giac-2.js |
| openForm | 6581 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6704 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6766 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6790 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6840 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6844 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6879 | 7 | — | 0110-giac-2.js |
| showCellPos | 6886 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6891 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6920 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6930 | 1 | — | 0110-giac-2.js |
| buildEquations | 6931 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6965 | 2 | — | 0110-giac-2.js |
| removeEquation | 6967 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6978 | 6 | — | 0110-giac-2.js |
| eqSide | 6985 | 5 | — | 0110-giac-2.js |
| solveExpr | 6990 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7004 | 4 | — | 0110-giac-2.js |
| closeForm | 7008 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7020 | 4 | — | 0110-giac-2.js |
| focusBox | 7027 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7036 | 11 | — | 0110-giac-2.js |
| formEnter | 7050 | 17 | — | 0110-giac-2.js |
| formChanged | 7067 | 68 | — | 0110-giac-2.js |
| revealResult | 7139 | 14 | — | 0110-giac-2.js |
| formInsert | 7154 | 17 | — | 0110-giac-2.js |
| formCalculate | 7171 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7204 | 8 | — | 0110-giac-2.js |
| formRestore | 7212 | 8 | — | 0110-giac-2.js |
| formRemember | 7221 | 19 | — | 0110-giac-2.js |
| keepDraft | 7243 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7248 | 5 | — | 0110-giac-2.js |
| formStep | 7254 | 14 | — | 0110-giac-2.js |
| formClear | 7268 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7279 | 23 | — | 0110-giac-2.js |
| matrixCells | 7303 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7313 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7326 | 8 | — | 0110-giac-2.js |
| tableIn | 7343 | 18 | — | 0110-giac-2.js |
| splitRow | 7361 | 1 | — | 0110-giac-2.js |
| pasteValue | 7368 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7376 | 10 | — | 0110-giac-2.js |
| pastedValues | 7387 | 7 | — | 0110-giac-2.js |
| pastedCells | 7395 | 8 | — | 0110-giac-2.js |
| pasteText | 7405 | 6 | — | 0110-giac-2.js |
| clipApi | 7414 | 1 | — | 0110-giac-2.js |
| clipShow | 7417 | 4 | — | 0110-giac-2.js |
| clipLook | 7421 | 8 | — | 0110-giac-2.js |
| clipPaste | 7429 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7442 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7511 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7520 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7549 | 27 | — | 0110-giac-2.js |
| parseBlock | 7577 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7591 | 21 | — | 0110-giac-2.js |
| formPaste | 7612 | 28 | — | 0110-giac-2.js |
| splitTop | 7642 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7653 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7696 | 9 | — | 0110-giac-2.js |
| hasX | 7711 | 1 | — | 0110-giac-2.js |
| r6 | 7712 | 1 | — | 0110-giac-2.js |
| eqVars | 7713 | 4 | — | 0110-giac-2.js |
| formGraphable | 7717 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7737 | 12 | — | 0110-giac-2.js |
| around | 7749 | 1 | — | 0110-giac-2.js |
| pairText | 7750 | 1 | — | 0110-giac-2.js |
| formGraph | 7751 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7835 | 11 | — | 0120-giac-3.js |
| plotSystem | 7847 | 15 | — | 0120-giac-3.js |
| matrixRows | 7873 | 15 | — | 0120-giac-3.js |
| graphRoute | 7888 | 39 | — | 0120-giac-3.js |
| graphOf | 7927 | 23 | — | 0120-giac-3.js |
| graphLabel | 7951 | 2 | — | 0120-giac-3.js |
| plottable | 7958 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7967 | 1 | — | 0120-giac-3.js |
| beforeClose | 7969 | 4 | — | 0120-giac-3.js |
| selectBox | 7975 | 17 | — | 0120-giac-3.js |
| firstPart | 7994 | 1 | — | 0120-giac-3.js |
| referenceParts | 8008 | 1 | — | 0120-giac-3.js |
| referenceText | 8009 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8010 | 1 | — | 0120-giac-3.js |
| lineRefs | 8012 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8013 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8040 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8062 | 1 | — | 0120-giac-3.js |
| refsPut | 8064 | 22 | — | 0120-giac-3.js |
| putAns | 8092 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8103 | 1 | — | 0120-giac-3.js |
| isOwnName | 8114 | 1 | — | 0120-giac-3.js |
| ansApart | 8115 | 1 | — | 0120-giac-3.js |
| ansFixed | 8116 | 12 | — | 0120-giac-3.js |
| ansNot | 8128 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8142 | 1 | — | 0120-giac-3.js |
| hasConstant | 8175 | 4 | — | 0120-giac-3.js |
| rowValue | 8180 | 9 | — | 0120-giac-3.js |
| insertText | 8193 | 1 | — | 0120-giac-3.js |
| wrapValue | 8194 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8197 | 7 | — | 0120-giac-3.js |
| roundHowText | 8205 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8211 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8217 | 1 | — | 0120-giac-3.js |
| sureZeros | 8222 | 5 | — | 0120-giac-3.js |
| farFrom | 8228 | 8 | — | 0120-giac-3.js |
| halfUlp | 8237 | 1 | — | 0120-giac-3.js |
| keptValue | 8245 | 10 | — | 0120-giac-3.js |
| applyUnc | 8257 | 1 | — | 0120-giac-3.js |
| settlePM | 8262 | 1 | — | 0120-giac-3.js |
| settleUnc | 8267 | 23 | — | 0120-giac-3.js |
| pmRight | 8307 | 1 | — | 0120-giac-3.js |
| lossKind | 8308 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8323 | 1 | — | 0120-giac-3.js |
| lossFound | 8327 | 18 | — | 0120-giac-3.js |
| settleLoss | 8347 | 35 | — | 0120-giac-3.js |
| lossPreview | 8384 | 6 | — | 0120-giac-3.js |
| decParts | 8392 | 1 | — | 0120-giac-3.js |
| sigDigits | 8394 | 1 | — | 0120-giac-3.js |
| roundSig | 8396 | 1 | — | 0120-giac-3.js |
| decAgree | 8398 | 1 | — | 0120-giac-3.js |
| curPrecision | 8400 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8404 | 1 | — | 0120-giac-3.js |
| ansBack | 8420 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8438 | 1 | — | 0120-giac-3.js |
| bigGet | 8444 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8447 | 1 | — | 0120-giac-3.js |
| bigTried | 8448 | 1 | — | 0120-giac-3.js |
| hpGet | 8449 | 1 | — | 0120-giac-3.js |
| selUnc | 8453 | 5 | — | 0120-giac-3.js |
| lineUsable | 8459 | 1 | — | 0120-giac-3.js |
| refApprox | 8461 | 7 | — | 0120-giac-3.js |
| refineRefs | 8472 | 36 | — | 0120-giac-3.js |
| askExact | 8518 | 8 | — | 0120-giac-3.js |
| askValue | 8526 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8536 | 23 | — | 0120-giac-3.js |
| knowSure | 8561 | 26 | — | 0120-giac-3.js |
| sureRefs | 8588 | 6 | — | 0120-giac-3.js |
| lineAgain | 8599 | 1 | — | 0120-giac-3.js |
| ungrouped | 8600 | 1 | — | 0120-giac-3.js |
| bigExact | 8601 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8642 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8654 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8660 | 4 | — | 0120-giac-3.js |
| insertResult | 8665 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8704 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8713 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8715 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8721 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8722 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8730 | 1 | — | 0120-giac-3.js |
| renderHistory | 8738 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8777 | 4 | — | 0120-giac-3.js |
| drawOlder | 8781 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8796 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8800 | 12 | — | 0120-giac-3.js |
| historyItem | 8813 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8876 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8902 | 16 | — | 0120-giac-3.js |
| oneItems | 8925 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8926 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8927 | 11 | — | 0120-giac-3.js |
| oneLines | 8938 | 14 | — | 0120-giac-3.js |
| edgeFade | 8954 | 6 | — | 0120-giac-3.js |
| fadeSel | 8964 | 1 | — | 0120-giac-3.js |
| fadesIn | 8965 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8978 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8990 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9021 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9073 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9074 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9082 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9117 | 1 | — | 0120-giac-3.js |
| historyMenu | 9118 | 93 | — | 0120-giac-3.js |
| functionOfX | 9214 | 8 | — | 0120-giac-3.js |
| outerParens | 9223 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9242 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9301 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9311 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9321 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9334 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9339 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9351 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9353 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9366 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9369 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9389 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9395 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9396 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9403 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9433 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9434 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9438 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9456 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9574 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9621 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9812 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9874 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9909 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9930 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11044 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11058 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11061 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11067 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11068 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11085 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11089 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11090 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11102 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11112 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11174 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11214 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11347 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11389 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11396 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11397 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11409 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11410 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11411 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11412 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11418 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11444 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11458 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11465 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11481 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11549 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11591 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11600 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11609 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11618 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11628 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11644 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11652 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11658 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11674 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11679 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11691 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11692 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11694 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11697 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11703 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11716 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11717 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11719 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11726 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11744 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11755 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11760 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11774 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11790 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11797 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11805 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11806 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11855 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11857 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11904 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11922 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11930 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11951 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11952 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11965 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11981 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12015 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12029 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12036 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12037 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12049 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12054 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12215 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12225 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12243 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12252 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12273 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12279 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12300 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12306 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12316 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12331 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12363 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12368 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12407 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12437 | 4 | — | 0150-a-line-of-the.js |
| layers | 12441 | 17 | — | 0150-a-line-of-the.js |
| panel | 12460 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12505 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12580 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12588 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12605 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12656 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12686 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12713 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12718 | 14 | — | 0160-examples.js |
| runStarter | 12732 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12742 | 1 | — | 0160-examples.js |
| useExample | 12884 | 4 | — | 0160-examples.js |
| openExamples | 12888 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12924 | 8 | — | 0170-catalogs.js |
| readCatalog | 12932 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12986 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12994 | 7 | — | 0170-catalogs.js |
| catName | 13042 | 1 | — | 0170-catalogs.js |
| openCatalog | 13204 | 68 | — | 0170-catalogs.js |
| localName | 13277 | 8 | — | 0170-catalogs.js |
| catalogRow | 13285 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13325 | 6 | — | 0170-catalogs.js |
| argSep | 13333 | 1 | — | 0170-catalogs.js |
| syntaxText | 13334 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13345 | 4 | — | 0170-catalogs.js |
| useItem | 13349 | 5 | — | 0170-catalogs.js |
| unitText | 13392 | 5 | — | 0170-catalogs.js |
| loadSugData | 13397 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13404 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13432 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13448 | 15 | — | 0170-catalogs.js |
| unitsIn | 13465 | 14 | — | 0170-catalogs.js |
| unitNote | 13479 | 1 | — | 0170-catalogs.js |
| conversionChips | 13507 | 13 | — | 0170-catalogs.js |
| nameChips | 13522 | 40 | — | 0170-catalogs.js |
| unitCategory | 13563 | 4 | — | 0170-catalogs.js |
| showSuggest | 13567 | 11 | — | 0170-catalogs.js |
| applySuggest | 13579 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13606 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13648 | 62 | — | 0170-catalogs.js |
| argContext | 13716 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13734 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13771 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13803 | 1 | — | 0180-plot.js |
| topParts | 13805 | 12 | — | 0180-plot.js |
| topEquals | 13818 | 9 | — | 0180-plot.js |
| polarText | 13828 | 1 | — | 0180-plot.js |
| lineItems | 13830 | 28 | — | 0180-plot.js |
| equal2dKey | 13862 | 1 | — | 0180-plot.js |
| equal2dFor | 13863 | 9 | — | 0180-plot.js |
| plotItems | 13872 | 7 | — | 0180-plot.js |
| itemDefines | 13882 | 1 | — | 0180-plot.js |
| boxKind | 13897 | 1 | — | 0180-plot.js |
| tRange | 13899 | 1 | — | 0180-plot.js |
| sampleCurve | 13901 | 28 | — | 0180-plot.js |
| marchCells | 13931 | 48 | — | 0180-plot.js |
| gridAxis | 13979 | 1 | — | 0180-plot.js |
| computeImplicit | 13981 | 50 | — | 0180-plot.js |
| implicitWindow | 14032 | 8 | — | 0180-plot.js |
| shownExpr | 14043 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14055 | 1 | — | 0190-sliders.js |
| fkLetters | 14058 | 4 | — | 0190-sliders.js |
| sliderLetters | 14062 | 10 | — | 0190-sliders.js |
| withSliders | 14073 | 4 | — | 0190-sliders.js |
| sliderOf | 14080 | 9 | — | 0190-sliders.js |
| sliderSet | 14089 | 5 | — | 0190-sliders.js |
| sliderValues | 14094 | 5 | — | 0190-sliders.js |
| sliderShown | 14099 | 1 | — | 0190-sliders.js |
| sliderBox | 14102 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14230 | 22 | — | 0190-sliders.js |
| sliderGif | 14254 | 39 | — | 0190-sliders.js |
| frameWithBand | 14294 | 12 | — | 0190-sliders.js |
| closedCurve | 14308 | 6 | — | 0190-sliders.js |
| selfCrossings | 14320 | 35 | — | 0190-sliders.js |
| crossesItself | 14355 | 40 | — | 0190-sliders.js |
| polarCover | 14404 | 42 | — | 0190-sliders.js |
| overlapShare | 14446 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14486 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14517 | 1 | — | 0190-sliders.js |
| curveValue | 14518 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14539 | 23 | — | 0190-sliders.js |
| computeCurves | 14562 | 12 | — | 0190-sliders.js |
| curvesBox | 14575 | 8 | — | 0190-sliders.js |
| drawCurves | 14583 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14603 | 10 | — | 0190-sliders.js |
| openPlot | 14613 | 213 | — | 0190-sliders.js |
| openPlotWith | 14834 | 30 | — | 0190-sliders.js |
| askEngine | 14869 | 4 | — | 0190-sliders.js |
| askNumber | 14878 | 4 | — | 0190-sliders.js |
| askText | 14884 | 1 | — | 0190-sliders.js |
| withoutC | 14888 | 8 | — | 0190-sliders.js |
| applyPending | 14897 | 45 | — | 0190-sliders.js |
| compute | 14942 | 98 | — | 0190-sliders.js |
| autoView | 15040 | 50 | — | 0190-sliders.js |
| ctlRoom | 15091 | 4 | — | 0190-sliders.js |
| withoutRoom | 15096 | 5 | — | 0190-sliders.js |
| gifRoom | 15102 | 5 | — | 0190-sliders.js |
| niceStep | 15107 | 6 | — | 0190-sliders.js |
| fmt | 15114 | 7 | — | 0190-sliders.js |
| gridValues | 15123 | 8 | — | 0190-sliders.js |
| viewOk | 15132 | 4 | — | 0190-sliders.js |
| draw | 15136 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15247 | 27 | — | 0190-sliders.js |
| shortValue | 15276 | 10 | — | 0190-sliders.js |
| zoom | 15286 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15317 | 134 | — | 0190-sliders.js |
| showPoint | 15451 | 22 | — | 0190-sliders.js |
| setItems | 15474 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15506 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15554 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15555 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15560 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15576 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15580 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15581 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15596 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15625 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15635 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15660 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15721 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15726 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15727 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15733 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15744 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15755 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15765 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15791 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15809 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15833 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15845 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15854 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15857 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15859 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15867 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15887 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15910 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15920 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15934 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15960 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15962 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15968 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15991 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15993 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16013 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16036 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16042 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16049 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16071 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16102 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16108 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16118 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16150 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16170 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16172 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16182 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16200 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16208 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16215 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16232 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16244 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16257 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16259 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16264 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16270 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16271 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16273 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16274 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16281 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16291 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16299 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16351 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16356 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16364 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16379 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16411 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16480 | 65 | — | 0230-area.js |
| syncAreaBox | 16546 | 8 | — | 0230-area.js |
| setAreaOpen | 16556 | 11 | — | 0230-area.js |
| revToggled | 16569 | 11 | — | 0230-area.js |
| revFailed | 16588 | 6 | — | 0230-area.js |
| revLit | 16594 | 1 | — | 0230-area.js |
| revTo3d | 16595 | 25 | — | 0230-area.js |
| revHint | 16622 | 13 | — | 0230-area.js |
| revReady | 16637 | 7 | — | 0230-area.js |
| buildShapes | 16648 | 27 | — | 0230-area.js |
| buildShapes2d | 16675 | 1 | — | 0230-area.js |
| drawShape2d | 16678 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16690 | 23 | — | 0230-area.js |
| areaG | 16713 | 1 | — | 0230-area.js |
| areaTyped | 16717 | 1 | — | 0230-area.js |
| areaPairChanged | 16718 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16790 | 16 | — | 0230-area.js |
| findCrossings | 16810 | 44 | — | 0230-area.js |
| crossingsOver | 16857 | 12 | — | 0230-area.js |
| niceNumber | 16871 | 14 | — | 0230-area.js |
| short | 16885 | 1 | — | 0230-area.js |
| splitRoots | 16887 | 8 | — | 0230-area.js |
| computeArea | 16898 | 12 | — | 0230-area.js |
| areaNotDrawn | 16911 | 10 | — | 0230-area.js |
| areaKey | 16922 | 4 | — | 0230-area.js |
| showAreaMode | 16926 | 7 | — | 0230-area.js |
| setAreaMode | 16933 | 11 | — | 0230-area.js |
| revealArea | 16945 | 9 | — | 0230-area.js |
| computeAreaOnly | 16955 | 95 | — | 0230-area.js |
| seriesY | 17052 | 11 | — | 0230-area.js |
| drawArea | 17063 | 88 | — | 0230-area.js |
| fmtK | 17152 | 5 | — | 0230-area.js |
| revState | 17158 | 4 | — | 0230-area.js |
| revUndoable | 17162 | 12 | — | 0230-area.js |
| revRestore | 17174 | 7 | — | 0230-area.js |
| revOpen | 17182 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17201 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17202 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17204 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17209 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17221 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17224 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17237 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17252 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17301 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17308 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17315 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17326 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17349 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17370 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17384 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17394 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17398 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17453 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17455 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17601 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17628 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17719 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17865 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17897 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17910 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17926 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17927 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17929 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17941 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17954 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17961 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17965 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17976 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18182 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18199 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18365 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18383 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18386 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18410 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18430 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18437 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18462 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18475 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18541 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18654 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18689 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18702 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18732 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18754 | 1 | — | 0260-volume.js |
| shapeTo3d | 18756 | 7 | — | 0260-volume.js |
| buildVolume3d | 18763 | 146 | — | 0260-volume.js |
| volumeAuto | 18911 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18923 | 7 | — | 0260-volume.js |
| drawSphere | 18932 | 26 | — | 0260-volume.js |
| clearVolume | 18959 | 8 | — | 0260-volume.js |
| setVolumeShade | 18969 | 15 | — | 0260-volume.js |
| solidNow | 18992 | 7 | — | 0260-volume.js |
| showSolidValues | 18999 | 17 | — | 0260-volume.js |
| solidRefresh | 19017 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19022 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19029 | 30 | — | 0260-volume.js |
| volumeSetup | 19060 | 10 | — | 0260-volume.js |
| realRegion | 19080 | 10 | — | 0260-volume.js |
| findRealRegion | 19090 | 58 | — | 0260-volume.js |
| signChanges | 19149 | 9 | — | 0260-volume.js |
| polar | 19158 | 1 | — | 0260-volume.js |
| regionExpr | 19161 | 6 | — | 0260-volume.js |
| regionNumeric | 19169 | 10 | — | 0260-volume.js |
| regionDigits | 19180 | 1 | — | 0260-volume.js |
| regionExact | 19186 | 1 | — | 0260-volume.js |
| regionIntegral | 19189 | 8 | — | 0260-volume.js |
| aboutValue | 19198 | 1 | — | 0260-volume.js |
| computeVolume | 19201 | 32 | — | 0260-volume.js |
| encOffer | 19236 | 9 | — | 0260-volume.js |
| computeSurface | 19247 | 71 | — | 0260-volume.js |
| encD | 19341 | 1 | — | 0260-volume.js |
| encGrid | 19343 | 5 | — | 0260-volume.js |
| encParts | 19349 | 22 | — | 0260-volume.js |
| encEdge | 19373 | 14 | — | 0260-volume.js |
| nearSimples | 19388 | 12 | — | 0260-volume.js |
| nearSimple | 19400 | 1 | — | 0260-volume.js |
| shiftSq | 19402 | 1 | — | 0260-volume.js |
| encValues | 19404 | 1 | — | 0260-volume.js |
| encRound | 19406 | 39 | — | 0260-volume.js |
| encRect | 19447 | 33 | — | 0260-volume.js |
| encSum | 19482 | 28 | — | 0260-volume.js |
| encNumeric | 19512 | 6 | — | 0260-volume.js |
| encText | 19519 | 12 | — | 0260-volume.js |
| encExpr | 19533 | 13 | — | 0260-volume.js |
| encIntegral | 19548 | 20 | — | 0260-volume.js |
| encRegion | 19571 | 34 | — | 0260-volume.js |
| computeEnclosed | 19606 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19696 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19697 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19710 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19722 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19743 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19745 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19845 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19918 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19935 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19935 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19937 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19945 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19960 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19968 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19974 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20009 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20019 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20031 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20115 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20121 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20130 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20209 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20211 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20220 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20245 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20276 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20342 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20362 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20375 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20386 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20387 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20393 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20451 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20452 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20452 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20453 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20454 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20455 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20456 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20493 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20507 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20508 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20514 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20538 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20547 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20582 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20589 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20592 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20599 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20617 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20624 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20652 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20659 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20664 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20665 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20855 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20868 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20918 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20926 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20942 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20976 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20994 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20995 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21002 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21008 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21020 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21025 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21040 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21059 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21080 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21130 | 10 | — | 0290-3d-plot-1.js |
| labText | 21141 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21144 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21145 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21156 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21171 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21176 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21195 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21210 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21239 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21241 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21243 | 1 | — | 0290-3d-plot-1.js |
| digits | 21245 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21255 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21259 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21266 | 29 | — | 0290-3d-plot-1.js |
| digText | 21296 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21305 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21307 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21309 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21313 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21325 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21405 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21414 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21430 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21437 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21610 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21637 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21666 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21687 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21699 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21712 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21725 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21783 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21786 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21815 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21893 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21924 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21965 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22010 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22017 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22023 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22032 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22037 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22043 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22044 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22045 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22049 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22050 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22051 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22059 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22111 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22135 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22192 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22222 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22255 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22279 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22286 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22345 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22352 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22563 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22582 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22625 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22628 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22629 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22631 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22635 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22641 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22756 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22805 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22825 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22960 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22973 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23030 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23151 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23316 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23359 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23560 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23581 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23583 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23594 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23613 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23644 | 1 | — | 0310-3d-plot-3.js |
| pp | 23646 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23649 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23656 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23666 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23673 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23711 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23751 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23759 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23766 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23796 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23798 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23805 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23822 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23836 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23911 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24026 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24096 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24125 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24178 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24203 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24262 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24274 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24526 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24530 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25317 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25330 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25351 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25382 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25602 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25603 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25605 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25614 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25615 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25617 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25620 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25621 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25627 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25638 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25639 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25652 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25685 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25699 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25719 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25742 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25766 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25786 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25803 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25808 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25814 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25828 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25829 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25846 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25872 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25883 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25907 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25920 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25947 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26490 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26496 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26498 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26517 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26575 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26579 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26585 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26593 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26606 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26811 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26873 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26876 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26879 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26880 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26881 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26907 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26914 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26926 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26935 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26955 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26978 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26984 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26988 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27007 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27045 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27089 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27123 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27125 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27126 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27132 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27134 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27146 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27159 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27171 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27182 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27201 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27214 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27236 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27243 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27255 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27260 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27305 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27333 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27348 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27396 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27619 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27644 | 14 | — | 0380-user-definitions.js |
| noteNames | 27659 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27678 | 8 | — | 0380-user-definitions.js |
| noArgument | 27687 | 1 | — | 0380-user-definitions.js |
| savedForm | 27689 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27694 | 30 | — | 0380-user-definitions.js |
| renameDef | 27728 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27739 | 5 | — | 0380-user-definitions.js |
| defsNow | 27745 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27751 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27767 | 1 | — | 0380-user-definitions.js |
| openDefs | 27768 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27923 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27931 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27950 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27978 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27988 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27989 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27998 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28009 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28019 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28063 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28084 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28096 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28109 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28122 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28123 | 28 | — | 0400-history-search-selection.js |
| selKey | 28156 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28157 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28181 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28206 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28214 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28243 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28251 | 12 | — | 0400-history-search-selection.js |
| selMore | 28263 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28336 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28341 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28353 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28354 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28370 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28379 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28409 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28423 | 7 | — | 0410-memory-keys.js |
| showMemory | 28430 | 10 | — | 0410-memory-keys.js |
| memOp | 28446 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28465 | 1 | — | 0410-memory-keys.js |
| memRecall | 28474 | 3 | — | 0410-memory-keys.js |
| memAdd | 28479 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28549 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28555 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28572 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28577 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28594 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28604 | 5 | — | 0420-what-is-new.js |
| CARDS | 28611 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28619 | 5 | — | 0420-what-is-new.js |
| closeNews | 28626 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28627 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28671 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28694 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28695 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28698 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28709 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28711 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28740 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28750 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28755 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28764 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28814 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28816 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28832 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28842 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28852 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28860 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28862 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28883 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28905 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28923 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28932 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28949 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28952 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28958 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28967 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28977 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28988 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29013 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29017 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29024 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29045 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29046 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29060 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29066 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29072 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29087 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29191 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29198 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29226 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29232 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29241 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29248 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29255 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29257 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29263 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29268 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29273 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29274 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29275 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29284 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29289 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29300 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29307 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29331 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29334 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29351 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29382 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29389 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29392 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29395 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29399 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29410 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29429 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29651 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29669 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29671 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29679 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29683 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29690 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29699 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29706 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29713 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29741 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29742 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29746 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29758 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29772 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29834 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29867 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29954 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29967 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30004 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30006 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30008 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30011 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30018 | 1 | — | 0440-everyday-calculations.js |
| grown | 30021 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30023 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30102 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30104 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30143 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30152 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30153 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30155 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30155 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30157 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30159 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30162 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30166 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30166 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30168 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30169 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30170 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30172 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30174 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30187 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30191 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30192 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30196 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30255 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30265 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30275 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30373 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30447 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30496 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30573 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30617 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30627 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30687 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30694 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30696 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30717 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30718 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30720 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30723 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30724 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30770 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30785 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30789 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30795 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30801 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30848 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30864 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30866 | 5 | — | 0460-statistics-1.js |
| statNum | 30872 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30887 | 5 | — | 0460-statistics-1.js |
| statVal | 30896 | 4 | — | 0460-statistics-1.js |
| statPlain | 30908 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30919 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30931 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30943 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30956 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30963 | 4 | — | 0460-statistics-1.js |
| statMedian | 30973 | 1 | — | 0460-statistics-1.js |
| statSum | 30977 | 5 | — | 0460-statistics-1.js |
| statOne | 30983 | 17 | — | 0460-statistics-1.js |
| allSame | 31003 | 1 | — | 0460-statistics-1.js |
| statLine | 31006 | 17 | — | 0460-statistics-1.js |
| statR2 | 31025 | 10 | — | 0460-statistics-1.js |
| statModels | 31036 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31156 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31170 | 1 | — | 0460-statistics-1.js |
| notePut | 31171 | 1 | — | 0460-statistics-1.js |
| noteSum | 31172 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31173 | 21 | — | 0460-statistics-1.js |
| slipKey | 31222 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31224 | 155 | — | 0460-statistics-1.js |
| importDecode | 31394 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31412 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31433 | 7 | — | 0460-statistics-1.js |
| importParse | 31441 | 33 | — | 0460-statistics-1.js |
| importFailText | 31474 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31485 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31500 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31576 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31600 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31606 | 2 | — | 0460-statistics-1.js |
| noteWord | 31610 | 1 | — | 0460-statistics-1.js |
| noteUses | 31612 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31626 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32320 | 9 | — | 0470-statistics-2.js |
| DISTS | 32330 | 7 | — | 0470-statistics-2.js |
| distCheck | 32339 | 7 | — | 0470-statistics-2.js |
| distPdf | 32347 | 14 | — | 0470-statistics-2.js |
| distMoments | 32382 | 7 | — | 0470-statistics-2.js |
| distRange | 32389 | 8 | — | 0470-statistics-2.js |
| distExpr | 32403 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32420 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32463 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32491 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32507 | 8 | — | 0470-statistics-2.js |
| tickNum | 32515 | 1 | — | 0470-statistics-2.js |
| binStep | 32519 | 10 | — | 0470-statistics-2.js |
| statPoly | 32530 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32551 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32553 | 1 | — | 0470-statistics-2.js |
| statsNow | 32559 | 1 | — | 0470-statistics-2.js |
| statsWith | 32566 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32578 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32601 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32615 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33365 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33369 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33370 | 1 | — | 0470-statistics-2.js |
| unitKind | 33381 | 1 | — | 0470-statistics-2.js |
| convUnits | 33384 | 1 | — | 0470-statistics-2.js |
| unitShort | 33386 | 1 | — | 0470-statistics-2.js |
| unitName | 33388 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33390 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33391 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33393 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33395 | 4 | — | 0470-statistics-2.js |
| plainText | 33405 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33407 | 6 | — | 0470-statistics-2.js |
| currencySign | 33414 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33419 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33421 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33424 | 1 | — | 0470-statistics-2.js |
| unitParts | 33426 | 12 | — | 0470-statistics-2.js |
| unitFind | 33439 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33453 | 33 | — | 0470-statistics-2.js |
| openConverter | 33488 | 5 | — | 0470-statistics-2.js |
| convertPane | 33500 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33507 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33961 | 1 | — | 0480-tools-1.js |
| toolMatches | 33962 | 6 | — | 0480-tools-1.js |
| toolTexts | 33973 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33986 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33995 | 4 | — | 0480-tools-1.js |
| toolMoment | 34004 | 1 | — | 0480-tools-1.js |
| toolCopy | 34005 | 1 | — | 0480-tools-1.js |
| toolKeep | 34006 | 1 | — | 0480-tools-1.js |
| toolMemo | 34008 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34009 | 1 | — | 0480-tools-1.js |
| itApi | 34010 | 8 | — | 0480-tools-1.js |
| loadCAD | 34019 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34025 | 4 | — | 0480-tools-1.js |
| cadApi | 34029 | 12 | — | 0480-tools-1.js |
| openCAD | 34041 | 4 | — | 0480-tools-1.js |
| pickCad | 34047 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34072 | 8 | — | 0480-tools-1.js |
| cadArrived | 34080 | 26 | — | 0480-tools-1.js |
| loadAR | 34107 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34110 | 4 | — | 0480-tools-1.js |
| arApi | 34116 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34123 | 3 | — | 0480-tools-1.js |
| loadTech | 34129 | 4 | — | 0480-tools-1.js |
| jsonOf | 34133 | 1 | — | 0480-tools-1.js |
| techApi | 34134 | 23 | — | 0480-tools-1.js |
| openTech | 34157 | 3 | — | 0480-tools-1.js |
| openToolLine | 34161 | 1 | — | 0480-tools-1.js |
| itKindOf | 34166 | 17 | — | 0480-tools-1.js |
| itWork | 34183 | 4 | — | 0480-tools-1.js |
| itPreview | 34188 | 8 | — | 0480-tools-1.js |
| itCommit | 34197 | 13 | — | 0480-tools-1.js |
| updateItBand | 34213 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34229 | 3 | — | 0480-tools-1.js |
| useTool | 34232 | 11 | — | 0480-tools-1.js |
| toolRow | 34243 | 5 | — | 0480-tools-1.js |
| openTools | 34248 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34314 | 2 | — | 0480-tools-1.js |
| PV | 34317 | 23 | — | 0480-tools-1.js |
| PHYS | 34342 | 146 | — | 0480-tools-1.js |
| sigDigits | 34489 | 8 | — | 0480-tools-1.js |
| sigRound | 34501 | 16 | — | 0480-tools-1.js |
| unitShow | 34518 | 1 | — | 0480-tools-1.js |
| supNum | 34519 | 1 | — | 0480-tools-1.js |
| unitDim | 34522 | 8 | — | 0480-tools-1.js |
| closedExpr | 34533 | 1 | — | 0480-tools-1.js |
| physValue | 34534 | 16 | — | 0480-tools-1.js |
| physParse | 34551 | 6 | — | 0480-tools-1.js |
| physAsk | 34570 | 1 | — | 0480-tools-1.js |
| physGate | 34572 | 21 | — | 0480-tools-1.js |
| physSolve | 34593 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34645 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34842 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34843 | 1 | — | 0480-tools-1.js |
| prRng | 34846 | 5 | — | 0480-tools-1.js |
| prGcd | 34851 | 1 | — | 0480-tools-1.js |
| prQ | 34852 | 1 | — | 0480-tools-1.js |
| prQtext | 34853 | 1 | — | 0480-tools-1.js |
| prPoly | 34856 | 9 | — | 0480-tools-1.js |
| prMake | 34866 | 75 | — | 0480-tools-1.js |
| prSteps | 34942 | 1 | — | 0480-tools-1.js |
| prAsk | 34943 | 6 | — | 0480-tools-1.js |
| prAnswer | 34950 | 8 | — | 0480-tools-1.js |
| prParts | 34959 | 7 | — | 0480-tools-1.js |
| prJudge | 34967 | 23 | — | 0480-tools-1.js |
| prHint | 34991 | 11 | — | 0480-tools-1.js |
| prRedo | 35002 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35003 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35004 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35008 | 2 | — | 0480-tools-1.js |
| prIsIT | 35010 | 1 | — | 0480-tools-1.js |
| prSub | 35011 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35012 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35013 | 76 | — | 0480-tools-1.js |
| prAskIT | 35089 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35115 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35127 | 18 | — | 0480-tools-1.js |
| prHintIT | 35146 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35174 | 32 | — | 0480-tools-1.js |
| itGoName | 35322 | 6 | — | 0490-tools-2.js |
| itGo | 35328 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35333 | 23 | — | 0490-tools-2.js |
| openITIndex | 35356 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35370 | 13 | — | 0490-tools-2.js |
| prPrint | 35383 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35393 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35503 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35587 | 1 | — | 0490-tools-2.js |
| cardOf | 35596 | 1 | — | 0490-tools-2.js |
| levelName | 35597 | 1 | — | 0490-tools-2.js |
| openLearn | 35598 | 30 | — | 0490-tools-2.js |
| cardGraph | 35629 | 37 | — | 0490-tools-2.js |
| cardExample | 35670 | 18 | — | 0490-tools-2.js |
| cardSection | 35688 | 1 | — | 0490-tools-2.js |
| symLearned | 35705 | 1 | — | 0490-tools-2.js |
| symDictInto | 35706 | 25 | — | 0490-tools-2.js |
| symExample | 35735 | 7 | — | 0490-tools-2.js |
| symSlider | 35743 | 28 | — | 0490-tools-2.js |
| openSymCard | 35772 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35799 | 33 | — | 0490-tools-2.js |
| openCard | 35833 | 34 | — | 0490-tools-2.js |
| autoArgs | 35868 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35869 | 27 | — | 0490-tools-2.js |
| keyWhere | 35900 | 8 | — | 0490-tools-2.js |
| howShown | 35908 | 1 | — | 0490-tools-2.js |
| howGo | 35909 | 1 | — | 0490-tools-2.js |
| howRow | 35910 | 9 | — | 0490-tools-2.js |
| cardForLine | 35920 | 24 | — | 0490-tools-2.js |
| cardKeys | 35945 | 1 | — | 0490-tools-2.js |
| cardHow | 35950 | 7 | — | 0490-tools-2.js |
| lsE | 35958 | 1 | — | 0490-tools-2.js |
| lsS | 35959 | 1 | — | 0490-tools-2.js |
| ownText | 35961 | 1 | — | 0490-tools-2.js |
| lessonFill | 35972 | 10 | — | 0490-tools-2.js |
| prHow | 35984 | 1 | — | 0490-tools-2.js |
| unitSheet | 35987 | 10 | — | 0490-tools-2.js |
| newestLine | 36000 | 1 | — | 0490-tools-2.js |
| openToolId | 36001 | 1 | — | 0490-tools-2.js |
| open3dTry | 36002 | 7 | — | 0490-tools-2.js |
| needLine | 36009 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36010 | 36 | — | 0490-tools-2.js |
| openAppCard | 36046 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36065 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36070 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36078 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36090 | 8 | — | 0500-lists.js |
| openLists | 36098 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36122 | 2 | — | 0510-result-actions.js |
| copyActs | 36124 | 1 | — | 0510-result-actions.js |
| valueSheet | 36125 | 6 | — | 0510-result-actions.js |
| resultSheet | 36139 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36152 | 7 | — | 0510-result-actions.js |
| keepResult | 36167 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36177 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36350 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36558 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36601 | 1 | — | 0520-settings.js |
| updateChips | 36602 | 12 | — | 0520-settings.js |
| fitBar | 36622 | 6 | — | 0520-settings.js |
| fitEntry | 36647 | 27 | — | 0520-settings.js |
| fieldInSight | 36676 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36686 | 10 | — | 0520-settings.js |
| precisionOther | 36697 | 6 | — | 0520-settings.js |
| cycle | 36703 | 7 | — | 0520-settings.js |
| quickNow | 36714 | 1 | — | 0520-settings.js |
| quickSheet | 36715 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36737 | 6 | — | 0520-settings.js |
| saveSettings | 36748 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36766 | 5 | — | 0530-about.js |
| shareApp | 36772 | 6 | — | 0530-about.js |
| sendFeedback | 36780 | 9 | — | 0530-about.js |
| openAbout | 36789 | 51 | — | 0530-about.js |
| loadLicenses | 36841 | 10 | — | 0530-about.js |
| openLicenses | 36851 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36880 | 1 | — | 0540-pro.js |
| proPrompt | 36886 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36923 | 5 | — | 0540-pro.js |
| openTerms | 36931 | 1 | — | 0540-pro.js |
| cautionLine | 36937 | 4 | — | 0540-pro.js |
| joinSentences | 36942 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36947 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36959 | 1 | — | 0540-pro.js |
| PRO_LINE | 36961 | 24 | — | 0540-pro.js |
| PRO_INFO | 36986 | 32 | — | 0540-pro.js |
| proFeatures | 37022 | 7 | — | 0540-pro.js |
| proIco | 37052 | 6 | — | 0540-pro.js |
| freeFeatures | 37059 | 6 | — | 0540-pro.js |
| openPro | 37065 | 7 | — | 0540-pro.js |
| proStrip | 37076 | 18 | — | 0540-pro.js |
| fillPro | 37094 | 78 | — | 0540-pro.js |
| buyPro | 37172 | 4 | — | 0540-pro.js |
| restorePro | 37176 | 5 | — | 0540-pro.js |
| proChanged | 37182 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37198 | 30 | — | 0550-export.js |
| plainNumber | 37233 | 4 | — | 0550-export.js |
| clearHistImport | 37245 | 4 | histImport | 0550-export.js |
| importHistory | 37249 | 6 | histImport | 0550-export.js |
| csvContext | 37270 | 6 | — | 0550-export.js |
| readContext | 37276 | 13 | — | 0550-export.js |
| mapSnapshot | 37289 | 1 | — | 0550-export.js |
| fitFormOk | 37294 | 1 | — | 0550-export.js |
| histArith | 37295 | 1 | — | 0550-export.js |
| histValueOk | 37296 | 1 | — | 0550-export.js |
| saysExact | 37299 | 1 | — | 0550-export.js |
| keptValueOk | 37300 | 1 | — | 0550-export.js |
| histDec | 37308 | 1 | — | 0550-export.js |
| histKindCell | 37316 | 1 | — | 0550-export.js |
| histValueCell | 37324 | 1 | — | 0550-export.js |
| histSolFits | 37327 | 9 | — | 0550-export.js |
| histValueFits | 37339 | 21 | — | 0550-export.js |
| histToolFromFile | 37364 | 15 | — | 0550-export.js |
| exprForm | 37383 | 1 | — | 0550-export.js |
| histKeyExpr | 37384 | 1 | — | 0550-export.js |
| histFromComma | 37386 | 7 | — | 0550-export.js |
| histFromFile | 37397 | 6 | — | 0550-export.js |
| histExprFromFile | 37406 | 4 | — | 0550-export.js |
| histMinute | 37412 | 1 | — | 0550-export.js |
| histFileSame | 37425 | 23 | — | 0550-export.js |
| histAnswerKey | 37451 | 6 | — | 0550-export.js |
| histSameLine | 37460 | 2 | — | 0550-export.js |
| renumberRead | 37466 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37481 | 6 | — | 0550-export.js |
| parseHistoryFile | 37488 | 94 | — | 0550-export.js |
| histCsvKey | 37607 | 1 | — | 0550-export.js |
| readHistoryFile | 37616 | 85 | histPinned | 0550-export.js |
| historyFileText | 37705 | 1 | — | 0550-export.js |
| exportHistory | 37708 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37739 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37744 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37752 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37762 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37768 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37777 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37795 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37825 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37848 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37855 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37892 | 7 | — | 0570-back-pause.js |
| resetKeys | 37903 | 5 | — | 0570-back-pause.js |
| resetSheet | 37908 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37933 | 12 | — | 0570-back-pause.js |
| undoReady | 37947 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37951 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37953 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37956 | 7 | — | 0570-back-pause.js |
| resetAll | 37963 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37993 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38002 | 23 | — | 0570-back-pause.js |
| defsOf | 38025 | 1 | — | 0570-back-pause.js |
| namesGone | 38027 | 10 | — | 0570-back-pause.js |
| putBackLater | 38040 | 7 | — | 0570-back-pause.js |
| lostSheet | 38049 | 10 | — | 0570-back-pause.js |
| resetUndo | 38059 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38120 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38129 | 4 | — | 0570-back-pause.js |
| plainObj | 38133 | 1 | — | 0570-back-pause.js |
| keptInner | 38135 | 1 | — | 0570-back-pause.js |
| nameOk | 38137 | 1 | — | 0570-back-pause.js |
| textOk | 38138 | 1 | — | 0570-back-pause.js |
| defVarOk | 38139 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38140 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38143 | 2 | — | 0570-back-pause.js |
| backupValue | 38146 | 57 | — | 0570-back-pause.js |
| backupCheck | 38206 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38255 | 4 | — | 0570-back-pause.js |
| utf8Size | 38280 | 10 | — | 0570-back-pause.js |
| megabytes | 38290 | 1 | — | 0570-back-pause.js |
| groupedInt | 38291 | 1 | — | 0570-back-pause.js |
| backupOver | 38293 | 35 | — | 0570-back-pause.js |
| backupData | 38329 | 24 | — | 0570-back-pause.js |
| backupExport | 38353 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38390 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38404 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38422 | 13 | — | 0570-back-pause.js |
| backupArrived | 38436 | 7 | — | 0570-back-pause.js |
| backupSheet | 38444 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38474 | 1 | — | 0570-back-pause.js |
| defineEach | 38476 | 13 | — | 0570-back-pause.js |
| backupApply | 38489 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38540 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38541 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38574 | 3 | — | 0580-boot.js |
| activeSkin | 38577 | 1 | — | 0580-boot.js |
| skinFace | 38579 | 6 | — | 0580-boot.js |
| openSettingAt | 38586 | 8 | — | 0580-boot.js |
| openThemes | 38595 | 5 | — | 0580-boot.js |
| closeSkinTip | 38605 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38606 | 21 | skinTip | 0580-boot.js |
| tellBars | 38630 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38640 | 7 | — | 0580-boot.js |
| addKeyHint | 38648 | 4 | — | 0580-boot.js |
| syncKeyHints | 38652 | 6 | — | 0580-boot.js |
| fitKeyHints | 38660 | 13 | — | 0580-boot.js |
| applyTheme | 38674 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38705 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38730 | 19 | — | 0580-boot.js |
| chooseLanguage | 38752 | 5 | — | 0580-boot.js |
| langAutoLabel | 38758 | 5 | — | 0580-boot.js |
| langAutoNote | 38763 | 1 | — | 0580-boot.js |
| setLanguage | 38764 | 25 | — | 0580-boot.js |
| boot | 38813 | 29 | — | 0580-boot.js |
| startupMark | 38847 | 8 | — | 0580-boot.js |
| startEngine | 38855 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
