# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,328、ページの関数の一番上の関数 1,730、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24224 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32241 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31268 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25640 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5497 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23968 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32997 | 230 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27082 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29083 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14326 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35767 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17676 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26295 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23053 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9376 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34071 | 189 | tools | 0480-tools-1.js |
| build3d | 20361 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22046 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21131 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17899 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22845 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11794 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30868 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27451 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17155 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 33810 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17419 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18463 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4934 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15029 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11963 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1812 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2807 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29317 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11118 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1819 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2312 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27632 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8492 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2774 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27745 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31141 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1816 | 56 | 2 | keepLine, releaseKept |
| histSel | 1794 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1821 | 8 | 2 | liveCell, liveCellOff |
| page | 2103 | 7 | 2 | setPage, settingsChanged |
| sugData | 13068 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1796 | 5 | 2 | memAdd, memOp |
| backupTip | 37955 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1794 | 4 | 2 | closeNews, showNews |
| fromBand | 1822 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5426 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5426 | 3 | 2 | commit, commitWork |
| skinTip | 38020 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1794 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1821 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1892 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1820 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5426 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12452 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13068 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36658 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 920 | 44 | 1 | applyNumFmt |
| commaMode | 920 | 33 | 1 | applyNumFmt |
| engineReady | 3516 | 11 | 1 | startEngine |
| ansNos | 1652 | 10 | 1 | setAnsNos |
| PRO | 1197 | 6 | 1 | proChanged |
| keysFolded | 2356 | 6 | 1 | foldKeys |
| rpnKeys | 2267 | 5 | 1 | buildKeypad |
| dualKeys | 2312 | 5 | 1 | applyDualKeys |
| histTouching | 1835 | 4 | 1 | histTouchEnd |
| digitsSeen | 28509 | 4 | 1 | digitsMark |
| histReveal | 1825 | 3 | 1 | revealHistLine |
| pinch | 1952 | 3 | 1 | bindPinch |
| engineName | 36172 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1820 | 2 | 1 | showPreview |
| progEl | 2484 | 2 | 1 | progBand |
| rpnEl | 2684 | 2 | 1 | rpnPaint |
| previewTimer | 3516 | 2 | 1 | exprChanged |
| busyTimer | 5426 | 2 | 1 | commitWork |
| flashTimer | 5790 | 2 | 1 | flashRecorded |
| iRad | 15435 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 902 | 4 | — | 0050-number-format.js |
| localeFormat | 909 | 11 | — | 0050-number-format.js |
| groupLike | 927 | 14 | — | 0050-number-format.js |
| applyNumFmt | 942 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 974 | 14 | — | 0050-number-format.js |
| isDigit | 988 | 1 | — | 0050-number-format.js |
| ungroupDots | 994 | 5 | — | 0050-number-format.js |
| unApart | 1002 | 1 | — | 0050-number-format.js |
| toInternal | 1003 | 12 | — | 0050-number-format.js |
| basedPoint | 1016 | 1 | — | 0050-number-format.js |
| toDisplay | 1021 | 1 | — | 0050-number-format.js |
| answerDisplay | 1023 | 1 | — | 0050-number-format.js |
| withSigns | 1024 | 7 | — | 0050-number-format.js |
| displayed | 1031 | 8 | — | 0050-number-format.js |
| mathSource | 1056 | 13 | — | 0050-number-format.js |
| commaMath | 1070 | 17 | — | 0050-number-format.js |
| decSign | 1088 | 1 | — | 0050-number-format.js |
| digitSpaces | 1100 | 27 | — | 0050-number-format.js |
| groupedRun | 1130 | 11 | — | 0050-number-format.js |
| barsProblem | 1144 | 5 | — | 0050-number-format.js |
| formatProblem | 1150 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1198 | 8 | — | 0060-pro.js |
| proOffered | 1206 | 1 | — | 0060-pro.js |
| hasPro | 1207 | 1 | — | 0060-pro.js |
| proGate | 1278 | 6 | — | 0060-pro.js |
| maxPrecision | 1284 | 1 | — | 0060-pro.js |
| try3dLeft | 1294 | 4 | — | 0060-pro.js |
| can3d | 1298 | 1 | — | 0060-pro.js |
| may3d | 1300 | 1 | — | 0060-pro.js |
| open3dOk | 1302 | 6 | — | 0060-pro.js |
| startTry3d | 1308 | 6 | — | 0060-pro.js |
| endTry3d | 1315 | 7 | — | 0060-pro.js |
| showTry3d | 1322 | 1 | — | 0060-pro.js |
| trycadLeft | 1327 | 1 | — | 0060-pro.js |
| trycadMark | 1331 | 1 | — | 0060-pro.js |
| trycadWasOn | 1332 | 1 | — | 0060-pro.js |
| cadOk | 1333 | 12 | — | 0060-pro.js |
| endTrycad | 1345 | 6 | — | 0060-pro.js |
| left3d | 1353 | 6 | — | 0060-pro.js |
| reviewApi | 1383 | 4 | — | 0060-pro.js |
| reviewRec | 1387 | 1 | — | 0060-pro.js |
| installTime | 1395 | 6 | — | 0060-pro.js |
| reviewWhy | 1402 | 22 | — | 0060-pro.js |
| reviewMoment | 1425 | 6 | — | 0060-pro.js |
| askReview | 1431 | 6 | — | 0060-pro.js |
| reviewNote | 1437 | 1 | — | 0060-pro.js |
| noteUse | 1443 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1448 | 9 | — | 0060-pro.js |
| reviewDone | 1458 | 7 | — | 0060-pro.js |
| decimalsOnly | 1472 | 1 | — | 0060-pro.js |
| optsFor | 1473 | 4 | — | 0060-pro.js |
| addNotes | 1480 | 4 | — | 0060-pro.js |
| exactBeside | 1487 | 4 | — | 0060-pro.js |
| plainerForms | 1491 | 18 | — | 0060-pro.js |
| engineOpts | 1509 | 7 | — | 0060-pro.js |
| timeLimit | 1539 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1557 | 14 | — | 0070-history.js |
| histLineCheck | 1599 | 16 | — | 0070-history.js |
| validAnsNo | 1615 | 1 | — | 0070-history.js |
| histNoOf | 1633 | 1 | — | 0070-history.js |
| numberLines | 1636 | 6 | histNo | 0070-history.js |
| ansSkip | 1651 | 1 | — | 0070-history.js |
| setAnsNos | 1660 | 4 | ansNos | 0070-history.js |
| ansOf | 1666 | 13 | — | 0070-history.js |
| ansFollowHistory | 1681 | 9 | — | 0070-history.js |
| ansOfNow | 1691 | 7 | — | 0070-history.js |
| keepAsAns | 1700 | 15 | — | 0070-history.js |
| ansAgain | 1715 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1738 | 6 | — | 0070-history.js |
| ansNowAt | 1745 | 6 | — | 0070-history.js |
| toAsk | 1766 | 1 | — | 0070-history.js |
| askUses | 1767 | 16 | — | 0070-history.js |
| saveHistoryNow | 1784 | 1 | — | 0070-history.js |
| trimHistory | 1787 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1846 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1852 | 1 | — | 0080-elements-1.js |
| histUser | 1853 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1854 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1880 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1895 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1906 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1928 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1934 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1953 | 1 | — | 0080-elements-1.js |
| pinchApply | 1956 | 9 | — | 0080-elements-1.js |
| freezeLong | 1969 | 9 | — | 0080-elements-1.js |
| thawLong | 1978 | 1 | — | 0080-elements-1.js |
| bindPinch | 1979 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2089 | 1 | — | 0080-elements-1.js |
| makeKey | 2128 | 46 | — | 0080-elements-1.js |
| bindPress | 2177 | 25 | — | 0080-elements-1.js |
| openVarPop | 2205 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2217 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2223 | 1 | — | 0080-elements-1.js |
| symPage | 2227 | 23 | — | 0080-elements-1.js |
| symFields | 2251 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2268 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2314 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2337 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2338 | 12 | — | 0080-elements-1.js |
| foldKeys | 2357 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2373 | 35 | — | 0080-elements-1.js |
| setPage | 2408 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2421 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2434 | 9 | — | 0080-elements-1.js |
| progOn | 2454 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2455 | 4 | — | 0080-elements-1.js |
| progType | 2460 | 7 | — | 0080-elements-1.js |
| progInt | 2468 | 5 | — | 0080-elements-1.js |
| progParts | 2473 | 11 | — | 0080-elements-1.js |
| progBand | 2485 | 10 | progEl | 0080-elements-1.js |
| progSave | 2495 | 1 | — | 0080-elements-1.js |
| rpnClean | 2511 | 10 | — | 0080-elements-1.js |
| rpnItem | 2522 | 8 | — | 0080-elements-1.js |
| rpnLine | 2531 | 1 | — | 0080-elements-1.js |
| rpnFill | 2533 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2540 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2547 | 1 | — | 0080-elements-1.js |
| rpnSave | 2549 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2550 | 1 | — | 0080-elements-1.js |
| rpnKey | 2554 | 7 | — | 0080-elements-1.js |
| rpnArg | 2564 | 14 | — | 0080-elements-1.js |
| rpnWork | 2581 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2591 | 1 | — | 0080-elements-1.js |
| rpnTake | 2592 | 16 | — | 0080-elements-1.js |
| rpnOp | 2608 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2633 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2644 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2655 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2661 | 7 | — | 0080-elements-1.js |
| rpnShown | 2672 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2685 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2714 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2717 | 6 | — | 0080-elements-1.js |
| progRefresh | 2724 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2729 | 37 | — | 0080-elements-1.js |
| offerUndo | 2775 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2780 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2798 | 6 | — | 0080-elements-1.js |
| nfOpts | 2808 | 1 | — | 0080-elements-1.js |
| tgt | 2812 | 1 | — | 0080-elements-1.js |
| boxed | 2812 | 1 | — | 0080-elements-1.js |
| targetChanged | 2815 | 1 | — | 0080-elements-1.js |
| boxSelected | 2817 | 1 | — | 0080-elements-1.js |
| insert | 2820 | 34 | — | 0080-elements-1.js |
| naturalKey | 2859 | 17 | — | 0080-elements-1.js |
| naturalMove | 2878 | 11 | — | 0080-elements-1.js |
| mlOn | 2897 | 1 | — | 0080-elements-1.js |
| mlSetup | 2908 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2939 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2941 | 1 | — | 0080-elements-1.js |
| mlFromField | 2945 | 22 | — | 0080-elements-1.js |
| mlPlain | 2967 | 5 | — | 0080-elements-1.js |
| mlChanged | 2974 | 9 | — | 0080-elements-1.js |
| mlText | 2983 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2984 | 2 | — | 0080-elements-1.js |
| mlWords | 2987 | 5 | — | 0080-elements-1.js |
| mlInsert | 2993 | 14 | — | 0080-elements-1.js |
| mlAction | 3008 | 8 | — | 0080-elements-1.js |
| action | 3016 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3106 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3225 | 14 | — | 0080-elements-1.js |
| autosize | 3239 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3261 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3268 | 15 | — | 0080-elements-1.js |
| revealX | 3283 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3306 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3341 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3342 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3376 | 1 | — | 0086-key-modes.js |
| kmParen | 3378 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3384 | 5 | — | 0086-key-modes.js |
| kmBuild | 3389 | 12 | — | 0086-key-modes.js |
| kmTitle | 3401 | 1 | — | 0086-key-modes.js |
| kmChoose | 3402 | 5 | — | 0086-key-modes.js |
| kmSet | 3407 | 4 | — | 0086-key-modes.js |
| kmSync | 3412 | 22 | — | 0086-key-modes.js |
| kmLeave | 3435 | 1 | — | 0086-key-modes.js |
| focusExpr | 3436 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3450 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3469 | 9 | — | 0090-elements-2.js |
| givenExpr | 3485 | 21 | — | 0090-elements-2.js |
| normalizeField | 3506 | 7 | — | 0090-elements-2.js |
| noteField | 3523 | 9 | — | 0090-elements-2.js |
| stepField | 3532 | 13 | — | 0090-elements-2.js |
| syncTyping | 3547 | 1 | — | 0090-elements-2.js |
| exprChanged | 3548 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3569 | 1 | — | 0090-elements-2.js |
| asRead | 3570 | 1 | — | 0090-elements-2.js |
| treeProblem | 3572 | 17 | — | 0090-elements-2.js |
| isOpen | 3590 | 1 | — | 0090-elements-2.js |
| updateMathView | 3594 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3627 | 9 | — | 0090-elements-2.js |
| mathMarks | 3639 | 9 | — | 0090-elements-2.js |
| naturalSource | 3652 | 8 | — | 0090-elements-2.js |
| revealAt | 3660 | 10 | — | 0090-elements-2.js |
| revealIn | 3671 | 5 | — | 0090-elements-2.js |
| inputNotes | 3721 | 70 | — | 0090-elements-2.js |
| withNotes | 3793 | 10 | — | 0090-elements-2.js |
| previewFor | 3805 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3830 | 9 | — | 0090-elements-2.js |
| previewRefs | 3842 | 9 | — | 0090-elements-2.js |
| runPreview | 3851 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3888 | 16 | — | 0090-elements-2.js |
| resultOf | 3906 | 1 | — | 0090-elements-2.js |
| shownText | 3907 | 6 | — | 0090-elements-2.js |
| displayResult | 3913 | 6 | — | 0090-elements-2.js |
| copyResultText | 3921 | 5 | — | 0090-elements-2.js |
| latexOf | 3929 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3963 | 20 | — | 0090-elements-2.js |
| ungroupText | 3985 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3991 | 4 | — | 0090-elements-2.js |
| resultText | 3995 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4006 | 40 | — | 0090-elements-2.js |
| supText | 4059 | 1 | — | 0090-elements-2.js |
| topApprox | 4061 | 13 | — | 0090-elements-2.js |
| resultLines | 4075 | 7 | — | 0090-elements-2.js |
| hasUnits | 4083 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4089 | 7 | — | 0090-elements-2.js |
| numberNodes | 4099 | 41 | — | 0090-elements-2.js |
| plainInto | 4141 | 14 | — | 0090-elements-2.js |
| groupText | 4161 | 14 | — | 0090-elements-2.js |
| mathWords | 4179 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4243 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4274 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4311 | 7 | — | 0090-elements-2.js |
| showResult | 4318 | 20 | — | 0090-elements-2.js |
| showReply | 4338 | 1 | — | 0090-elements-2.js |
| fitLines | 4341 | 33 | — | 0090-elements-2.js |
| isMathWord | 4377 | 1 | — | 0090-elements-2.js |
| mathResult | 4380 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4591 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4592 | 6 | — | 0090-elements-2.js |
| argName | 4678 | 8 | — | 0090-elements-2.js |
| argNames | 4686 | 1 | — | 0090-elements-2.js |
| kindText | 4687 | 7 | — | 0090-elements-2.js |
| localMessage | 4696 | 16 | — | 0090-elements-2.js |
| sayable | 4720 | 1 | — | 0090-elements-2.js |
| POLE | 4721 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4722 | 1 | — | 0090-elements-2.js |
| typedCall | 4724 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4728 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4739 | 1 | — | 0100-giac-1.js |
| casKind | 4743 | 4 | — | 0100-giac-1.js |
| lateReply | 4747 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4749 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4762 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4763 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4773 | 7 | — | 0100-giac-1.js |
| casHint | 4781 | 13 | — | 0100-giac-1.js |
| casLoad | 4797 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4801 | 9 | — | 0100-giac-1.js |
| casFailText | 4812 | 1 | — | 0100-giac-1.js |
| casPlain | 4819 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4820 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4825 | 6 | — | 0100-giac-1.js |
| casChecks | 4834 | 1 | — | 0100-giac-1.js |
| casSame | 4835 | 1 | — | 0100-giac-1.js |
| casClose | 4835 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4836 | 1 | — | 0100-giac-1.js |
| casCheck | 4836 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4843 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4873 | 21 | — | 0100-giac-1.js |
| casAngled | 4899 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4905 | 16 | — | 0100-giac-1.js |
| casSigned | 4924 | 9 | — | 0100-giac-1.js |
| casTry | 4934 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5082 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5105 | 64 | — | 0100-giac-1.js |
| whyNone | 5170 | 6 | — | 0100-giac-1.js |
| topArgs | 5177 | 10 | — | 0100-giac-1.js |
| orderNote | 5189 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5192 | 1 | — | 0100-giac-1.js |
| engineForm | 5193 | 1 | — | 0100-giac-1.js |
| exactAgain | 5204 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5215 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5253 | 15 | — | 0100-giac-1.js |
| quantityName | 5268 | 1 | — | 0100-giac-1.js |
| dimText | 5270 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5282 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5287 | 25 | — | 0100-giac-1.js |
| showPreview | 5320 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5332 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5333 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5334 | 36 | — | 0100-giac-1.js |
| inchHint | 5373 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5384 | 1 | — | 0100-giac-1.js |
| symbolNote | 5387 | 21 | — | 0100-giac-1.js |
| inchNote | 5408 | 10 | — | 0100-giac-1.js |
| cutMessage | 5419 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5441 | 1 | — | 0100-giac-1.js |
| fieldStep | 5442 | 1 | — | 0100-giac-1.js |
| later | 5443 | 1 | — | 0100-giac-1.js |
| waits | 5444 | 1 | — | 0100-giac-1.js |
| commit | 5465 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5484 | 7 | — | 0100-giac-1.js |
| exactCame | 5494 | 3 | — | 0100-giac-1.js |
| commitWork | 5497 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5782 | 1 | — | 0100-giac-1.js |
| keptStale | 5783 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5787 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5791 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5801 | 12 | — | 0100-giac-1.js |
| keepLine | 5813 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5854 | 20 | — | 0100-giac-1.js |
| releaseKept | 5876 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5908 | 1 | — | 0100-giac-1.js |
| keptCut | 5915 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5966 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5991 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6019 | 16 | — | 0100-giac-1.js |
| definitionMade | 6035 | 26 | — | 0100-giac-1.js |
| setInput | 6061 | 12 | — | 0100-giac-1.js |
| hasAns | 6079 | 1 | — | 0110-giac-2.js |
| ansResolved | 6080 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6101 | 7 | — | 0110-giac-2.js |
| announce | 6133 | 7 | — | 0110-giac-2.js |
| formBoxes | 6166 | 1 | — | 0110-giac-2.js |
| cfRow | 6168 | 1 | — | 0110-giac-2.js |
| cfCol | 6169 | 1 | — | 0110-giac-2.js |
| cfOp | 6170 | 1 | — | 0110-giac-2.js |
| cfBig | 6171 | 1 | — | 0110-giac-2.js |
| cfT | 6172 | 1 | — | 0110-giac-2.js |
| cfLbl | 6173 | 1 | — | 0110-giac-2.js |
| textWidth | 6273 | 1 | — | 0110-giac-2.js |
| cfTeX | 6275 | 1 | — | 0110-giac-2.js |
| renderTeX | 6276 | 4 | — | 0110-giac-2.js |
| scanBox | 6284 | 11 | — | 0110-giac-2.js |
| boxText | 6296 | 5 | — | 0110-giac-2.js |
| asUnknown | 6304 | 5 | — | 0110-giac-2.js |
| formUnknown | 6312 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6314 | 9 | — | 0110-giac-2.js |
| formVar | 6324 | 5 | — | 0110-giac-2.js |
| formValue | 6329 | 10 | — | 0110-giac-2.js |
| eqNames | 6340 | 4 | — | 0110-giac-2.js |
| countEq | 6344 | 1 | — | 0110-giac-2.js |
| formProblems | 6346 | 36 | — | 0110-giac-2.js |
| formMissing | 6383 | 9 | — | 0110-giac-2.js |
| openForm | 6393 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6516 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6578 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6602 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6652 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6656 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6691 | 7 | — | 0110-giac-2.js |
| showCellPos | 6698 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6703 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6732 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6742 | 1 | — | 0110-giac-2.js |
| buildEquations | 6743 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6777 | 2 | — | 0110-giac-2.js |
| removeEquation | 6779 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6790 | 6 | — | 0110-giac-2.js |
| eqSide | 6797 | 5 | — | 0110-giac-2.js |
| solveExpr | 6802 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6816 | 4 | — | 0110-giac-2.js |
| closeForm | 6820 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6832 | 4 | — | 0110-giac-2.js |
| focusBox | 6839 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6848 | 11 | — | 0110-giac-2.js |
| formEnter | 6862 | 17 | — | 0110-giac-2.js |
| formChanged | 6879 | 68 | — | 0110-giac-2.js |
| revealResult | 6951 | 14 | — | 0110-giac-2.js |
| formInsert | 6966 | 17 | — | 0110-giac-2.js |
| formCalculate | 6983 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7016 | 8 | — | 0110-giac-2.js |
| formRestore | 7024 | 8 | — | 0110-giac-2.js |
| formRemember | 7033 | 19 | — | 0110-giac-2.js |
| keepDraft | 7055 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7060 | 5 | — | 0110-giac-2.js |
| formStep | 7066 | 14 | — | 0110-giac-2.js |
| formClear | 7080 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7091 | 23 | — | 0110-giac-2.js |
| matrixCells | 7115 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7125 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7138 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7155 | 11 | — | 0110-giac-2.js |
| pasteValue | 7168 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7176 | 10 | — | 0110-giac-2.js |
| pastedValues | 7187 | 12 | — | 0110-giac-2.js |
| pasteText | 7201 | 6 | — | 0110-giac-2.js |
| clipApi | 7210 | 1 | — | 0110-giac-2.js |
| clipShow | 7213 | 4 | — | 0110-giac-2.js |
| clipLook | 7217 | 8 | — | 0110-giac-2.js |
| clipPaste | 7225 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7238 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7305 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7314 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7343 | 27 | — | 0110-giac-2.js |
| parseBlock | 7370 | 17 | — | 0110-giac-2.js |
| formPaste | 7387 | 42 | — | 0110-giac-2.js |
| splitTop | 7431 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7442 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7485 | 9 | — | 0110-giac-2.js |
| hasX | 7500 | 1 | — | 0110-giac-2.js |
| r6 | 7501 | 1 | — | 0110-giac-2.js |
| eqVars | 7502 | 4 | — | 0110-giac-2.js |
| formGraphable | 7506 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7526 | 12 | — | 0110-giac-2.js |
| around | 7538 | 1 | — | 0110-giac-2.js |
| pairText | 7539 | 1 | — | 0110-giac-2.js |
| formGraph | 7540 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7624 | 11 | — | 0120-giac-3.js |
| plotSystem | 7636 | 15 | — | 0120-giac-3.js |
| matrixRows | 7662 | 15 | — | 0120-giac-3.js |
| graphRoute | 7677 | 39 | — | 0120-giac-3.js |
| graphOf | 7716 | 23 | — | 0120-giac-3.js |
| graphLabel | 7740 | 2 | — | 0120-giac-3.js |
| plottable | 7747 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7756 | 1 | — | 0120-giac-3.js |
| beforeClose | 7758 | 4 | — | 0120-giac-3.js |
| selectBox | 7764 | 17 | — | 0120-giac-3.js |
| firstPart | 7783 | 1 | — | 0120-giac-3.js |
| referenceParts | 7797 | 1 | — | 0120-giac-3.js |
| referenceText | 7798 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7799 | 1 | — | 0120-giac-3.js |
| lineRefs | 7801 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7802 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7829 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7850 | 22 | — | 0120-giac-3.js |
| putAns | 7876 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7887 | 1 | — | 0120-giac-3.js |
| isOwnName | 7898 | 1 | — | 0120-giac-3.js |
| ansApart | 7899 | 1 | — | 0120-giac-3.js |
| ansFixed | 7900 | 12 | — | 0120-giac-3.js |
| ansNot | 7912 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7926 | 1 | — | 0120-giac-3.js |
| hasConstant | 7959 | 4 | — | 0120-giac-3.js |
| rowValue | 7964 | 9 | — | 0120-giac-3.js |
| insertText | 7976 | 1 | — | 0120-giac-3.js |
| wrapValue | 7977 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7980 | 7 | — | 0120-giac-3.js |
| roundHowText | 7988 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7994 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8000 | 1 | — | 0120-giac-3.js |
| sureZeros | 8005 | 5 | — | 0120-giac-3.js |
| farFrom | 8011 | 8 | — | 0120-giac-3.js |
| halfUlp | 8020 | 1 | — | 0120-giac-3.js |
| keptValue | 8028 | 9 | — | 0120-giac-3.js |
| applyUnc | 8039 | 1 | — | 0120-giac-3.js |
| settlePM | 8044 | 1 | — | 0120-giac-3.js |
| settleUnc | 8049 | 23 | — | 0120-giac-3.js |
| pmRight | 8089 | 1 | — | 0120-giac-3.js |
| lossKind | 8090 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8105 | 1 | — | 0120-giac-3.js |
| lossFound | 8109 | 18 | — | 0120-giac-3.js |
| settleLoss | 8129 | 35 | — | 0120-giac-3.js |
| lossPreview | 8166 | 6 | — | 0120-giac-3.js |
| decParts | 8174 | 1 | — | 0120-giac-3.js |
| sigDigits | 8176 | 1 | — | 0120-giac-3.js |
| roundSig | 8178 | 1 | — | 0120-giac-3.js |
| decAgree | 8180 | 1 | — | 0120-giac-3.js |
| curPrecision | 8182 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8186 | 1 | — | 0120-giac-3.js |
| ansBack | 8202 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8220 | 1 | — | 0120-giac-3.js |
| bigGet | 8226 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8229 | 1 | — | 0120-giac-3.js |
| bigTried | 8230 | 1 | — | 0120-giac-3.js |
| hpGet | 8231 | 1 | — | 0120-giac-3.js |
| selUnc | 8235 | 5 | — | 0120-giac-3.js |
| lineUsable | 8241 | 1 | — | 0120-giac-3.js |
| refApprox | 8243 | 7 | — | 0120-giac-3.js |
| refineRefs | 8254 | 36 | — | 0120-giac-3.js |
| askExact | 8296 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8304 | 10 | — | 0120-giac-3.js |
| knowSure | 8316 | 26 | — | 0120-giac-3.js |
| sureRefs | 8343 | 6 | — | 0120-giac-3.js |
| lineAgain | 8354 | 1 | — | 0120-giac-3.js |
| ungrouped | 8355 | 1 | — | 0120-giac-3.js |
| bigExact | 8356 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8397 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8409 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8415 | 4 | — | 0120-giac-3.js |
| insertResult | 8420 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8459 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8468 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8470 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8476 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8477 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8485 | 1 | — | 0120-giac-3.js |
| renderHistory | 8493 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8532 | 4 | — | 0120-giac-3.js |
| drawOlder | 8536 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8551 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8555 | 12 | — | 0120-giac-3.js |
| historyItem | 8568 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8631 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8657 | 16 | — | 0120-giac-3.js |
| oneItems | 8680 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8681 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8682 | 11 | — | 0120-giac-3.js |
| oneLines | 8693 | 14 | — | 0120-giac-3.js |
| edgeFade | 8709 | 6 | — | 0120-giac-3.js |
| fadeSel | 8719 | 1 | — | 0120-giac-3.js |
| fadesIn | 8720 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8733 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8745 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8776 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8828 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8829 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8837 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8872 | 1 | — | 0120-giac-3.js |
| historyMenu | 8873 | 93 | — | 0120-giac-3.js |
| functionOfX | 8969 | 8 | — | 0120-giac-3.js |
| outerParens | 8978 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8997 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9056 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9066 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9076 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9089 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9094 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9106 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9108 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9121 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9124 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9144 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9150 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9151 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9158 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9188 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9189 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9193 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9211 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9329 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9376 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9567 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9629 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9664 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9685 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10799 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10813 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10816 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10822 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10823 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10840 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10844 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10845 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10857 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10867 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10929 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10969 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11102 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11144 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11151 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11152 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11164 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11165 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11166 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11167 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11173 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11199 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11210 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11224 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11292 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11334 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11343 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11352 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11361 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11371 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11387 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11395 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11401 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11417 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11422 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11434 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11435 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11437 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11440 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11446 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11459 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11460 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11462 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11469 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11487 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11498 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11503 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11517 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11533 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11540 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11548 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11549 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11598 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11600 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11644 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11662 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11670 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11691 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11692 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11705 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11721 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11755 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11769 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11776 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11777 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11789 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11794 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11955 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11965 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11983 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11992 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12013 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12019 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12040 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12046 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12056 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12071 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12103 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12108 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12147 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12177 | 4 | — | 0150-a-line-of-the.js |
| layers | 12181 | 17 | — | 0150-a-line-of-the.js |
| panel | 12200 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12245 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12320 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12328 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12345 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12396 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12426 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12453 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12458 | 14 | — | 0160-examples.js |
| runStarter | 12472 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12482 | 1 | — | 0160-examples.js |
| useExample | 12624 | 4 | — | 0160-examples.js |
| openExamples | 12628 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12664 | 8 | — | 0170-catalogs.js |
| readCatalog | 12672 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 12710 | 7 | — | 0170-catalogs.js |
| catName | 12754 | 1 | — | 0170-catalogs.js |
| openCatalog | 12907 | 68 | — | 0170-catalogs.js |
| localName | 12980 | 8 | — | 0170-catalogs.js |
| catalogRow | 12988 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13028 | 6 | — | 0170-catalogs.js |
| argSep | 13036 | 1 | — | 0170-catalogs.js |
| syntaxText | 13037 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13048 | 4 | — | 0170-catalogs.js |
| useItem | 13052 | 5 | — | 0170-catalogs.js |
| unitText | 13094 | 5 | — | 0170-catalogs.js |
| loadSugData | 13099 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13106 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13134 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13150 | 15 | — | 0170-catalogs.js |
| unitsIn | 13167 | 14 | — | 0170-catalogs.js |
| unitNote | 13181 | 1 | — | 0170-catalogs.js |
| conversionChips | 13220 | 13 | — | 0170-catalogs.js |
| nameChips | 13235 | 40 | — | 0170-catalogs.js |
| unitCategory | 13276 | 4 | — | 0170-catalogs.js |
| showSuggest | 13280 | 11 | — | 0170-catalogs.js |
| applySuggest | 13292 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13319 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13361 | 62 | — | 0170-catalogs.js |
| argContext | 13429 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13447 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13484 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13516 | 1 | — | 0180-plot.js |
| topParts | 13518 | 12 | — | 0180-plot.js |
| topEquals | 13531 | 9 | — | 0180-plot.js |
| polarText | 13541 | 1 | — | 0180-plot.js |
| lineItems | 13543 | 28 | — | 0180-plot.js |
| equal2dKey | 13575 | 1 | — | 0180-plot.js |
| equal2dFor | 13576 | 9 | — | 0180-plot.js |
| plotItems | 13585 | 7 | — | 0180-plot.js |
| itemDefines | 13595 | 1 | — | 0180-plot.js |
| boxKind | 13610 | 1 | — | 0180-plot.js |
| tRange | 13612 | 1 | — | 0180-plot.js |
| sampleCurve | 13614 | 28 | — | 0180-plot.js |
| marchCells | 13644 | 48 | — | 0180-plot.js |
| gridAxis | 13692 | 1 | — | 0180-plot.js |
| computeImplicit | 13694 | 50 | — | 0180-plot.js |
| implicitWindow | 13745 | 8 | — | 0180-plot.js |
| shownExpr | 13756 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13768 | 1 | — | 0190-sliders.js |
| fkLetters | 13771 | 4 | — | 0190-sliders.js |
| sliderLetters | 13775 | 10 | — | 0190-sliders.js |
| withSliders | 13786 | 4 | — | 0190-sliders.js |
| sliderOf | 13793 | 9 | — | 0190-sliders.js |
| sliderSet | 13802 | 5 | — | 0190-sliders.js |
| sliderValues | 13807 | 5 | — | 0190-sliders.js |
| sliderShown | 13812 | 1 | — | 0190-sliders.js |
| sliderBox | 13815 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13943 | 22 | — | 0190-sliders.js |
| sliderGif | 13967 | 39 | — | 0190-sliders.js |
| frameWithBand | 14007 | 12 | — | 0190-sliders.js |
| closedCurve | 14021 | 6 | — | 0190-sliders.js |
| selfCrossings | 14033 | 35 | — | 0190-sliders.js |
| crossesItself | 14068 | 40 | — | 0190-sliders.js |
| polarCover | 14117 | 42 | — | 0190-sliders.js |
| overlapShare | 14159 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14199 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14230 | 1 | — | 0190-sliders.js |
| curveValue | 14231 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14252 | 23 | — | 0190-sliders.js |
| computeCurves | 14275 | 12 | — | 0190-sliders.js |
| curvesBox | 14288 | 8 | — | 0190-sliders.js |
| drawCurves | 14296 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14316 | 10 | — | 0190-sliders.js |
| openPlot | 14326 | 212 | — | 0190-sliders.js |
| openPlotWith | 14546 | 30 | — | 0190-sliders.js |
| askEngine | 14581 | 4 | — | 0190-sliders.js |
| askNumber | 14590 | 4 | — | 0190-sliders.js |
| askText | 14596 | 1 | — | 0190-sliders.js |
| withoutC | 14600 | 8 | — | 0190-sliders.js |
| applyPending | 14609 | 45 | — | 0190-sliders.js |
| compute | 14654 | 98 | — | 0190-sliders.js |
| autoView | 14752 | 50 | — | 0190-sliders.js |
| ctlRoom | 14803 | 4 | — | 0190-sliders.js |
| withoutRoom | 14808 | 5 | — | 0190-sliders.js |
| gifRoom | 14814 | 5 | — | 0190-sliders.js |
| niceStep | 14819 | 6 | — | 0190-sliders.js |
| fmt | 14826 | 7 | — | 0190-sliders.js |
| gridValues | 14835 | 8 | — | 0190-sliders.js |
| viewOk | 14844 | 4 | — | 0190-sliders.js |
| draw | 14848 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14959 | 27 | — | 0190-sliders.js |
| shortValue | 14988 | 10 | — | 0190-sliders.js |
| zoom | 14998 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15029 | 134 | — | 0190-sliders.js |
| showPoint | 15163 | 22 | — | 0190-sliders.js |
| setItems | 15186 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15218 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15266 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15267 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15272 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15288 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15292 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15293 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15308 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15337 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15347 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15372 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15438 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15439 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15441 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15445 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15456 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15467 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15477 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15503 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15521 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15545 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15557 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15566 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15579 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15599 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15622 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15630 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15632 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15646 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15672 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15674 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15680 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15695 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15703 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15705 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15725 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15748 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15754 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15761 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15783 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15814 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15820 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15830 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15862 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15882 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15884 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15894 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15912 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15921 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15937 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15949 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15962 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15964 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15969 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15975 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15976 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15978 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15979 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15986 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 15996 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16004 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16056 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16061 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16069 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16084 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16116 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16184 | 62 | — | 0230-area.js |
| syncAreaBox | 16247 | 8 | — | 0230-area.js |
| setAreaOpen | 16257 | 11 | — | 0230-area.js |
| revToggled | 16270 | 11 | — | 0230-area.js |
| revFailed | 16289 | 6 | — | 0230-area.js |
| revLit | 16295 | 1 | — | 0230-area.js |
| revTo3d | 16296 | 25 | — | 0230-area.js |
| revHint | 16323 | 13 | — | 0230-area.js |
| revReady | 16338 | 7 | — | 0230-area.js |
| buildShapes | 16349 | 27 | — | 0230-area.js |
| buildShapes2d | 16376 | 1 | — | 0230-area.js |
| drawShape2d | 16379 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16391 | 23 | — | 0230-area.js |
| areaG | 16414 | 1 | — | 0230-area.js |
| areaTyped | 16418 | 1 | — | 0230-area.js |
| areaPairChanged | 16419 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16491 | 16 | — | 0230-area.js |
| findCrossings | 16511 | 44 | — | 0230-area.js |
| crossingsOver | 16558 | 12 | — | 0230-area.js |
| niceNumber | 16572 | 14 | — | 0230-area.js |
| short | 16586 | 1 | — | 0230-area.js |
| splitRoots | 16588 | 8 | — | 0230-area.js |
| computeArea | 16599 | 11 | — | 0230-area.js |
| areaNotDrawn | 16611 | 10 | — | 0230-area.js |
| areaKey | 16622 | 4 | — | 0230-area.js |
| showAreaMode | 16626 | 7 | — | 0230-area.js |
| setAreaMode | 16633 | 11 | — | 0230-area.js |
| revealArea | 16645 | 9 | — | 0230-area.js |
| computeAreaOnly | 16655 | 95 | — | 0230-area.js |
| seriesY | 16752 | 11 | — | 0230-area.js |
| drawArea | 16763 | 88 | — | 0230-area.js |
| fmtK | 16852 | 5 | — | 0230-area.js |
| revState | 16858 | 4 | — | 0230-area.js |
| revUndoable | 16862 | 12 | — | 0230-area.js |
| revRestore | 16874 | 7 | — | 0230-area.js |
| revOpen | 16882 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16901 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16902 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16904 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16909 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16921 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16924 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16937 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16952 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17001 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17008 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17015 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17026 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17049 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17070 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17084 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17094 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17098 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17153 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17155 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17301 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17328 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17419 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17565 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17597 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17610 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17626 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17627 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17629 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17641 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17654 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17661 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17665 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17676 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17882 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17899 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18065 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18083 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18086 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18110 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18130 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18137 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18162 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18175 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18241 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18354 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18389 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18402 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18432 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18454 | 1 | — | 0260-volume.js |
| shapeTo3d | 18456 | 7 | — | 0260-volume.js |
| buildVolume3d | 18463 | 143 | — | 0260-volume.js |
| volumeAuto | 18608 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18620 | 6 | — | 0260-volume.js |
| drawSphere | 18628 | 26 | — | 0260-volume.js |
| clearVolume | 18655 | 8 | — | 0260-volume.js |
| setVolumeShade | 18665 | 15 | — | 0260-volume.js |
| solidNow | 18688 | 7 | — | 0260-volume.js |
| showSolidValues | 18695 | 17 | — | 0260-volume.js |
| solidRefresh | 18713 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18718 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18725 | 30 | — | 0260-volume.js |
| volumeSetup | 18756 | 10 | — | 0260-volume.js |
| realRegion | 18776 | 10 | — | 0260-volume.js |
| findRealRegion | 18786 | 58 | — | 0260-volume.js |
| signChanges | 18845 | 9 | — | 0260-volume.js |
| polar | 18854 | 1 | — | 0260-volume.js |
| regionExpr | 18857 | 6 | — | 0260-volume.js |
| regionNumeric | 18865 | 10 | — | 0260-volume.js |
| regionDigits | 18876 | 1 | — | 0260-volume.js |
| regionExact | 18882 | 1 | — | 0260-volume.js |
| regionIntegral | 18885 | 8 | — | 0260-volume.js |
| aboutValue | 18894 | 1 | — | 0260-volume.js |
| computeVolume | 18897 | 32 | — | 0260-volume.js |
| encOffer | 18932 | 9 | — | 0260-volume.js |
| computeSurface | 18943 | 71 | — | 0260-volume.js |
| encD | 19037 | 1 | — | 0260-volume.js |
| encGrid | 19039 | 5 | — | 0260-volume.js |
| encParts | 19045 | 22 | — | 0260-volume.js |
| encEdge | 19069 | 14 | — | 0260-volume.js |
| nearSimples | 19084 | 12 | — | 0260-volume.js |
| nearSimple | 19096 | 1 | — | 0260-volume.js |
| shiftSq | 19098 | 1 | — | 0260-volume.js |
| encValues | 19100 | 1 | — | 0260-volume.js |
| encRound | 19102 | 39 | — | 0260-volume.js |
| encRect | 19143 | 33 | — | 0260-volume.js |
| encSum | 19178 | 28 | — | 0260-volume.js |
| encNumeric | 19208 | 6 | — | 0260-volume.js |
| encText | 19215 | 12 | — | 0260-volume.js |
| encExpr | 19229 | 13 | — | 0260-volume.js |
| encIntegral | 19244 | 20 | — | 0260-volume.js |
| encRegion | 19267 | 34 | — | 0260-volume.js |
| computeEnclosed | 19302 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19392 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19393 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19406 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19418 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19439 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19441 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19541 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19614 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19631 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19631 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19633 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19641 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19656 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19664 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19670 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19705 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19715 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19727 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19811 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19817 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19826 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19905 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19907 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19916 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19941 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19972 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20038 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20058 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20071 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20082 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20083 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20089 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20147 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20148 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20148 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20149 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20150 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20151 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20152 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20189 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20203 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20204 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20210 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20234 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20243 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20278 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20285 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20288 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20295 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20313 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20320 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20348 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20355 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20360 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20361 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20549 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20562 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20612 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20620 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20636 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20670 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20688 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20689 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20696 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20702 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20714 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20719 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20734 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20753 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20774 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20824 | 10 | — | 0290-3d-plot-1.js |
| labText | 20835 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20838 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20839 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20850 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20865 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20870 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20889 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20904 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20933 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20935 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20937 | 1 | — | 0290-3d-plot-1.js |
| digits | 20939 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20949 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20953 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20960 | 29 | — | 0290-3d-plot-1.js |
| digText | 20990 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20999 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21001 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21003 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21007 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21019 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21099 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21108 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21124 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21131 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21304 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21331 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21360 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21381 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21393 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21406 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21419 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21477 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21480 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21509 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21587 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21618 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21659 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21704 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21711 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21717 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21726 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21731 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21737 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21738 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21739 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21743 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21744 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21745 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21753 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21805 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21829 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21886 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21916 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21949 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21973 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21980 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22039 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22046 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22257 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22276 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22319 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22322 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22323 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22325 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22329 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22335 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22450 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22499 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22519 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22654 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22667 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22724 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22845 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23010 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23053 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23254 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23275 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23277 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23288 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23307 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23338 | 1 | — | 0310-3d-plot-3.js |
| pp | 23340 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23343 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23350 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23360 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23367 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23405 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23445 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23453 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23460 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23490 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23492 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23499 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23516 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23530 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23605 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23720 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23790 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23819 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23872 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23897 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23956 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23968 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24220 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24224 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25011 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25024 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25045 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25076 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25296 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25297 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25299 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25308 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25309 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25311 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25314 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25315 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25321 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25332 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25333 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25346 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25379 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25393 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25413 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25436 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25460 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25480 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25497 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25502 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25508 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25522 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25523 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25540 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25566 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25577 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25601 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25614 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25640 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26180 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26186 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26188 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26207 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26265 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26269 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26275 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26283 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26295 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26497 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26559 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26562 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26565 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26566 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26567 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26593 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26600 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26612 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26621 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26641 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26664 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26670 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26674 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26693 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26731 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26775 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26809 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26811 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26812 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26818 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26820 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26832 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26845 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26857 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26868 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26887 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26900 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26922 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26929 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26941 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26946 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26991 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27019 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27034 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27082 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27302 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27327 | 14 | — | 0380-user-definitions.js |
| noteNames | 27342 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27361 | 8 | — | 0380-user-definitions.js |
| noArgument | 27370 | 1 | — | 0380-user-definitions.js |
| savedForm | 27372 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27377 | 30 | — | 0380-user-definitions.js |
| renameDef | 27411 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27422 | 5 | — | 0380-user-definitions.js |
| defsNow | 27428 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27434 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27450 | 1 | — | 0380-user-definitions.js |
| openDefs | 27451 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27606 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27614 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27633 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27661 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27671 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27672 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27681 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27692 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27702 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27746 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27767 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27779 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27792 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27805 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27806 | 28 | — | 0400-history-search-selection.js |
| selKey | 27839 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27840 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27864 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27889 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27897 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27926 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27934 | 12 | — | 0400-history-search-selection.js |
| selMore | 27946 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28019 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28024 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28036 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28037 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28053 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28062 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28092 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28106 | 7 | — | 0410-memory-keys.js |
| showMemory | 28113 | 10 | — | 0410-memory-keys.js |
| memOp | 28129 | 18 | memory | 0410-memory-keys.js |
| memRecall | 28147 | 3 | — | 0410-memory-keys.js |
| memAdd | 28152 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28221 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28238 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28243 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28260 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28270 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28276 | 5 | — | 0420-what-is-new.js |
| closeNews | 28283 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28284 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28340 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28363 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28364 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28367 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28378 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28380 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28409 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28419 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28424 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28433 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28483 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28485 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28501 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28510 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28519 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28537 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28559 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28577 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28586 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28603 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28606 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28612 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28621 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28631 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28642 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28667 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28671 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28678 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28699 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28700 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28714 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28720 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28726 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28741 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28845 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28852 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28880 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28886 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28895 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28902 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28909 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28911 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28917 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28922 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28927 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28928 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28929 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28938 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28943 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28954 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28961 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28985 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28988 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29005 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29036 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29043 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29046 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29049 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29053 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29064 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29083 | 217 | — | 0440-everyday-calculations.js |
| showTable | 29302 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29320 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29322 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29330 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29333 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29342 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29349 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29356 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29384 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29385 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29389 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29401 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29415 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29477 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29510 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29598 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29611 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29648 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29650 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29652 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29655 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29662 | 1 | — | 0440-everyday-calculations.js |
| grown | 29665 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29667 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29746 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29748 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29787 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29794 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29796 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29797 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29799 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29799 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29801 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29803 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29806 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29810 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29810 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29812 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29813 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29814 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29816 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29818 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29831 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29835 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29836 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29840 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29899 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29909 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29919 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30017 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30091 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30140 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30217 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30257 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30263 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 30321 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30328 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30330 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30350 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30351 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30352 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30354 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30357 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30358 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30404 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30419 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30423 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30429 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30435 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30484 | 4 | — | 0450-conversion.js |
| fuelTo | 30488 | 1 | — | 0450-conversion.js |
| fuelFrom | 30489 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30492 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30511 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30513 | 5 | — | 0460-statistics-1.js |
| statNum | 30519 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30534 | 5 | — | 0460-statistics-1.js |
| statVal | 30543 | 4 | — | 0460-statistics-1.js |
| statPlain | 30555 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30566 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30578 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30590 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30603 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30610 | 4 | — | 0460-statistics-1.js |
| statMedian | 30620 | 1 | — | 0460-statistics-1.js |
| statSum | 30624 | 5 | — | 0460-statistics-1.js |
| statOne | 30630 | 17 | — | 0460-statistics-1.js |
| allSame | 30650 | 1 | — | 0460-statistics-1.js |
| statLine | 30653 | 17 | — | 0460-statistics-1.js |
| statR2 | 30672 | 10 | — | 0460-statistics-1.js |
| statModels | 30683 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30800 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30814 | 1 | — | 0460-statistics-1.js |
| notePut | 30815 | 1 | — | 0460-statistics-1.js |
| noteSum | 30816 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30817 | 21 | — | 0460-statistics-1.js |
| slipKey | 30866 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30868 | 155 | — | 0460-statistics-1.js |
| importDecode | 31038 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31055 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31076 | 7 | — | 0460-statistics-1.js |
| importParse | 31084 | 33 | — | 0460-statistics-1.js |
| importFailText | 31117 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31128 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31143 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31218 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31242 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31248 | 2 | — | 0460-statistics-1.js |
| noteWord | 31252 | 1 | — | 0460-statistics-1.js |
| noteUses | 31254 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31268 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31946 | 9 | — | 0460-statistics-1.js |
| DISTS | 31956 | 7 | — | 0460-statistics-1.js |
| distCheck | 31965 | 7 | — | 0460-statistics-1.js |
| distPdf | 31973 | 14 | — | 0460-statistics-1.js |
| distMoments | 32008 | 7 | — | 0470-statistics-2.js |
| distRange | 32015 | 8 | — | 0470-statistics-2.js |
| distExpr | 32029 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32046 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32089 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32117 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32133 | 8 | — | 0470-statistics-2.js |
| tickNum | 32141 | 1 | — | 0470-statistics-2.js |
| binStep | 32145 | 10 | — | 0470-statistics-2.js |
| statPoly | 32156 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32177 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32179 | 1 | — | 0470-statistics-2.js |
| statsNow | 32185 | 1 | — | 0470-statistics-2.js |
| statsWith | 32192 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32204 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32227 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32241 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32983 | 5 | — | 0470-statistics-2.js |
| convertPane | 32990 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32997 | 230 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33433 | 1 | — | 0480-tools-1.js |
| toolMatches | 33434 | 6 | — | 0480-tools-1.js |
| toolTexts | 33445 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33458 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33467 | 4 | — | 0480-tools-1.js |
| toolMoment | 33476 | 1 | — | 0480-tools-1.js |
| toolCopy | 33477 | 1 | — | 0480-tools-1.js |
| toolKeep | 33478 | 1 | — | 0480-tools-1.js |
| toolMemo | 33480 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33481 | 1 | — | 0480-tools-1.js |
| itApi | 33482 | 8 | — | 0480-tools-1.js |
| loadCAD | 33491 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33497 | 4 | — | 0480-tools-1.js |
| cadApi | 33501 | 12 | — | 0480-tools-1.js |
| openCAD | 33513 | 4 | — | 0480-tools-1.js |
| pickCad | 33519 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33544 | 8 | — | 0480-tools-1.js |
| cadArrived | 33552 | 26 | — | 0480-tools-1.js |
| loadAR | 33579 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33582 | 4 | — | 0480-tools-1.js |
| arApi | 33588 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33595 | 3 | — | 0480-tools-1.js |
| loadTech | 33601 | 4 | — | 0480-tools-1.js |
| jsonOf | 33605 | 1 | — | 0480-tools-1.js |
| techApi | 33606 | 23 | — | 0480-tools-1.js |
| openTech | 33629 | 3 | — | 0480-tools-1.js |
| openToolLine | 33633 | 1 | — | 0480-tools-1.js |
| itKindOf | 33638 | 15 | — | 0480-tools-1.js |
| itWork | 33653 | 4 | — | 0480-tools-1.js |
| itPreview | 33658 | 8 | — | 0480-tools-1.js |
| itCommit | 33667 | 11 | — | 0480-tools-1.js |
| updateItBand | 33681 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33697 | 3 | — | 0480-tools-1.js |
| useTool | 33700 | 11 | — | 0480-tools-1.js |
| toolRow | 33711 | 5 | — | 0480-tools-1.js |
| openTools | 33716 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33782 | 2 | — | 0480-tools-1.js |
| PV | 33785 | 23 | — | 0480-tools-1.js |
| PHYS | 33810 | 144 | — | 0480-tools-1.js |
| sigDigits | 33955 | 8 | — | 0480-tools-1.js |
| sigRound | 33965 | 13 | — | 0480-tools-1.js |
| unitShow | 33979 | 1 | — | 0480-tools-1.js |
| supNum | 33980 | 1 | — | 0480-tools-1.js |
| unitDim | 33983 | 8 | — | 0480-tools-1.js |
| closedExpr | 33994 | 1 | — | 0480-tools-1.js |
| physValue | 33995 | 16 | — | 0480-tools-1.js |
| physParse | 34012 | 6 | — | 0480-tools-1.js |
| physSolve | 34024 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34071 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34268 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34269 | 1 | — | 0480-tools-1.js |
| prRng | 34272 | 5 | — | 0480-tools-1.js |
| prGcd | 34277 | 1 | — | 0480-tools-1.js |
| prQ | 34278 | 1 | — | 0480-tools-1.js |
| prQtext | 34279 | 1 | — | 0480-tools-1.js |
| prPoly | 34282 | 9 | — | 0480-tools-1.js |
| prMake | 34292 | 75 | — | 0480-tools-1.js |
| prSteps | 34368 | 1 | — | 0480-tools-1.js |
| prAsk | 34369 | 6 | — | 0480-tools-1.js |
| prAnswer | 34376 | 8 | — | 0480-tools-1.js |
| prParts | 34385 | 7 | — | 0480-tools-1.js |
| prJudge | 34393 | 23 | — | 0480-tools-1.js |
| prHint | 34417 | 11 | — | 0480-tools-1.js |
| prRedo | 34428 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34429 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34430 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34434 | 2 | — | 0480-tools-1.js |
| prIsIT | 34436 | 1 | — | 0480-tools-1.js |
| prSub | 34437 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34438 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34439 | 76 | — | 0480-tools-1.js |
| prAskIT | 34515 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34541 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34553 | 18 | — | 0480-tools-1.js |
| prHintIT | 34572 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34600 | 32 | — | 0480-tools-1.js |
| itGoName | 34748 | 6 | — | 0490-tools-2.js |
| itGo | 34754 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34759 | 23 | — | 0490-tools-2.js |
| openITIndex | 34782 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34796 | 13 | — | 0490-tools-2.js |
| prPrint | 34809 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34819 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34929 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35013 | 1 | — | 0490-tools-2.js |
| cardOf | 35022 | 1 | — | 0490-tools-2.js |
| levelName | 35023 | 1 | — | 0490-tools-2.js |
| openLearn | 35024 | 30 | — | 0490-tools-2.js |
| cardGraph | 35055 | 37 | — | 0490-tools-2.js |
| cardExample | 35096 | 18 | — | 0490-tools-2.js |
| cardSection | 35114 | 1 | — | 0490-tools-2.js |
| symLearned | 35131 | 1 | — | 0490-tools-2.js |
| symDictInto | 35132 | 25 | — | 0490-tools-2.js |
| symExample | 35161 | 7 | — | 0490-tools-2.js |
| symSlider | 35169 | 28 | — | 0490-tools-2.js |
| openSymCard | 35198 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35225 | 33 | — | 0490-tools-2.js |
| openCard | 35259 | 34 | — | 0490-tools-2.js |
| autoArgs | 35294 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35295 | 27 | — | 0490-tools-2.js |
| keyWhere | 35326 | 8 | — | 0490-tools-2.js |
| howShown | 35334 | 1 | — | 0490-tools-2.js |
| howGo | 35335 | 1 | — | 0490-tools-2.js |
| howRow | 35336 | 9 | — | 0490-tools-2.js |
| cardForLine | 35346 | 24 | — | 0490-tools-2.js |
| cardKeys | 35371 | 1 | — | 0490-tools-2.js |
| cardHow | 35376 | 7 | — | 0490-tools-2.js |
| lsE | 35384 | 1 | — | 0490-tools-2.js |
| lsS | 35385 | 1 | — | 0490-tools-2.js |
| ownText | 35387 | 1 | — | 0490-tools-2.js |
| lessonFill | 35398 | 10 | — | 0490-tools-2.js |
| prHow | 35410 | 1 | — | 0490-tools-2.js |
| unitSheet | 35413 | 10 | — | 0490-tools-2.js |
| newestLine | 35426 | 1 | — | 0490-tools-2.js |
| openToolId | 35427 | 1 | — | 0490-tools-2.js |
| open3dTry | 35428 | 7 | — | 0490-tools-2.js |
| needLine | 35435 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35436 | 36 | — | 0490-tools-2.js |
| openAppCard | 35472 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35491 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35496 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35504 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35516 | 8 | — | 0500-lists.js |
| openLists | 35524 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35548 | 2 | — | 0510-result-actions.js |
| copyActs | 35550 | 1 | — | 0510-result-actions.js |
| valueSheet | 35551 | 6 | — | 0510-result-actions.js |
| resultSheet | 35565 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35578 | 7 | — | 0510-result-actions.js |
| keepResult | 35592 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35767 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35975 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36017 | 1 | — | 0520-settings.js |
| updateChips | 36018 | 12 | — | 0520-settings.js |
| fitBar | 36038 | 6 | — | 0520-settings.js |
| fitEntry | 36063 | 27 | — | 0520-settings.js |
| fieldInSight | 36092 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36102 | 10 | — | 0520-settings.js |
| precisionOther | 36113 | 6 | — | 0520-settings.js |
| cycle | 36119 | 7 | — | 0520-settings.js |
| quickNow | 36130 | 1 | — | 0520-settings.js |
| quickSheet | 36131 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36153 | 6 | — | 0520-settings.js |
| saveSettings | 36164 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36182 | 5 | — | 0530-about.js |
| shareApp | 36188 | 6 | — | 0530-about.js |
| sendFeedback | 36196 | 9 | — | 0530-about.js |
| openAbout | 36205 | 51 | — | 0530-about.js |
| loadLicenses | 36257 | 10 | — | 0530-about.js |
| openLicenses | 36267 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36296 | 1 | — | 0540-pro.js |
| proPrompt | 36302 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36339 | 5 | — | 0540-pro.js |
| openTerms | 36347 | 1 | — | 0540-pro.js |
| cautionLine | 36353 | 4 | — | 0540-pro.js |
| joinSentences | 36358 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36363 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36375 | 1 | — | 0540-pro.js |
| PRO_LINE | 36377 | 24 | — | 0540-pro.js |
| PRO_INFO | 36402 | 32 | — | 0540-pro.js |
| proFeatures | 36438 | 7 | — | 0540-pro.js |
| proIco | 36468 | 6 | — | 0540-pro.js |
| freeFeatures | 36475 | 6 | — | 0540-pro.js |
| openPro | 36481 | 7 | — | 0540-pro.js |
| proStrip | 36492 | 18 | — | 0540-pro.js |
| fillPro | 36510 | 78 | — | 0540-pro.js |
| buyPro | 36588 | 4 | — | 0540-pro.js |
| restorePro | 36592 | 5 | — | 0540-pro.js |
| proChanged | 36598 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36614 | 30 | — | 0550-export.js |
| plainNumber | 36649 | 4 | — | 0550-export.js |
| clearHistImport | 36661 | 4 | histImport | 0550-export.js |
| importHistory | 36665 | 6 | histImport | 0550-export.js |
| csvContext | 36686 | 6 | — | 0550-export.js |
| readContext | 36692 | 13 | — | 0550-export.js |
| mapSnapshot | 36705 | 1 | — | 0550-export.js |
| fitFormOk | 36710 | 1 | — | 0550-export.js |
| histArith | 36711 | 1 | — | 0550-export.js |
| histValueOk | 36712 | 1 | — | 0550-export.js |
| saysExact | 36715 | 1 | — | 0550-export.js |
| keptValueOk | 36716 | 1 | — | 0550-export.js |
| histDec | 36724 | 1 | — | 0550-export.js |
| histKindCell | 36732 | 1 | — | 0550-export.js |
| histValueCell | 36740 | 1 | — | 0550-export.js |
| histSolFits | 36743 | 9 | — | 0550-export.js |
| histValueFits | 36755 | 21 | — | 0550-export.js |
| histToolFromFile | 36780 | 15 | — | 0550-export.js |
| exprForm | 36799 | 1 | — | 0550-export.js |
| histKeyExpr | 36800 | 1 | — | 0550-export.js |
| histFromComma | 36802 | 7 | — | 0550-export.js |
| histFromFile | 36813 | 6 | — | 0550-export.js |
| histExprFromFile | 36822 | 4 | — | 0550-export.js |
| histMinute | 36828 | 1 | — | 0550-export.js |
| histFileSame | 36841 | 23 | — | 0550-export.js |
| histAnswerKey | 36867 | 6 | — | 0550-export.js |
| histSameLine | 36876 | 2 | — | 0550-export.js |
| renumberRead | 36882 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36897 | 6 | — | 0550-export.js |
| parseHistoryFile | 36904 | 94 | — | 0550-export.js |
| histCsvKey | 37023 | 1 | — | 0550-export.js |
| readHistoryFile | 37032 | 85 | histPinned | 0550-export.js |
| historyFileText | 37121 | 1 | — | 0550-export.js |
| exportHistory | 37124 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37155 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37160 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37168 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37178 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37184 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37193 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37211 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37241 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37264 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37271 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37308 | 7 | — | 0570-back-pause.js |
| resetKeys | 37319 | 5 | — | 0570-back-pause.js |
| resetSheet | 37324 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37349 | 12 | — | 0570-back-pause.js |
| undoReady | 37363 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37367 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37369 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37372 | 7 | — | 0570-back-pause.js |
| resetAll | 37379 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37409 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37418 | 23 | — | 0570-back-pause.js |
| defsOf | 37441 | 1 | — | 0570-back-pause.js |
| namesGone | 37443 | 10 | — | 0570-back-pause.js |
| putBackLater | 37456 | 7 | — | 0570-back-pause.js |
| lostSheet | 37465 | 10 | — | 0570-back-pause.js |
| resetUndo | 37475 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37536 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37545 | 4 | — | 0570-back-pause.js |
| plainObj | 37549 | 1 | — | 0570-back-pause.js |
| keptInner | 37551 | 1 | — | 0570-back-pause.js |
| nameOk | 37553 | 1 | — | 0570-back-pause.js |
| textOk | 37554 | 1 | — | 0570-back-pause.js |
| defVarOk | 37555 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37556 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37559 | 2 | — | 0570-back-pause.js |
| backupValue | 37562 | 57 | — | 0570-back-pause.js |
| backupCheck | 37622 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37671 | 4 | — | 0570-back-pause.js |
| utf8Size | 37696 | 10 | — | 0570-back-pause.js |
| megabytes | 37706 | 1 | — | 0570-back-pause.js |
| groupedInt | 37707 | 1 | — | 0570-back-pause.js |
| backupOver | 37709 | 35 | — | 0570-back-pause.js |
| backupData | 37745 | 24 | — | 0570-back-pause.js |
| backupExport | 37769 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37806 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37820 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37838 | 13 | — | 0570-back-pause.js |
| backupArrived | 37852 | 7 | — | 0570-back-pause.js |
| backupSheet | 37860 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37890 | 1 | — | 0570-back-pause.js |
| defineEach | 37892 | 13 | — | 0570-back-pause.js |
| backupApply | 37905 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37956 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37957 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37990 | 3 | — | 0580-boot.js |
| activeSkin | 37993 | 1 | — | 0580-boot.js |
| skinFace | 37995 | 6 | — | 0580-boot.js |
| openSettingAt | 38002 | 8 | — | 0580-boot.js |
| openThemes | 38011 | 5 | — | 0580-boot.js |
| closeSkinTip | 38021 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38022 | 21 | skinTip | 0580-boot.js |
| tellBars | 38046 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38056 | 7 | — | 0580-boot.js |
| addKeyHint | 38064 | 4 | — | 0580-boot.js |
| syncKeyHints | 38068 | 6 | — | 0580-boot.js |
| fitKeyHints | 38076 | 13 | — | 0580-boot.js |
| applyTheme | 38090 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38121 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38146 | 19 | — | 0580-boot.js |
| chooseLanguage | 38168 | 5 | — | 0580-boot.js |
| langAutoLabel | 38174 | 5 | — | 0580-boot.js |
| langAutoNote | 38179 | 1 | — | 0580-boot.js |
| setLanguage | 38180 | 25 | — | 0580-boot.js |
| boot | 38229 | 29 | — | 0580-boot.js |
| startupMark | 38263 | 8 | — | 0580-boot.js |
| startEngine | 38271 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
