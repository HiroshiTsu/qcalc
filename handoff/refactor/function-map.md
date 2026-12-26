# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,950、ページの関数の一番上の関数 1,780、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24557 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32645 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31656 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25974 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5702 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24301 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33537 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27423 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29459 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14640 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36383 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18003 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26633 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23386 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9648 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20692 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34675 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22379 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21464 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18226 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23178 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12081 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31254 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27795 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18790 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34372 | 146 | tools | 0480-tools-1.js |
| revShells | 17482 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17746 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5015 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15344 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12250 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1861 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2856 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29696 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1683 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11390 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1868 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2361 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27976 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8764 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2823 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28089 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31528 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1865 | 57 | 2 | keepLine, releaseKept |
| histSel | 1843 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1870 | 8 | 2 | liveCell, liveCellOff |
| page | 2152 | 8 | 2 | setPage, settingsChanged |
| sugData | 13392 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1845 | 5 | 2 | memAdd, memOp |
| backupTip | 38571 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1843 | 4 | 2 | closeNews, showNews |
| fromBand | 1871 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5631 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5631 | 3 | 2 | commit, commitWork |
| skinTip | 38636 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1843 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1870 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1941 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1869 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5631 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12739 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13392 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37274 | 1 | 2 | clearHistImport, importHistory |
| S | 898 | 81 | 1 | openSettings |
| NF | 965 | 46 | 1 | applyNumFmt |
| commaMode | 965 | 30 | 1 | applyNumFmt |
| engineReady | 3576 | 11 | 1 | startEngine |
| ansNos | 1701 | 10 | 1 | setAnsNos |
| PRO | 1244 | 6 | 1 | proChanged |
| dualKeys | 2361 | 6 | 1 | applyDualKeys |
| keysFolded | 2405 | 6 | 1 | foldKeys |
| rpnKeys | 2316 | 5 | 1 | buildKeypad |
| histTouching | 1884 | 4 | 1 | histTouchEnd |
| digitsSeen | 28881 | 4 | 1 | digitsMark |
| histReveal | 1874 | 3 | 1 | revealHistLine |
| pinch | 2001 | 3 | 1 | bindPinch |
| engineName | 36788 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1869 | 2 | 1 | showPreview |
| progEl | 2533 | 2 | 1 | progBand |
| rpnEl | 2733 | 2 | 1 | rpnPaint |
| previewTimer | 3576 | 2 | 1 | exprChanged |
| busyTimer | 5631 | 2 | 1 | commitWork |
| flashTimer | 5996 | 2 | 1 | flashRecorded |
| iRad | 15750 | 2 | 1 | computeCurveSolid |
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
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 947 | 4 | — | 0050-number-format.js |
| localeFormat | 954 | 11 | — | 0050-number-format.js |
| groupLike | 972 | 14 | — | 0050-number-format.js |
| applyNumFmt | 987 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1019 | 14 | — | 0050-number-format.js |
| isDigit | 1033 | 1 | — | 0050-number-format.js |
| ungroupDots | 1039 | 5 | — | 0050-number-format.js |
| unApart | 1047 | 1 | — | 0050-number-format.js |
| toInternal | 1048 | 12 | — | 0050-number-format.js |
| basedPoint | 1061 | 1 | — | 0050-number-format.js |
| toDisplay | 1066 | 1 | — | 0050-number-format.js |
| answerDisplay | 1068 | 1 | — | 0050-number-format.js |
| withSigns | 1069 | 7 | — | 0050-number-format.js |
| displayed | 1076 | 8 | — | 0050-number-format.js |
| mathSource | 1101 | 13 | — | 0050-number-format.js |
| commaMath | 1115 | 17 | — | 0050-number-format.js |
| decSign | 1133 | 1 | — | 0050-number-format.js |
| digitSpaces | 1145 | 27 | — | 0050-number-format.js |
| groupedRun | 1175 | 11 | — | 0050-number-format.js |
| barsProblem | 1189 | 5 | — | 0050-number-format.js |
| formatProblem | 1195 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1245 | 8 | — | 0060-pro.js |
| proOffered | 1253 | 1 | — | 0060-pro.js |
| hasPro | 1254 | 1 | — | 0060-pro.js |
| proGate | 1325 | 6 | — | 0060-pro.js |
| maxPrecision | 1331 | 1 | — | 0060-pro.js |
| try3dLeft | 1341 | 4 | — | 0060-pro.js |
| can3d | 1345 | 1 | — | 0060-pro.js |
| may3d | 1347 | 1 | — | 0060-pro.js |
| open3dOk | 1349 | 6 | — | 0060-pro.js |
| startTry3d | 1355 | 6 | — | 0060-pro.js |
| endTry3d | 1362 | 7 | — | 0060-pro.js |
| showTry3d | 1369 | 1 | — | 0060-pro.js |
| trycadLeft | 1374 | 1 | — | 0060-pro.js |
| trycadMark | 1378 | 1 | — | 0060-pro.js |
| trycadWasOn | 1379 | 1 | — | 0060-pro.js |
| cadOk | 1380 | 12 | — | 0060-pro.js |
| endTrycad | 1392 | 6 | — | 0060-pro.js |
| left3d | 1400 | 6 | — | 0060-pro.js |
| reviewApi | 1430 | 4 | — | 0060-pro.js |
| reviewRec | 1434 | 1 | — | 0060-pro.js |
| installTime | 1442 | 6 | — | 0060-pro.js |
| reviewWhy | 1449 | 22 | — | 0060-pro.js |
| reviewMoment | 1472 | 6 | — | 0060-pro.js |
| askReview | 1478 | 6 | — | 0060-pro.js |
| reviewNote | 1484 | 1 | — | 0060-pro.js |
| noteUse | 1490 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1495 | 9 | — | 0060-pro.js |
| reviewDone | 1505 | 7 | — | 0060-pro.js |
| decimalsOnly | 1519 | 1 | — | 0060-pro.js |
| withFraction | 1521 | 1 | — | 0060-pro.js |
| optsFor | 1522 | 4 | — | 0060-pro.js |
| addNotes | 1529 | 4 | — | 0060-pro.js |
| exactBeside | 1536 | 4 | — | 0060-pro.js |
| plainerForms | 1540 | 18 | — | 0060-pro.js |
| engineOpts | 1558 | 7 | — | 0060-pro.js |
| timeLimit | 1588 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1606 | 14 | — | 0070-history.js |
| histLineCheck | 1648 | 16 | — | 0070-history.js |
| validAnsNo | 1664 | 1 | — | 0070-history.js |
| histNoOf | 1682 | 1 | — | 0070-history.js |
| numberLines | 1685 | 6 | histNo | 0070-history.js |
| ansSkip | 1700 | 1 | — | 0070-history.js |
| setAnsNos | 1709 | 4 | ansNos | 0070-history.js |
| ansOf | 1715 | 13 | — | 0070-history.js |
| ansFollowHistory | 1730 | 9 | — | 0070-history.js |
| ansOfNow | 1740 | 7 | — | 0070-history.js |
| keepAsAns | 1749 | 15 | — | 0070-history.js |
| ansAgain | 1764 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1787 | 6 | — | 0070-history.js |
| ansNowAt | 1794 | 6 | — | 0070-history.js |
| toAsk | 1815 | 1 | — | 0070-history.js |
| askUses | 1816 | 16 | — | 0070-history.js |
| saveHistoryNow | 1833 | 1 | — | 0070-history.js |
| trimHistory | 1836 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1895 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1901 | 1 | — | 0080-elements-1.js |
| histUser | 1902 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1903 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1929 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1944 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1955 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1977 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1983 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2002 | 1 | — | 0080-elements-1.js |
| pinchApply | 2005 | 9 | — | 0080-elements-1.js |
| freezeLong | 2018 | 9 | — | 0080-elements-1.js |
| thawLong | 2027 | 1 | — | 0080-elements-1.js |
| bindPinch | 2028 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2138 | 1 | — | 0080-elements-1.js |
| makeKey | 2177 | 46 | — | 0080-elements-1.js |
| bindPress | 2226 | 25 | — | 0080-elements-1.js |
| openVarPop | 2254 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2266 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2272 | 1 | — | 0080-elements-1.js |
| symPage | 2276 | 23 | — | 0080-elements-1.js |
| symFields | 2300 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2317 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2363 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2386 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2387 | 12 | — | 0080-elements-1.js |
| foldKeys | 2406 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2422 | 35 | — | 0080-elements-1.js |
| setPage | 2457 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2470 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2483 | 9 | — | 0080-elements-1.js |
| progOn | 2503 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2504 | 4 | — | 0080-elements-1.js |
| progType | 2509 | 7 | — | 0080-elements-1.js |
| progInt | 2517 | 5 | — | 0080-elements-1.js |
| progParts | 2522 | 11 | — | 0080-elements-1.js |
| progBand | 2534 | 10 | progEl | 0080-elements-1.js |
| progSave | 2544 | 1 | — | 0080-elements-1.js |
| rpnClean | 2560 | 10 | — | 0080-elements-1.js |
| rpnItem | 2571 | 8 | — | 0080-elements-1.js |
| rpnLine | 2580 | 1 | — | 0080-elements-1.js |
| rpnFill | 2582 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2589 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2596 | 1 | — | 0080-elements-1.js |
| rpnSave | 2598 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2599 | 1 | — | 0080-elements-1.js |
| rpnKey | 2603 | 7 | — | 0080-elements-1.js |
| rpnArg | 2613 | 14 | — | 0080-elements-1.js |
| rpnWork | 2630 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2640 | 1 | — | 0080-elements-1.js |
| rpnTake | 2641 | 16 | — | 0080-elements-1.js |
| rpnOp | 2657 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2682 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2693 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2704 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2710 | 7 | — | 0080-elements-1.js |
| rpnShown | 2721 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2734 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2763 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2766 | 6 | — | 0080-elements-1.js |
| progRefresh | 2773 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2778 | 37 | — | 0080-elements-1.js |
| offerUndo | 2824 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2829 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2847 | 6 | — | 0080-elements-1.js |
| nfOpts | 2857 | 1 | — | 0080-elements-1.js |
| tgt | 2861 | 1 | — | 0080-elements-1.js |
| boxed | 2861 | 1 | — | 0080-elements-1.js |
| targetChanged | 2864 | 1 | — | 0080-elements-1.js |
| boxSelected | 2866 | 1 | — | 0080-elements-1.js |
| stepOver | 2868 | 1 | — | 0080-elements-1.js |
| insert | 2869 | 34 | — | 0080-elements-1.js |
| naturalKey | 2908 | 17 | — | 0080-elements-1.js |
| naturalMove | 2927 | 11 | — | 0080-elements-1.js |
| mlOn | 2946 | 1 | — | 0080-elements-1.js |
| mlSetup | 2957 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2988 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2990 | 1 | — | 0080-elements-1.js |
| mlFromField | 2994 | 22 | — | 0080-elements-1.js |
| mlPlain | 3016 | 5 | — | 0080-elements-1.js |
| mlChanged | 3023 | 9 | — | 0080-elements-1.js |
| mlText | 3032 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3033 | 2 | — | 0080-elements-1.js |
| mlWords | 3036 | 5 | — | 0080-elements-1.js |
| mlInsert | 3042 | 14 | — | 0080-elements-1.js |
| mlAction | 3057 | 8 | — | 0080-elements-1.js |
| action | 3065 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3155 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3274 | 14 | — | 0080-elements-1.js |
| autosize | 3288 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3310 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3317 | 15 | — | 0080-elements-1.js |
| revealX | 3332 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3355 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3390 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3391 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3427 | 1 | — | 0086-key-modes.js |
| kmParen | 3429 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3435 | 5 | — | 0086-key-modes.js |
| kmBuild | 3440 | 12 | — | 0086-key-modes.js |
| firstModes | 3453 | 5 | — | 0086-key-modes.js |
| kmTitle | 3458 | 1 | — | 0086-key-modes.js |
| kmChoose | 3459 | 5 | — | 0086-key-modes.js |
| kmSet | 3464 | 4 | — | 0086-key-modes.js |
| kmSync | 3469 | 23 | — | 0086-key-modes.js |
| kmLeave | 3493 | 1 | — | 0086-key-modes.js |
| focusExpr | 3494 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3508 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3527 | 9 | — | 0090-elements-2.js |
| givenExpr | 3543 | 23 | — | 0090-elements-2.js |
| normalizeField | 3566 | 7 | — | 0090-elements-2.js |
| noteField | 3583 | 9 | — | 0090-elements-2.js |
| stepField | 3592 | 13 | — | 0090-elements-2.js |
| syncTyping | 3607 | 1 | — | 0090-elements-2.js |
| exprChanged | 3608 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3629 | 1 | — | 0090-elements-2.js |
| asRead | 3630 | 1 | — | 0090-elements-2.js |
| treeProblem | 3632 | 23 | — | 0090-elements-2.js |
| isOpen | 3656 | 1 | — | 0090-elements-2.js |
| updateMathView | 3660 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3693 | 9 | — | 0090-elements-2.js |
| mathMarks | 3705 | 9 | — | 0090-elements-2.js |
| naturalSource | 3718 | 8 | — | 0090-elements-2.js |
| revealAt | 3726 | 10 | — | 0090-elements-2.js |
| revealIn | 3737 | 5 | — | 0090-elements-2.js |
| inputNotes | 3787 | 72 | — | 0090-elements-2.js |
| withNotes | 3861 | 10 | — | 0090-elements-2.js |
| previewFor | 3873 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3898 | 9 | — | 0090-elements-2.js |
| previewRefs | 3910 | 9 | — | 0090-elements-2.js |
| runPreview | 3919 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3958 | 17 | — | 0090-elements-2.js |
| resultOf | 3977 | 1 | — | 0090-elements-2.js |
| shownText | 3978 | 6 | — | 0090-elements-2.js |
| displayResult | 3984 | 7 | — | 0090-elements-2.js |
| copyResultText | 3993 | 5 | — | 0090-elements-2.js |
| latexOf | 4001 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4035 | 20 | — | 0090-elements-2.js |
| ungroupText | 4057 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4063 | 4 | — | 0090-elements-2.js |
| resultText | 4067 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4078 | 40 | — | 0090-elements-2.js |
| supText | 4131 | 1 | — | 0090-elements-2.js |
| topApprox | 4133 | 13 | — | 0090-elements-2.js |
| answerWords | 4149 | 6 | — | 0090-elements-2.js |
| resultLines | 4156 | 7 | — | 0090-elements-2.js |
| hasUnits | 4164 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4170 | 7 | — | 0090-elements-2.js |
| numberNodes | 4180 | 41 | — | 0090-elements-2.js |
| plainInto | 4222 | 14 | — | 0090-elements-2.js |
| groupText | 4242 | 14 | — | 0090-elements-2.js |
| mathWords | 4260 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4324 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4355 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4392 | 7 | — | 0090-elements-2.js |
| showResult | 4399 | 20 | — | 0090-elements-2.js |
| showReply | 4419 | 1 | — | 0090-elements-2.js |
| fitLines | 4422 | 33 | — | 0090-elements-2.js |
| isMathWord | 4458 | 1 | — | 0090-elements-2.js |
| mathResult | 4461 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4672 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4673 | 6 | — | 0090-elements-2.js |
| argName | 4759 | 8 | — | 0090-elements-2.js |
| argNames | 4767 | 1 | — | 0090-elements-2.js |
| kindText | 4768 | 7 | — | 0090-elements-2.js |
| localMessage | 4777 | 16 | — | 0090-elements-2.js |
| sayable | 4801 | 1 | — | 0090-elements-2.js |
| POLE | 4802 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4803 | 1 | — | 0090-elements-2.js |
| typedCall | 4805 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4809 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4820 | 1 | — | 0100-giac-1.js |
| casKind | 4824 | 4 | — | 0100-giac-1.js |
| lateReply | 4828 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4830 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4843 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4844 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4854 | 7 | — | 0100-giac-1.js |
| casHint | 4862 | 13 | — | 0100-giac-1.js |
| casLoad | 4878 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4882 | 9 | — | 0100-giac-1.js |
| casFailText | 4893 | 1 | — | 0100-giac-1.js |
| casPlain | 4900 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4901 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4906 | 6 | — | 0100-giac-1.js |
| casChecks | 4915 | 1 | — | 0100-giac-1.js |
| casSame | 4916 | 1 | — | 0100-giac-1.js |
| casClose | 4916 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4917 | 1 | — | 0100-giac-1.js |
| casCheck | 4917 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4924 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4954 | 21 | — | 0100-giac-1.js |
| casAngled | 4980 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4986 | 16 | — | 0100-giac-1.js |
| casSigned | 5005 | 9 | — | 0100-giac-1.js |
| casTry | 5015 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5163 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5186 | 64 | — | 0100-giac-1.js |
| whyNone | 5251 | 6 | — | 0100-giac-1.js |
| topArgs | 5258 | 10 | — | 0100-giac-1.js |
| orderNote | 5270 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5273 | 1 | — | 0100-giac-1.js |
| engineForm | 5274 | 1 | — | 0100-giac-1.js |
| exactAgain | 5285 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5296 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5334 | 15 | — | 0100-giac-1.js |
| quantityName | 5349 | 1 | — | 0100-giac-1.js |
| dimText | 5351 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5363 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5373 | 11 | — | 0100-giac-1.js |
| targetOf | 5384 | 19 | — | 0100-giac-1.js |
| dimSum | 5404 | 1 | — | 0100-giac-1.js |
| powersOf | 5405 | 1 | — | 0100-giac-1.js |
| sourceOf | 5407 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5426 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5427 | 1 | — | 0100-giac-1.js |
| otherKind | 5428 | 1 | — | 0100-giac-1.js |
| nearKind | 5431 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5481 | 25 | — | 0100-giac-1.js |
| showPreview | 5514 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5526 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5527 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5528 | 39 | — | 0100-giac-1.js |
| inchHint | 5570 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5584 | 1 | — | 0100-giac-1.js |
| symbolNote | 5587 | 21 | — | 0100-giac-1.js |
| inNote | 5609 | 4 | — | 0100-giac-1.js |
| inchNote | 5613 | 10 | — | 0100-giac-1.js |
| cutMessage | 5624 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5646 | 1 | — | 0100-giac-1.js |
| fieldStep | 5647 | 1 | — | 0100-giac-1.js |
| later | 5648 | 1 | — | 0100-giac-1.js |
| waits | 5649 | 1 | — | 0100-giac-1.js |
| commit | 5670 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5689 | 7 | — | 0100-giac-1.js |
| exactCame | 5699 | 3 | — | 0100-giac-1.js |
| commitWork | 5702 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5988 | 1 | — | 0100-giac-1.js |
| keptStale | 5989 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5993 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5997 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6007 | 12 | — | 0100-giac-1.js |
| keepLine | 6019 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6060 | 20 | — | 0100-giac-1.js |
| releaseKept | 6082 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6114 | 1 | — | 0100-giac-1.js |
| keptCut | 6121 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6172 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6197 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6229 | 16 | — | 0100-giac-1.js |
| definitionMade | 6245 | 27 | — | 0100-giac-1.js |
| setInput | 6272 | 12 | — | 0100-giac-1.js |
| hasAns | 6290 | 1 | — | 0110-giac-2.js |
| ansResolved | 6291 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6312 | 7 | — | 0110-giac-2.js |
| announce | 6344 | 7 | — | 0110-giac-2.js |
| formBoxes | 6377 | 1 | — | 0110-giac-2.js |
| cfRow | 6379 | 1 | — | 0110-giac-2.js |
| cfCol | 6380 | 1 | — | 0110-giac-2.js |
| cfOp | 6381 | 1 | — | 0110-giac-2.js |
| cfBig | 6382 | 1 | — | 0110-giac-2.js |
| cfT | 6383 | 1 | — | 0110-giac-2.js |
| cfLbl | 6384 | 1 | — | 0110-giac-2.js |
| textWidth | 6484 | 1 | — | 0110-giac-2.js |
| cfTeX | 6486 | 1 | — | 0110-giac-2.js |
| renderTeX | 6487 | 4 | — | 0110-giac-2.js |
| scanBox | 6495 | 11 | — | 0110-giac-2.js |
| boxText | 6507 | 5 | — | 0110-giac-2.js |
| asUnknown | 6515 | 5 | — | 0110-giac-2.js |
| formUnknown | 6523 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6525 | 9 | — | 0110-giac-2.js |
| formVar | 6535 | 5 | — | 0110-giac-2.js |
| formValue | 6540 | 10 | — | 0110-giac-2.js |
| eqNames | 6551 | 4 | — | 0110-giac-2.js |
| countEq | 6555 | 1 | — | 0110-giac-2.js |
| formProblems | 6557 | 36 | — | 0110-giac-2.js |
| formMissing | 6594 | 9 | — | 0110-giac-2.js |
| openForm | 6604 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6727 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6789 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6813 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6863 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6867 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6902 | 7 | — | 0110-giac-2.js |
| showCellPos | 6909 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6914 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6943 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6953 | 1 | — | 0110-giac-2.js |
| buildEquations | 6954 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6988 | 2 | — | 0110-giac-2.js |
| removeEquation | 6990 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7001 | 6 | — | 0110-giac-2.js |
| eqSide | 7008 | 5 | — | 0110-giac-2.js |
| solveExpr | 7013 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7027 | 4 | — | 0110-giac-2.js |
| closeForm | 7031 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7043 | 4 | — | 0110-giac-2.js |
| focusBox | 7050 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7059 | 11 | — | 0110-giac-2.js |
| formEnter | 7073 | 17 | — | 0110-giac-2.js |
| formChanged | 7090 | 68 | — | 0110-giac-2.js |
| revealResult | 7162 | 14 | — | 0110-giac-2.js |
| formInsert | 7177 | 17 | — | 0110-giac-2.js |
| formCalculate | 7194 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7227 | 8 | — | 0110-giac-2.js |
| formRestore | 7235 | 8 | — | 0110-giac-2.js |
| formRemember | 7244 | 19 | — | 0110-giac-2.js |
| keepDraft | 7266 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7271 | 5 | — | 0110-giac-2.js |
| formStep | 7277 | 14 | — | 0110-giac-2.js |
| formClear | 7291 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7302 | 23 | — | 0110-giac-2.js |
| matrixCells | 7326 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7336 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7349 | 8 | — | 0110-giac-2.js |
| tableIn | 7366 | 18 | — | 0110-giac-2.js |
| splitRow | 7384 | 1 | — | 0110-giac-2.js |
| pasteValue | 7391 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7399 | 10 | — | 0110-giac-2.js |
| pastedValues | 7410 | 7 | — | 0110-giac-2.js |
| pastedCells | 7418 | 8 | — | 0110-giac-2.js |
| pasteText | 7428 | 6 | — | 0110-giac-2.js |
| clipApi | 7437 | 1 | — | 0110-giac-2.js |
| clipShow | 7440 | 4 | — | 0110-giac-2.js |
| clipLook | 7444 | 8 | — | 0110-giac-2.js |
| clipPaste | 7452 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7465 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7534 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7543 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7572 | 27 | — | 0110-giac-2.js |
| parseBlock | 7600 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7614 | 21 | — | 0110-giac-2.js |
| formPaste | 7635 | 28 | — | 0110-giac-2.js |
| splitTop | 7665 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7676 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7719 | 9 | — | 0110-giac-2.js |
| hasX | 7734 | 1 | — | 0110-giac-2.js |
| r6 | 7735 | 1 | — | 0110-giac-2.js |
| eqVars | 7736 | 4 | — | 0110-giac-2.js |
| formGraphable | 7740 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7760 | 12 | — | 0110-giac-2.js |
| around | 7772 | 1 | — | 0110-giac-2.js |
| pairText | 7773 | 1 | — | 0110-giac-2.js |
| formGraph | 7774 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7858 | 11 | — | 0120-giac-3.js |
| plotSystem | 7870 | 15 | — | 0120-giac-3.js |
| matrixRows | 7896 | 15 | — | 0120-giac-3.js |
| graphRoute | 7911 | 39 | — | 0120-giac-3.js |
| graphOf | 7950 | 23 | — | 0120-giac-3.js |
| graphLabel | 7974 | 2 | — | 0120-giac-3.js |
| plottable | 7981 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7990 | 1 | — | 0120-giac-3.js |
| beforeClose | 7992 | 4 | — | 0120-giac-3.js |
| selectBox | 7998 | 17 | — | 0120-giac-3.js |
| firstPart | 8017 | 1 | — | 0120-giac-3.js |
| referenceParts | 8031 | 1 | — | 0120-giac-3.js |
| referenceText | 8032 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8033 | 1 | — | 0120-giac-3.js |
| lineRefs | 8035 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8036 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8063 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8085 | 1 | — | 0120-giac-3.js |
| asValue | 8088 | 1 | — | 0120-giac-3.js |
| refsPut | 8090 | 23 | — | 0120-giac-3.js |
| putAns | 8119 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8130 | 1 | — | 0120-giac-3.js |
| isOwnName | 8141 | 1 | — | 0120-giac-3.js |
| ansApart | 8142 | 1 | — | 0120-giac-3.js |
| ansFixed | 8143 | 12 | — | 0120-giac-3.js |
| ansNot | 8155 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8169 | 1 | — | 0120-giac-3.js |
| hasConstant | 8202 | 4 | — | 0120-giac-3.js |
| rowValue | 8207 | 9 | — | 0120-giac-3.js |
| insertText | 8220 | 1 | — | 0120-giac-3.js |
| wrapValue | 8221 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8224 | 7 | — | 0120-giac-3.js |
| roundHowText | 8232 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8238 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8244 | 1 | — | 0120-giac-3.js |
| sureZeros | 8249 | 5 | — | 0120-giac-3.js |
| farFrom | 8255 | 8 | — | 0120-giac-3.js |
| halfUlp | 8264 | 1 | — | 0120-giac-3.js |
| keptValue | 8272 | 10 | — | 0120-giac-3.js |
| applyUnc | 8284 | 1 | — | 0120-giac-3.js |
| settlePM | 8289 | 1 | — | 0120-giac-3.js |
| settleUnc | 8294 | 23 | — | 0120-giac-3.js |
| pmRight | 8334 | 1 | — | 0120-giac-3.js |
| lossKind | 8335 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8350 | 1 | — | 0120-giac-3.js |
| lossFound | 8354 | 18 | — | 0120-giac-3.js |
| settleLoss | 8374 | 35 | — | 0120-giac-3.js |
| lossPreview | 8411 | 6 | — | 0120-giac-3.js |
| decParts | 8419 | 1 | — | 0120-giac-3.js |
| sigDigits | 8421 | 1 | — | 0120-giac-3.js |
| roundSig | 8423 | 1 | — | 0120-giac-3.js |
| decAgree | 8425 | 1 | — | 0120-giac-3.js |
| curPrecision | 8427 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8431 | 1 | — | 0120-giac-3.js |
| ansBack | 8447 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8465 | 1 | — | 0120-giac-3.js |
| bigGet | 8471 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8474 | 1 | — | 0120-giac-3.js |
| bigTried | 8475 | 1 | — | 0120-giac-3.js |
| hpGet | 8476 | 1 | — | 0120-giac-3.js |
| selUnc | 8480 | 5 | — | 0120-giac-3.js |
| lineUsable | 8486 | 1 | — | 0120-giac-3.js |
| refApprox | 8488 | 7 | — | 0120-giac-3.js |
| refineRefs | 8499 | 36 | — | 0120-giac-3.js |
| askExact | 8545 | 8 | — | 0120-giac-3.js |
| askValue | 8553 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8563 | 23 | — | 0120-giac-3.js |
| knowSure | 8588 | 26 | — | 0120-giac-3.js |
| sureRefs | 8615 | 6 | — | 0120-giac-3.js |
| lineAgain | 8626 | 1 | — | 0120-giac-3.js |
| ungrouped | 8627 | 1 | — | 0120-giac-3.js |
| bigExact | 8628 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8669 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8681 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8687 | 4 | — | 0120-giac-3.js |
| insertResult | 8692 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8731 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8740 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8742 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8748 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8749 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8757 | 1 | — | 0120-giac-3.js |
| renderHistory | 8765 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8804 | 4 | — | 0120-giac-3.js |
| drawOlder | 8808 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8823 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8827 | 12 | — | 0120-giac-3.js |
| historyItem | 8840 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8903 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8929 | 16 | — | 0120-giac-3.js |
| oneItems | 8952 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8953 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8954 | 11 | — | 0120-giac-3.js |
| oneLines | 8965 | 14 | — | 0120-giac-3.js |
| edgeFade | 8981 | 6 | — | 0120-giac-3.js |
| fadeSel | 8991 | 1 | — | 0120-giac-3.js |
| fadesIn | 8992 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9005 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9017 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9048 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9100 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9101 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9109 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9144 | 1 | — | 0120-giac-3.js |
| historyMenu | 9145 | 93 | — | 0120-giac-3.js |
| functionOfX | 9241 | 8 | — | 0120-giac-3.js |
| outerParens | 9250 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9269 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9328 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9338 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9348 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9361 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9366 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9378 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9380 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9393 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9396 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9416 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9422 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9423 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9430 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9460 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9461 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9465 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9483 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9601 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9648 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9839 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9901 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9936 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9957 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11071 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11085 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11088 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11094 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11095 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11112 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11116 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11117 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11129 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11139 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11201 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11241 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11374 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11416 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11423 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11424 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11436 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11437 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11438 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11439 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11445 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11471 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11485 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11492 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11508 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11576 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11618 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11627 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11636 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11645 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11655 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11671 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11679 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11685 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11701 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11706 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11718 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11719 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11721 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11724 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11730 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11743 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11744 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11746 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11753 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11771 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11782 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11787 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11801 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11817 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11824 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11832 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11833 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11882 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11884 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11931 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11949 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11957 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11978 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11979 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11992 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12008 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12042 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12056 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12063 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12064 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12076 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12081 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12242 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12252 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12270 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12279 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12300 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12306 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12327 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12333 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12343 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12358 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12390 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12395 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12434 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12464 | 4 | — | 0150-a-line-of-the.js |
| layers | 12468 | 17 | — | 0150-a-line-of-the.js |
| panel | 12487 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12532 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12607 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12615 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12632 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12683 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12713 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12740 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12745 | 14 | — | 0160-examples.js |
| runStarter | 12759 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12769 | 1 | — | 0160-examples.js |
| useExample | 12911 | 4 | — | 0160-examples.js |
| openExamples | 12915 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12951 | 8 | — | 0170-catalogs.js |
| readCatalog | 12959 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13013 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13021 | 7 | — | 0170-catalogs.js |
| catName | 13069 | 1 | — | 0170-catalogs.js |
| openCatalog | 13231 | 68 | — | 0170-catalogs.js |
| localName | 13304 | 8 | — | 0170-catalogs.js |
| catalogRow | 13312 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13352 | 6 | — | 0170-catalogs.js |
| argSep | 13360 | 1 | — | 0170-catalogs.js |
| syntaxText | 13361 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13372 | 4 | — | 0170-catalogs.js |
| useItem | 13376 | 5 | — | 0170-catalogs.js |
| unitText | 13419 | 5 | — | 0170-catalogs.js |
| loadSugData | 13424 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13431 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13459 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13475 | 15 | — | 0170-catalogs.js |
| unitsIn | 13492 | 14 | — | 0170-catalogs.js |
| unitNote | 13506 | 1 | — | 0170-catalogs.js |
| conversionChips | 13534 | 13 | — | 0170-catalogs.js |
| nameChips | 13549 | 40 | — | 0170-catalogs.js |
| unitCategory | 13590 | 4 | — | 0170-catalogs.js |
| showSuggest | 13594 | 11 | — | 0170-catalogs.js |
| applySuggest | 13606 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13633 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13675 | 62 | — | 0170-catalogs.js |
| argContext | 13743 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13761 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13798 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13830 | 1 | — | 0180-plot.js |
| topParts | 13832 | 12 | — | 0180-plot.js |
| topEquals | 13845 | 9 | — | 0180-plot.js |
| polarText | 13855 | 1 | — | 0180-plot.js |
| lineItems | 13857 | 28 | — | 0180-plot.js |
| equal2dKey | 13889 | 1 | — | 0180-plot.js |
| equal2dFor | 13890 | 9 | — | 0180-plot.js |
| plotItems | 13899 | 7 | — | 0180-plot.js |
| itemDefines | 13909 | 1 | — | 0180-plot.js |
| boxKind | 13924 | 1 | — | 0180-plot.js |
| tRange | 13926 | 1 | — | 0180-plot.js |
| sampleCurve | 13928 | 28 | — | 0180-plot.js |
| marchCells | 13958 | 48 | — | 0180-plot.js |
| gridAxis | 14006 | 1 | — | 0180-plot.js |
| computeImplicit | 14008 | 50 | — | 0180-plot.js |
| implicitWindow | 14059 | 8 | — | 0180-plot.js |
| shownExpr | 14070 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14082 | 1 | — | 0190-sliders.js |
| fkLetters | 14085 | 4 | — | 0190-sliders.js |
| sliderLetters | 14089 | 10 | — | 0190-sliders.js |
| withSliders | 14100 | 4 | — | 0190-sliders.js |
| sliderOf | 14107 | 9 | — | 0190-sliders.js |
| sliderSet | 14116 | 5 | — | 0190-sliders.js |
| sliderValues | 14121 | 5 | — | 0190-sliders.js |
| sliderShown | 14126 | 1 | — | 0190-sliders.js |
| sliderBox | 14129 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14257 | 22 | — | 0190-sliders.js |
| sliderGif | 14281 | 39 | — | 0190-sliders.js |
| frameWithBand | 14321 | 12 | — | 0190-sliders.js |
| closedCurve | 14335 | 6 | — | 0190-sliders.js |
| selfCrossings | 14347 | 35 | — | 0190-sliders.js |
| crossesItself | 14382 | 40 | — | 0190-sliders.js |
| polarCover | 14431 | 42 | — | 0190-sliders.js |
| overlapShare | 14473 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14513 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14544 | 1 | — | 0190-sliders.js |
| curveValue | 14545 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14566 | 23 | — | 0190-sliders.js |
| computeCurves | 14589 | 12 | — | 0190-sliders.js |
| curvesBox | 14602 | 8 | — | 0190-sliders.js |
| drawCurves | 14610 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14630 | 10 | — | 0190-sliders.js |
| openPlot | 14640 | 213 | — | 0190-sliders.js |
| openPlotWith | 14861 | 30 | — | 0190-sliders.js |
| askEngine | 14896 | 4 | — | 0190-sliders.js |
| askNumber | 14905 | 4 | — | 0190-sliders.js |
| askText | 14911 | 1 | — | 0190-sliders.js |
| withoutC | 14915 | 8 | — | 0190-sliders.js |
| applyPending | 14924 | 45 | — | 0190-sliders.js |
| compute | 14969 | 98 | — | 0190-sliders.js |
| autoView | 15067 | 50 | — | 0190-sliders.js |
| ctlRoom | 15118 | 4 | — | 0190-sliders.js |
| withoutRoom | 15123 | 5 | — | 0190-sliders.js |
| gifRoom | 15129 | 5 | — | 0190-sliders.js |
| niceStep | 15134 | 6 | — | 0190-sliders.js |
| fmt | 15141 | 7 | — | 0190-sliders.js |
| gridValues | 15150 | 8 | — | 0190-sliders.js |
| viewOk | 15159 | 4 | — | 0190-sliders.js |
| draw | 15163 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15274 | 27 | — | 0190-sliders.js |
| shortValue | 15303 | 10 | — | 0190-sliders.js |
| zoom | 15313 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15344 | 134 | — | 0190-sliders.js |
| showPoint | 15478 | 22 | — | 0190-sliders.js |
| setItems | 15501 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15533 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15581 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15582 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15587 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15603 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15607 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15608 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15623 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15652 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15662 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15687 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15748 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15753 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15754 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15756 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15760 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15771 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15782 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15792 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15818 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15836 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15860 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15872 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15881 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15884 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15886 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15894 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15914 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15937 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15945 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15947 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15961 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15989 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15995 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16010 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16018 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16020 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16040 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16063 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16069 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16076 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16098 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16129 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16135 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16145 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16177 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16197 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16199 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16209 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16227 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16235 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16242 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16259 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16271 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16284 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16286 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16291 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16297 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16298 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16300 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16301 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16308 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16318 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16326 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16378 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16383 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16391 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16406 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16438 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16507 | 65 | — | 0230-area.js |
| syncAreaBox | 16573 | 8 | — | 0230-area.js |
| setAreaOpen | 16583 | 11 | — | 0230-area.js |
| revToggled | 16596 | 11 | — | 0230-area.js |
| revFailed | 16615 | 6 | — | 0230-area.js |
| revLit | 16621 | 1 | — | 0230-area.js |
| revTo3d | 16622 | 25 | — | 0230-area.js |
| revHint | 16649 | 13 | — | 0230-area.js |
| revReady | 16664 | 7 | — | 0230-area.js |
| buildShapes | 16675 | 27 | — | 0230-area.js |
| buildShapes2d | 16702 | 1 | — | 0230-area.js |
| drawShape2d | 16705 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16717 | 23 | — | 0230-area.js |
| areaG | 16740 | 1 | — | 0230-area.js |
| areaTyped | 16744 | 1 | — | 0230-area.js |
| areaPairChanged | 16745 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16817 | 16 | — | 0230-area.js |
| findCrossings | 16837 | 44 | — | 0230-area.js |
| crossingsOver | 16884 | 12 | — | 0230-area.js |
| niceNumber | 16898 | 14 | — | 0230-area.js |
| short | 16912 | 1 | — | 0230-area.js |
| splitRoots | 16914 | 8 | — | 0230-area.js |
| computeArea | 16925 | 12 | — | 0230-area.js |
| areaNotDrawn | 16938 | 10 | — | 0230-area.js |
| areaKey | 16949 | 4 | — | 0230-area.js |
| showAreaMode | 16953 | 7 | — | 0230-area.js |
| setAreaMode | 16960 | 11 | — | 0230-area.js |
| revealArea | 16972 | 9 | — | 0230-area.js |
| computeAreaOnly | 16982 | 95 | — | 0230-area.js |
| seriesY | 17079 | 11 | — | 0230-area.js |
| drawArea | 17090 | 88 | — | 0230-area.js |
| fmtK | 17179 | 5 | — | 0230-area.js |
| revState | 17185 | 4 | — | 0230-area.js |
| revUndoable | 17189 | 12 | — | 0230-area.js |
| revRestore | 17201 | 7 | — | 0230-area.js |
| revOpen | 17209 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17228 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17229 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17231 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17236 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17248 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17251 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17264 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17279 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17328 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17335 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17342 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17353 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17376 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17397 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17411 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17421 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17425 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17480 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17482 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17628 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17655 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17746 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17892 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17924 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17937 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17953 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17954 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17956 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17968 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17981 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17988 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17992 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18003 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18209 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18226 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18392 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18410 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18413 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18437 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18457 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18464 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18489 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18502 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18568 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18681 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18716 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18729 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18759 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18781 | 1 | — | 0260-volume.js |
| shapeTo3d | 18783 | 7 | — | 0260-volume.js |
| buildVolume3d | 18790 | 146 | — | 0260-volume.js |
| volumeAuto | 18938 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18950 | 7 | — | 0260-volume.js |
| drawSphere | 18959 | 26 | — | 0260-volume.js |
| clearVolume | 18986 | 8 | — | 0260-volume.js |
| setVolumeShade | 18996 | 15 | — | 0260-volume.js |
| solidNow | 19019 | 7 | — | 0260-volume.js |
| showSolidValues | 19026 | 17 | — | 0260-volume.js |
| solidRefresh | 19044 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19049 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19056 | 30 | — | 0260-volume.js |
| volumeSetup | 19087 | 10 | — | 0260-volume.js |
| realRegion | 19107 | 10 | — | 0260-volume.js |
| findRealRegion | 19117 | 58 | — | 0260-volume.js |
| signChanges | 19176 | 9 | — | 0260-volume.js |
| polar | 19185 | 1 | — | 0260-volume.js |
| regionExpr | 19188 | 6 | — | 0260-volume.js |
| regionNumeric | 19196 | 10 | — | 0260-volume.js |
| regionDigits | 19207 | 1 | — | 0260-volume.js |
| regionExact | 19213 | 1 | — | 0260-volume.js |
| regionIntegral | 19216 | 8 | — | 0260-volume.js |
| aboutValue | 19225 | 1 | — | 0260-volume.js |
| computeVolume | 19228 | 32 | — | 0260-volume.js |
| encOffer | 19263 | 9 | — | 0260-volume.js |
| computeSurface | 19274 | 71 | — | 0260-volume.js |
| encD | 19368 | 1 | — | 0260-volume.js |
| encGrid | 19370 | 5 | — | 0260-volume.js |
| encParts | 19376 | 22 | — | 0260-volume.js |
| encEdge | 19400 | 14 | — | 0260-volume.js |
| nearSimples | 19415 | 12 | — | 0260-volume.js |
| nearSimple | 19427 | 1 | — | 0260-volume.js |
| shiftSq | 19429 | 1 | — | 0260-volume.js |
| encValues | 19431 | 1 | — | 0260-volume.js |
| encRound | 19433 | 39 | — | 0260-volume.js |
| encRect | 19474 | 33 | — | 0260-volume.js |
| encSum | 19509 | 28 | — | 0260-volume.js |
| encNumeric | 19539 | 6 | — | 0260-volume.js |
| encText | 19546 | 12 | — | 0260-volume.js |
| encExpr | 19560 | 13 | — | 0260-volume.js |
| encIntegral | 19575 | 20 | — | 0260-volume.js |
| encRegion | 19598 | 34 | — | 0260-volume.js |
| computeEnclosed | 19633 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19723 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19724 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19737 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19749 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19770 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19772 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19872 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19945 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19962 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19962 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19964 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19972 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19987 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19995 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20001 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20036 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20046 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20058 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20142 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20148 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20157 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20236 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20238 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20247 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20272 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20303 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20369 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20389 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20402 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20413 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20414 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20420 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20478 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20479 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20479 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20480 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20481 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20482 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20483 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20520 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20534 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20535 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20541 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20565 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20574 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20609 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20616 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20619 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20626 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20644 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20651 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20679 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20686 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20691 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20692 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20882 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20895 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20945 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20953 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20969 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21003 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21021 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21022 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21029 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21035 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21047 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21052 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21067 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21086 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21107 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21157 | 10 | — | 0290-3d-plot-1.js |
| labText | 21168 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21171 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21172 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21183 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21198 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21203 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21222 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21237 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21266 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21268 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21270 | 1 | — | 0290-3d-plot-1.js |
| digits | 21272 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21282 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21286 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21293 | 29 | — | 0290-3d-plot-1.js |
| digText | 21323 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21332 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21334 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21336 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21340 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21352 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21432 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21441 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21457 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21464 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21637 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21664 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21693 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21714 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21726 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21739 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21752 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21810 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21813 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21842 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21920 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21951 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21992 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22037 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22044 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22050 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22059 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22064 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22070 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22071 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22072 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22076 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22077 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22078 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22086 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22138 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22162 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22219 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22249 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22282 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22306 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22313 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22372 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22379 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22590 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22609 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22652 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22655 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22656 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22658 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22662 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22668 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22783 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22832 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22852 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22987 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23000 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23057 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23178 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23343 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23386 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23587 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23608 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23610 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23621 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23640 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23671 | 1 | — | 0310-3d-plot-3.js |
| pp | 23673 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23676 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23683 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23693 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23700 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23738 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23778 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23786 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23793 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23823 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23825 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23832 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23849 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23863 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23938 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24053 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24123 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24152 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24205 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24230 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24289 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24301 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24553 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24557 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25344 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25357 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25378 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25409 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25629 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25630 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25632 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25641 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25642 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25644 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25647 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25648 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25654 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25665 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25666 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25679 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25712 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25726 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25746 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25769 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25793 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25813 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25830 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25835 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25841 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25855 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25856 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25873 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25899 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25910 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25934 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25947 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25974 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26517 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26523 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26525 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26544 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26602 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26606 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26612 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26620 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26633 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26838 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26900 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26903 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26906 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26907 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26908 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26934 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26941 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26953 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26962 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26982 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27005 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27011 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27015 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27034 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27072 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27116 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27150 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27152 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27153 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27159 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27161 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27173 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27186 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27198 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27209 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27228 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27241 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27263 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27270 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27282 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27287 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27332 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27360 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27375 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27423 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27646 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27671 | 14 | — | 0380-user-definitions.js |
| noteNames | 27686 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27705 | 8 | — | 0380-user-definitions.js |
| noArgument | 27714 | 1 | — | 0380-user-definitions.js |
| savedForm | 27716 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27721 | 30 | — | 0380-user-definitions.js |
| renameDef | 27755 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27766 | 5 | — | 0380-user-definitions.js |
| defsNow | 27772 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27778 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27794 | 1 | — | 0380-user-definitions.js |
| openDefs | 27795 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27950 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27958 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27977 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28005 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28015 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28016 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28025 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28036 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28046 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28090 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28111 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28123 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28136 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28149 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28150 | 28 | — | 0400-history-search-selection.js |
| selKey | 28183 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28184 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28208 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28233 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28241 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28270 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28278 | 12 | — | 0400-history-search-selection.js |
| selMore | 28290 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28363 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28368 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28380 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28381 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28397 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28406 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28436 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28450 | 7 | — | 0410-memory-keys.js |
| showMemory | 28457 | 10 | — | 0410-memory-keys.js |
| memOp | 28473 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28492 | 1 | — | 0410-memory-keys.js |
| memRecall | 28501 | 3 | — | 0410-memory-keys.js |
| memAdd | 28506 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28576 | 9 | — | 0420-what-is-new.js |
| NEWS_23 | 28585 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28602 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28607 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28624 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28634 | 5 | — | 0420-what-is-new.js |
| CARDS | 28641 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28649 | 5 | — | 0420-what-is-new.js |
| closeNews | 28656 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28657 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28701 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28724 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28725 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28728 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28739 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28741 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28770 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28780 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28785 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28794 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28844 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28846 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28862 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28872 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28882 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28890 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28892 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28913 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28935 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28953 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28962 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28979 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28982 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28988 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28997 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29007 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29018 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29043 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29047 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29054 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29075 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29076 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29090 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29096 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29102 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29117 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29221 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29228 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29256 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29262 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29271 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29278 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29285 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29287 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29293 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29298 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29303 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29304 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29305 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29314 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29319 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29330 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29337 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29361 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29364 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29381 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29412 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29419 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29422 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29425 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29429 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29440 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29459 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29681 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29699 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29701 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29709 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29713 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29720 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29729 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29736 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29743 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29771 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29772 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29776 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29788 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29802 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29864 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29897 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29984 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29997 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30034 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30036 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30038 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30041 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30048 | 1 | — | 0440-everyday-calculations.js |
| grown | 30051 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30053 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30132 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30134 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30173 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30180 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30182 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30183 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30185 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30185 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30187 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30189 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30192 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30196 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30196 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30198 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30199 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30200 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30202 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30204 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30217 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30221 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30222 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30226 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30285 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30295 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30305 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30403 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30477 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30526 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30603 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30647 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30657 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30717 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30724 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30726 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30746 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30747 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30748 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30750 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30753 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30754 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30800 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30815 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30819 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30825 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30831 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30878 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30894 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30896 | 5 | — | 0460-statistics-1.js |
| statNum | 30902 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30917 | 5 | — | 0460-statistics-1.js |
| statVal | 30926 | 4 | — | 0460-statistics-1.js |
| statPlain | 30938 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30949 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30961 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30973 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30986 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30993 | 4 | — | 0460-statistics-1.js |
| statMedian | 31003 | 1 | — | 0460-statistics-1.js |
| statSum | 31007 | 5 | — | 0460-statistics-1.js |
| statOne | 31013 | 17 | — | 0460-statistics-1.js |
| allSame | 31033 | 1 | — | 0460-statistics-1.js |
| statLine | 31036 | 17 | — | 0460-statistics-1.js |
| statR2 | 31055 | 10 | — | 0460-statistics-1.js |
| statModels | 31066 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31186 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31200 | 1 | — | 0460-statistics-1.js |
| notePut | 31201 | 1 | — | 0460-statistics-1.js |
| noteSum | 31202 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31203 | 21 | — | 0460-statistics-1.js |
| slipKey | 31252 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31254 | 155 | — | 0460-statistics-1.js |
| importDecode | 31424 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31442 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31463 | 7 | — | 0460-statistics-1.js |
| importParse | 31471 | 33 | — | 0460-statistics-1.js |
| importFailText | 31504 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31515 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31530 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31606 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31630 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31636 | 2 | — | 0460-statistics-1.js |
| noteWord | 31640 | 1 | — | 0460-statistics-1.js |
| noteUses | 31642 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31656 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32350 | 9 | — | 0470-statistics-2.js |
| DISTS | 32360 | 7 | — | 0470-statistics-2.js |
| distCheck | 32369 | 7 | — | 0470-statistics-2.js |
| distPdf | 32377 | 14 | — | 0470-statistics-2.js |
| distMoments | 32412 | 7 | — | 0470-statistics-2.js |
| distRange | 32419 | 8 | — | 0470-statistics-2.js |
| distExpr | 32433 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32450 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32493 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32521 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32537 | 8 | — | 0470-statistics-2.js |
| tickNum | 32545 | 1 | — | 0470-statistics-2.js |
| binStep | 32549 | 10 | — | 0470-statistics-2.js |
| statPoly | 32560 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32581 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32583 | 1 | — | 0470-statistics-2.js |
| statsNow | 32589 | 1 | — | 0470-statistics-2.js |
| statsWith | 32596 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32608 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32631 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32645 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33395 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33399 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33400 | 1 | — | 0470-statistics-2.js |
| unitKind | 33411 | 1 | — | 0470-statistics-2.js |
| convUnits | 33414 | 1 | — | 0470-statistics-2.js |
| unitShort | 33416 | 1 | — | 0470-statistics-2.js |
| unitName | 33418 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33420 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33421 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33423 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33425 | 4 | — | 0470-statistics-2.js |
| plainText | 33435 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33437 | 6 | — | 0470-statistics-2.js |
| currencySign | 33444 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33449 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33451 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33454 | 1 | — | 0470-statistics-2.js |
| unitParts | 33456 | 12 | — | 0470-statistics-2.js |
| unitFind | 33469 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33483 | 33 | — | 0470-statistics-2.js |
| openConverter | 33518 | 5 | — | 0470-statistics-2.js |
| convertPane | 33530 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33537 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33991 | 1 | — | 0480-tools-1.js |
| toolMatches | 33992 | 6 | — | 0480-tools-1.js |
| toolTexts | 34003 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34016 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34025 | 4 | — | 0480-tools-1.js |
| toolMoment | 34034 | 1 | — | 0480-tools-1.js |
| toolCopy | 34035 | 1 | — | 0480-tools-1.js |
| toolKeep | 34036 | 1 | — | 0480-tools-1.js |
| toolMemo | 34038 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34039 | 1 | — | 0480-tools-1.js |
| itApi | 34040 | 8 | — | 0480-tools-1.js |
| loadCAD | 34049 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34055 | 4 | — | 0480-tools-1.js |
| cadApi | 34059 | 12 | — | 0480-tools-1.js |
| openCAD | 34071 | 4 | — | 0480-tools-1.js |
| pickCad | 34077 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34102 | 8 | — | 0480-tools-1.js |
| cadArrived | 34110 | 26 | — | 0480-tools-1.js |
| loadAR | 34137 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34140 | 4 | — | 0480-tools-1.js |
| arApi | 34146 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34153 | 3 | — | 0480-tools-1.js |
| loadTech | 34159 | 4 | — | 0480-tools-1.js |
| jsonOf | 34163 | 1 | — | 0480-tools-1.js |
| techApi | 34164 | 23 | — | 0480-tools-1.js |
| openTech | 34187 | 3 | — | 0480-tools-1.js |
| openToolLine | 34191 | 1 | — | 0480-tools-1.js |
| itKindOf | 34196 | 17 | — | 0480-tools-1.js |
| itWork | 34213 | 4 | — | 0480-tools-1.js |
| itPreview | 34218 | 8 | — | 0480-tools-1.js |
| itCommit | 34227 | 13 | — | 0480-tools-1.js |
| updateItBand | 34243 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34259 | 3 | — | 0480-tools-1.js |
| useTool | 34262 | 11 | — | 0480-tools-1.js |
| toolRow | 34273 | 5 | — | 0480-tools-1.js |
| openTools | 34278 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34344 | 2 | — | 0480-tools-1.js |
| PV | 34347 | 23 | — | 0480-tools-1.js |
| PHYS | 34372 | 146 | — | 0480-tools-1.js |
| sigDigits | 34519 | 8 | — | 0480-tools-1.js |
| sigRound | 34531 | 16 | — | 0480-tools-1.js |
| unitShow | 34548 | 1 | — | 0480-tools-1.js |
| supNum | 34549 | 1 | — | 0480-tools-1.js |
| unitDim | 34552 | 8 | — | 0480-tools-1.js |
| closedExpr | 34563 | 1 | — | 0480-tools-1.js |
| physValue | 34564 | 16 | — | 0480-tools-1.js |
| physParse | 34581 | 6 | — | 0480-tools-1.js |
| physAsk | 34600 | 1 | — | 0480-tools-1.js |
| physGate | 34602 | 21 | — | 0480-tools-1.js |
| physSolve | 34623 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34675 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34872 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34873 | 1 | — | 0480-tools-1.js |
| prRng | 34876 | 5 | — | 0480-tools-1.js |
| prGcd | 34881 | 1 | — | 0480-tools-1.js |
| prQ | 34882 | 1 | — | 0480-tools-1.js |
| prQtext | 34883 | 1 | — | 0480-tools-1.js |
| prPoly | 34886 | 9 | — | 0480-tools-1.js |
| prMake | 34896 | 75 | — | 0480-tools-1.js |
| prSteps | 34972 | 1 | — | 0480-tools-1.js |
| prAsk | 34973 | 6 | — | 0480-tools-1.js |
| prAnswer | 34980 | 8 | — | 0480-tools-1.js |
| prParts | 34989 | 7 | — | 0480-tools-1.js |
| prJudge | 34997 | 23 | — | 0480-tools-1.js |
| prHint | 35021 | 11 | — | 0480-tools-1.js |
| prRedo | 35032 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35033 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35034 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35038 | 2 | — | 0480-tools-1.js |
| prIsIT | 35040 | 1 | — | 0480-tools-1.js |
| prSub | 35041 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35042 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35043 | 76 | — | 0480-tools-1.js |
| prAskIT | 35119 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35145 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35157 | 18 | — | 0480-tools-1.js |
| prHintIT | 35176 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35204 | 32 | — | 0480-tools-1.js |
| itGoName | 35352 | 6 | — | 0490-tools-2.js |
| itGo | 35358 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35363 | 23 | — | 0490-tools-2.js |
| openITIndex | 35386 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35400 | 13 | — | 0490-tools-2.js |
| prPrint | 35413 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35423 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35533 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35617 | 1 | — | 0490-tools-2.js |
| cardOf | 35626 | 1 | — | 0490-tools-2.js |
| levelName | 35627 | 1 | — | 0490-tools-2.js |
| openLearn | 35628 | 30 | — | 0490-tools-2.js |
| cardGraph | 35659 | 37 | — | 0490-tools-2.js |
| cardExample | 35700 | 18 | — | 0490-tools-2.js |
| cardSection | 35718 | 1 | — | 0490-tools-2.js |
| symLearned | 35735 | 1 | — | 0490-tools-2.js |
| symDictInto | 35736 | 25 | — | 0490-tools-2.js |
| symExample | 35765 | 7 | — | 0490-tools-2.js |
| symSlider | 35773 | 28 | — | 0490-tools-2.js |
| openSymCard | 35802 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35829 | 33 | — | 0490-tools-2.js |
| openCard | 35863 | 34 | — | 0490-tools-2.js |
| autoArgs | 35898 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35899 | 27 | — | 0490-tools-2.js |
| keyWhere | 35930 | 8 | — | 0490-tools-2.js |
| howShown | 35938 | 1 | — | 0490-tools-2.js |
| howGo | 35939 | 1 | — | 0490-tools-2.js |
| howRow | 35940 | 9 | — | 0490-tools-2.js |
| cardForLine | 35950 | 24 | — | 0490-tools-2.js |
| cardKeys | 35975 | 1 | — | 0490-tools-2.js |
| cardHow | 35980 | 7 | — | 0490-tools-2.js |
| lsE | 35988 | 1 | — | 0490-tools-2.js |
| lsS | 35989 | 1 | — | 0490-tools-2.js |
| ownText | 35991 | 1 | — | 0490-tools-2.js |
| lessonFill | 36002 | 10 | — | 0490-tools-2.js |
| prHow | 36014 | 1 | — | 0490-tools-2.js |
| unitSheet | 36017 | 10 | — | 0490-tools-2.js |
| newestLine | 36030 | 1 | — | 0490-tools-2.js |
| openToolId | 36031 | 1 | — | 0490-tools-2.js |
| open3dTry | 36032 | 7 | — | 0490-tools-2.js |
| needLine | 36039 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36040 | 36 | — | 0490-tools-2.js |
| openAppCard | 36076 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36095 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36100 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36108 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36120 | 8 | — | 0500-lists.js |
| openLists | 36128 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36152 | 2 | — | 0510-result-actions.js |
| copyActs | 36154 | 1 | — | 0510-result-actions.js |
| valueSheet | 36155 | 6 | — | 0510-result-actions.js |
| resultSheet | 36169 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36182 | 7 | — | 0510-result-actions.js |
| keepResult | 36197 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36207 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36383 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36591 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36633 | 1 | — | 0520-settings.js |
| updateChips | 36634 | 12 | — | 0520-settings.js |
| fitBar | 36654 | 6 | — | 0520-settings.js |
| fitEntry | 36679 | 27 | — | 0520-settings.js |
| fieldInSight | 36708 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36718 | 10 | — | 0520-settings.js |
| precisionOther | 36729 | 6 | — | 0520-settings.js |
| cycle | 36735 | 7 | — | 0520-settings.js |
| quickNow | 36746 | 1 | — | 0520-settings.js |
| quickSheet | 36747 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36769 | 6 | — | 0520-settings.js |
| saveSettings | 36780 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36798 | 5 | — | 0530-about.js |
| shareApp | 36804 | 6 | — | 0530-about.js |
| sendFeedback | 36812 | 9 | — | 0530-about.js |
| openAbout | 36821 | 51 | — | 0530-about.js |
| loadLicenses | 36873 | 10 | — | 0530-about.js |
| openLicenses | 36883 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36912 | 1 | — | 0540-pro.js |
| proPrompt | 36918 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36955 | 5 | — | 0540-pro.js |
| openTerms | 36963 | 1 | — | 0540-pro.js |
| cautionLine | 36969 | 4 | — | 0540-pro.js |
| joinSentences | 36974 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36979 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36991 | 1 | — | 0540-pro.js |
| PRO_LINE | 36993 | 24 | — | 0540-pro.js |
| PRO_INFO | 37018 | 32 | — | 0540-pro.js |
| proFeatures | 37054 | 7 | — | 0540-pro.js |
| proIco | 37084 | 6 | — | 0540-pro.js |
| freeFeatures | 37091 | 6 | — | 0540-pro.js |
| openPro | 37097 | 7 | — | 0540-pro.js |
| proStrip | 37108 | 18 | — | 0540-pro.js |
| fillPro | 37126 | 78 | — | 0540-pro.js |
| buyPro | 37204 | 4 | — | 0540-pro.js |
| restorePro | 37208 | 5 | — | 0540-pro.js |
| proChanged | 37214 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37230 | 30 | — | 0550-export.js |
| plainNumber | 37265 | 4 | — | 0550-export.js |
| clearHistImport | 37277 | 4 | histImport | 0550-export.js |
| importHistory | 37281 | 6 | histImport | 0550-export.js |
| csvContext | 37302 | 6 | — | 0550-export.js |
| readContext | 37308 | 13 | — | 0550-export.js |
| mapSnapshot | 37321 | 1 | — | 0550-export.js |
| fitFormOk | 37326 | 1 | — | 0550-export.js |
| histArith | 37327 | 1 | — | 0550-export.js |
| histValueOk | 37328 | 1 | — | 0550-export.js |
| saysExact | 37331 | 1 | — | 0550-export.js |
| keptValueOk | 37332 | 1 | — | 0550-export.js |
| histDec | 37340 | 1 | — | 0550-export.js |
| histKindCell | 37348 | 1 | — | 0550-export.js |
| histValueCell | 37356 | 1 | — | 0550-export.js |
| histSolFits | 37359 | 9 | — | 0550-export.js |
| histValueFits | 37371 | 21 | — | 0550-export.js |
| histToolFromFile | 37396 | 15 | — | 0550-export.js |
| exprForm | 37415 | 1 | — | 0550-export.js |
| histKeyExpr | 37416 | 1 | — | 0550-export.js |
| histFromComma | 37418 | 7 | — | 0550-export.js |
| histFromFile | 37429 | 6 | — | 0550-export.js |
| histExprFromFile | 37438 | 4 | — | 0550-export.js |
| histMinute | 37444 | 1 | — | 0550-export.js |
| histFileSame | 37457 | 23 | — | 0550-export.js |
| histAnswerKey | 37483 | 6 | — | 0550-export.js |
| histSameLine | 37492 | 2 | — | 0550-export.js |
| renumberRead | 37498 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37513 | 6 | — | 0550-export.js |
| parseHistoryFile | 37520 | 94 | — | 0550-export.js |
| histCsvKey | 37639 | 1 | — | 0550-export.js |
| readHistoryFile | 37648 | 85 | histPinned | 0550-export.js |
| historyFileText | 37737 | 1 | — | 0550-export.js |
| exportHistory | 37740 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37771 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37776 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37784 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37794 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37800 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37809 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37827 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37857 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37880 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37887 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37924 | 7 | — | 0570-back-pause.js |
| resetKeys | 37935 | 5 | — | 0570-back-pause.js |
| resetSheet | 37940 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37965 | 12 | — | 0570-back-pause.js |
| undoReady | 37979 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37983 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37985 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37988 | 7 | — | 0570-back-pause.js |
| resetAll | 37995 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38025 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38034 | 23 | — | 0570-back-pause.js |
| defsOf | 38057 | 1 | — | 0570-back-pause.js |
| namesGone | 38059 | 10 | — | 0570-back-pause.js |
| putBackLater | 38072 | 7 | — | 0570-back-pause.js |
| lostSheet | 38081 | 10 | — | 0570-back-pause.js |
| resetUndo | 38091 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38152 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38161 | 4 | — | 0570-back-pause.js |
| plainObj | 38165 | 1 | — | 0570-back-pause.js |
| keptInner | 38167 | 1 | — | 0570-back-pause.js |
| nameOk | 38169 | 1 | — | 0570-back-pause.js |
| textOk | 38170 | 1 | — | 0570-back-pause.js |
| defVarOk | 38171 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38172 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38175 | 2 | — | 0570-back-pause.js |
| backupValue | 38178 | 57 | — | 0570-back-pause.js |
| backupCheck | 38238 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38287 | 4 | — | 0570-back-pause.js |
| utf8Size | 38312 | 10 | — | 0570-back-pause.js |
| megabytes | 38322 | 1 | — | 0570-back-pause.js |
| groupedInt | 38323 | 1 | — | 0570-back-pause.js |
| backupOver | 38325 | 35 | — | 0570-back-pause.js |
| backupData | 38361 | 24 | — | 0570-back-pause.js |
| backupExport | 38385 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38422 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38436 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38454 | 13 | — | 0570-back-pause.js |
| backupArrived | 38468 | 7 | — | 0570-back-pause.js |
| backupSheet | 38476 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38506 | 1 | — | 0570-back-pause.js |
| defineEach | 38508 | 13 | — | 0570-back-pause.js |
| backupApply | 38521 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38572 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38573 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38606 | 3 | — | 0580-boot.js |
| activeSkin | 38609 | 1 | — | 0580-boot.js |
| skinFace | 38611 | 6 | — | 0580-boot.js |
| openSettingAt | 38618 | 8 | — | 0580-boot.js |
| openThemes | 38627 | 5 | — | 0580-boot.js |
| closeSkinTip | 38637 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38638 | 21 | skinTip | 0580-boot.js |
| tellBars | 38662 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38672 | 7 | — | 0580-boot.js |
| addKeyHint | 38680 | 4 | — | 0580-boot.js |
| syncKeyHints | 38684 | 6 | — | 0580-boot.js |
| fitKeyHints | 38692 | 13 | — | 0580-boot.js |
| applyTheme | 38706 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38737 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38762 | 19 | — | 0580-boot.js |
| chooseLanguage | 38784 | 5 | — | 0580-boot.js |
| langAutoLabel | 38790 | 5 | — | 0580-boot.js |
| langAutoNote | 38795 | 1 | — | 0580-boot.js |
| setLanguage | 38796 | 25 | — | 0580-boot.js |
| boot | 38845 | 29 | — | 0580-boot.js |
| startupMark | 38879 | 8 | — | 0580-boot.js |
| startEngine | 38887 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
