# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,927、ページの関数の一番上の関数 1,777、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24539 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32624 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31635 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25956 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5688 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24283 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33516 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27405 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29438 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14622 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36359 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17985 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26615 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23368 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9630 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20674 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34654 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22361 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21446 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18208 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23160 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12063 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31233 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27777 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18772 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34351 | 146 | tools | 0480-tools-1.js |
| revShells | 17464 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17728 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5004 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15326 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12232 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1857 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2852 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29675 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1679 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11372 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1864 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2357 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27958 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8746 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2819 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28071 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31507 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1861 | 57 | 2 | keepLine, releaseKept |
| histSel | 1839 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1866 | 8 | 2 | liveCell, liveCellOff |
| page | 2148 | 7 | 2 | setPage, settingsChanged |
| sugData | 13374 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1841 | 5 | 2 | memAdd, memOp |
| backupTip | 38548 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1839 | 4 | 2 | closeNews, showNews |
| fromBand | 1867 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5617 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5617 | 3 | 2 | commit, commitWork |
| skinTip | 38613 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1839 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1866 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1937 | 2 | 2 | autoFold, foldKeys |
| refitT | 848 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 929 | 1 | 2 | openSettings, saveSettings |
| livePending | 1865 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5617 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12721 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13374 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37251 | 1 | 2 | clearHistImport, importHistory |
| S | 897 | 81 | 1 | openSettings |
| NF | 961 | 46 | 1 | applyNumFmt |
| commaMode | 961 | 30 | 1 | applyNumFmt |
| engineReady | 3565 | 11 | 1 | startEngine |
| ansNos | 1697 | 10 | 1 | setAnsNos |
| PRO | 1240 | 6 | 1 | proChanged |
| keysFolded | 2401 | 6 | 1 | foldKeys |
| rpnKeys | 2312 | 5 | 1 | buildKeypad |
| dualKeys | 2357 | 5 | 1 | applyDualKeys |
| histTouching | 1880 | 4 | 1 | histTouchEnd |
| digitsSeen | 28860 | 4 | 1 | digitsMark |
| histReveal | 1870 | 3 | 1 | revealHistLine |
| pinch | 1997 | 3 | 1 | bindPinch |
| engineName | 36765 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1865 | 2 | 1 | showPreview |
| progEl | 2529 | 2 | 1 | progBand |
| rpnEl | 2729 | 2 | 1 | rpnPaint |
| previewTimer | 3565 | 2 | 1 | exprChanged |
| busyTimer | 5617 | 2 | 1 | commitWork |
| flashTimer | 5982 | 2 | 1 | flashRecorded |
| iRad | 15732 | 2 | 1 | computeCurveSolid |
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
| textMax | 826 | 1 | — | 0040-settings.js |
| clampText | 827 | 1 | — | 0040-settings.js |
| textFactor | 828 | 1 | — | 0040-settings.js |
| textScale | 829 | 1 | — | 0040-settings.js |
| histScale | 830 | 1 | — | 0040-settings.js |
| wrapMode | 838 | 1 | — | 0040-settings.js |
| wrapChars | 839 | 1 | — | 0040-settings.js |
| applyWrap | 840 | 5 | — | 0040-settings.js |
| applyTextSize | 849 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 865 | 5 | refitT | 0040-settings.js |
| setTextFactor | 872 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 943 | 4 | — | 0050-number-format.js |
| localeFormat | 950 | 11 | — | 0050-number-format.js |
| groupLike | 968 | 14 | — | 0050-number-format.js |
| applyNumFmt | 983 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1015 | 14 | — | 0050-number-format.js |
| isDigit | 1029 | 1 | — | 0050-number-format.js |
| ungroupDots | 1035 | 5 | — | 0050-number-format.js |
| unApart | 1043 | 1 | — | 0050-number-format.js |
| toInternal | 1044 | 12 | — | 0050-number-format.js |
| basedPoint | 1057 | 1 | — | 0050-number-format.js |
| toDisplay | 1062 | 1 | — | 0050-number-format.js |
| answerDisplay | 1064 | 1 | — | 0050-number-format.js |
| withSigns | 1065 | 7 | — | 0050-number-format.js |
| displayed | 1072 | 8 | — | 0050-number-format.js |
| mathSource | 1097 | 13 | — | 0050-number-format.js |
| commaMath | 1111 | 17 | — | 0050-number-format.js |
| decSign | 1129 | 1 | — | 0050-number-format.js |
| digitSpaces | 1141 | 27 | — | 0050-number-format.js |
| groupedRun | 1171 | 11 | — | 0050-number-format.js |
| barsProblem | 1185 | 5 | — | 0050-number-format.js |
| formatProblem | 1191 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1241 | 8 | — | 0060-pro.js |
| proOffered | 1249 | 1 | — | 0060-pro.js |
| hasPro | 1250 | 1 | — | 0060-pro.js |
| proGate | 1321 | 6 | — | 0060-pro.js |
| maxPrecision | 1327 | 1 | — | 0060-pro.js |
| try3dLeft | 1337 | 4 | — | 0060-pro.js |
| can3d | 1341 | 1 | — | 0060-pro.js |
| may3d | 1343 | 1 | — | 0060-pro.js |
| open3dOk | 1345 | 6 | — | 0060-pro.js |
| startTry3d | 1351 | 6 | — | 0060-pro.js |
| endTry3d | 1358 | 7 | — | 0060-pro.js |
| showTry3d | 1365 | 1 | — | 0060-pro.js |
| trycadLeft | 1370 | 1 | — | 0060-pro.js |
| trycadMark | 1374 | 1 | — | 0060-pro.js |
| trycadWasOn | 1375 | 1 | — | 0060-pro.js |
| cadOk | 1376 | 12 | — | 0060-pro.js |
| endTrycad | 1388 | 6 | — | 0060-pro.js |
| left3d | 1396 | 6 | — | 0060-pro.js |
| reviewApi | 1426 | 4 | — | 0060-pro.js |
| reviewRec | 1430 | 1 | — | 0060-pro.js |
| installTime | 1438 | 6 | — | 0060-pro.js |
| reviewWhy | 1445 | 22 | — | 0060-pro.js |
| reviewMoment | 1468 | 6 | — | 0060-pro.js |
| askReview | 1474 | 6 | — | 0060-pro.js |
| reviewNote | 1480 | 1 | — | 0060-pro.js |
| noteUse | 1486 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1491 | 9 | — | 0060-pro.js |
| reviewDone | 1501 | 7 | — | 0060-pro.js |
| decimalsOnly | 1515 | 1 | — | 0060-pro.js |
| withFraction | 1517 | 1 | — | 0060-pro.js |
| optsFor | 1518 | 4 | — | 0060-pro.js |
| addNotes | 1525 | 4 | — | 0060-pro.js |
| exactBeside | 1532 | 4 | — | 0060-pro.js |
| plainerForms | 1536 | 18 | — | 0060-pro.js |
| engineOpts | 1554 | 7 | — | 0060-pro.js |
| timeLimit | 1584 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1602 | 14 | — | 0070-history.js |
| histLineCheck | 1644 | 16 | — | 0070-history.js |
| validAnsNo | 1660 | 1 | — | 0070-history.js |
| histNoOf | 1678 | 1 | — | 0070-history.js |
| numberLines | 1681 | 6 | histNo | 0070-history.js |
| ansSkip | 1696 | 1 | — | 0070-history.js |
| setAnsNos | 1705 | 4 | ansNos | 0070-history.js |
| ansOf | 1711 | 13 | — | 0070-history.js |
| ansFollowHistory | 1726 | 9 | — | 0070-history.js |
| ansOfNow | 1736 | 7 | — | 0070-history.js |
| keepAsAns | 1745 | 15 | — | 0070-history.js |
| ansAgain | 1760 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1783 | 6 | — | 0070-history.js |
| ansNowAt | 1790 | 6 | — | 0070-history.js |
| toAsk | 1811 | 1 | — | 0070-history.js |
| askUses | 1812 | 16 | — | 0070-history.js |
| saveHistoryNow | 1829 | 1 | — | 0070-history.js |
| trimHistory | 1832 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1891 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1897 | 1 | — | 0080-elements-1.js |
| histUser | 1898 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1899 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1925 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1940 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1951 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1973 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1979 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1998 | 1 | — | 0080-elements-1.js |
| pinchApply | 2001 | 9 | — | 0080-elements-1.js |
| freezeLong | 2014 | 9 | — | 0080-elements-1.js |
| thawLong | 2023 | 1 | — | 0080-elements-1.js |
| bindPinch | 2024 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2134 | 1 | — | 0080-elements-1.js |
| makeKey | 2173 | 46 | — | 0080-elements-1.js |
| bindPress | 2222 | 25 | — | 0080-elements-1.js |
| openVarPop | 2250 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2262 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2268 | 1 | — | 0080-elements-1.js |
| symPage | 2272 | 23 | — | 0080-elements-1.js |
| symFields | 2296 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2313 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2359 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2382 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2383 | 12 | — | 0080-elements-1.js |
| foldKeys | 2402 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2418 | 35 | — | 0080-elements-1.js |
| setPage | 2453 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2466 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2479 | 9 | — | 0080-elements-1.js |
| progOn | 2499 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2500 | 4 | — | 0080-elements-1.js |
| progType | 2505 | 7 | — | 0080-elements-1.js |
| progInt | 2513 | 5 | — | 0080-elements-1.js |
| progParts | 2518 | 11 | — | 0080-elements-1.js |
| progBand | 2530 | 10 | progEl | 0080-elements-1.js |
| progSave | 2540 | 1 | — | 0080-elements-1.js |
| rpnClean | 2556 | 10 | — | 0080-elements-1.js |
| rpnItem | 2567 | 8 | — | 0080-elements-1.js |
| rpnLine | 2576 | 1 | — | 0080-elements-1.js |
| rpnFill | 2578 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2585 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2592 | 1 | — | 0080-elements-1.js |
| rpnSave | 2594 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2595 | 1 | — | 0080-elements-1.js |
| rpnKey | 2599 | 7 | — | 0080-elements-1.js |
| rpnArg | 2609 | 14 | — | 0080-elements-1.js |
| rpnWork | 2626 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2636 | 1 | — | 0080-elements-1.js |
| rpnTake | 2637 | 16 | — | 0080-elements-1.js |
| rpnOp | 2653 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2678 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2689 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2700 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2706 | 7 | — | 0080-elements-1.js |
| rpnShown | 2717 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2730 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2759 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2762 | 6 | — | 0080-elements-1.js |
| progRefresh | 2769 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2774 | 37 | — | 0080-elements-1.js |
| offerUndo | 2820 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2825 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2843 | 6 | — | 0080-elements-1.js |
| nfOpts | 2853 | 1 | — | 0080-elements-1.js |
| tgt | 2857 | 1 | — | 0080-elements-1.js |
| boxed | 2857 | 1 | — | 0080-elements-1.js |
| targetChanged | 2860 | 1 | — | 0080-elements-1.js |
| boxSelected | 2862 | 1 | — | 0080-elements-1.js |
| insert | 2865 | 34 | — | 0080-elements-1.js |
| naturalKey | 2904 | 17 | — | 0080-elements-1.js |
| naturalMove | 2923 | 11 | — | 0080-elements-1.js |
| mlOn | 2942 | 1 | — | 0080-elements-1.js |
| mlSetup | 2953 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2984 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2986 | 1 | — | 0080-elements-1.js |
| mlFromField | 2990 | 22 | — | 0080-elements-1.js |
| mlPlain | 3012 | 5 | — | 0080-elements-1.js |
| mlChanged | 3019 | 9 | — | 0080-elements-1.js |
| mlText | 3028 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3029 | 2 | — | 0080-elements-1.js |
| mlWords | 3032 | 5 | — | 0080-elements-1.js |
| mlInsert | 3038 | 14 | — | 0080-elements-1.js |
| mlAction | 3053 | 8 | — | 0080-elements-1.js |
| action | 3061 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3151 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3270 | 14 | — | 0080-elements-1.js |
| autosize | 3284 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3306 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3313 | 15 | — | 0080-elements-1.js |
| revealX | 3328 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3351 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3386 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3387 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3423 | 1 | — | 0086-key-modes.js |
| kmParen | 3425 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3431 | 5 | — | 0086-key-modes.js |
| kmBuild | 3436 | 12 | — | 0086-key-modes.js |
| kmTitle | 3448 | 1 | — | 0086-key-modes.js |
| kmChoose | 3449 | 5 | — | 0086-key-modes.js |
| kmSet | 3454 | 4 | — | 0086-key-modes.js |
| kmSync | 3459 | 22 | — | 0086-key-modes.js |
| kmLeave | 3482 | 1 | — | 0086-key-modes.js |
| focusExpr | 3483 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3497 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3516 | 9 | — | 0090-elements-2.js |
| givenExpr | 3532 | 23 | — | 0090-elements-2.js |
| normalizeField | 3555 | 7 | — | 0090-elements-2.js |
| noteField | 3572 | 9 | — | 0090-elements-2.js |
| stepField | 3581 | 13 | — | 0090-elements-2.js |
| syncTyping | 3596 | 1 | — | 0090-elements-2.js |
| exprChanged | 3597 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3618 | 1 | — | 0090-elements-2.js |
| asRead | 3619 | 1 | — | 0090-elements-2.js |
| treeProblem | 3621 | 23 | — | 0090-elements-2.js |
| isOpen | 3645 | 1 | — | 0090-elements-2.js |
| updateMathView | 3649 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3682 | 9 | — | 0090-elements-2.js |
| mathMarks | 3694 | 9 | — | 0090-elements-2.js |
| naturalSource | 3707 | 8 | — | 0090-elements-2.js |
| revealAt | 3715 | 10 | — | 0090-elements-2.js |
| revealIn | 3726 | 5 | — | 0090-elements-2.js |
| inputNotes | 3776 | 72 | — | 0090-elements-2.js |
| withNotes | 3850 | 10 | — | 0090-elements-2.js |
| previewFor | 3862 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3887 | 9 | — | 0090-elements-2.js |
| previewRefs | 3899 | 9 | — | 0090-elements-2.js |
| runPreview | 3908 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3947 | 17 | — | 0090-elements-2.js |
| resultOf | 3966 | 1 | — | 0090-elements-2.js |
| shownText | 3967 | 6 | — | 0090-elements-2.js |
| displayResult | 3973 | 7 | — | 0090-elements-2.js |
| copyResultText | 3982 | 5 | — | 0090-elements-2.js |
| latexOf | 3990 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4024 | 20 | — | 0090-elements-2.js |
| ungroupText | 4046 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4052 | 4 | — | 0090-elements-2.js |
| resultText | 4056 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4067 | 40 | — | 0090-elements-2.js |
| supText | 4120 | 1 | — | 0090-elements-2.js |
| topApprox | 4122 | 13 | — | 0090-elements-2.js |
| answerWords | 4138 | 6 | — | 0090-elements-2.js |
| resultLines | 4145 | 7 | — | 0090-elements-2.js |
| hasUnits | 4153 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4159 | 7 | — | 0090-elements-2.js |
| numberNodes | 4169 | 41 | — | 0090-elements-2.js |
| plainInto | 4211 | 14 | — | 0090-elements-2.js |
| groupText | 4231 | 14 | — | 0090-elements-2.js |
| mathWords | 4249 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4313 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4344 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4381 | 7 | — | 0090-elements-2.js |
| showResult | 4388 | 20 | — | 0090-elements-2.js |
| showReply | 4408 | 1 | — | 0090-elements-2.js |
| fitLines | 4411 | 33 | — | 0090-elements-2.js |
| isMathWord | 4447 | 1 | — | 0090-elements-2.js |
| mathResult | 4450 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4661 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4662 | 6 | — | 0090-elements-2.js |
| argName | 4748 | 8 | — | 0090-elements-2.js |
| argNames | 4756 | 1 | — | 0090-elements-2.js |
| kindText | 4757 | 7 | — | 0090-elements-2.js |
| localMessage | 4766 | 16 | — | 0090-elements-2.js |
| sayable | 4790 | 1 | — | 0090-elements-2.js |
| POLE | 4791 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4792 | 1 | — | 0090-elements-2.js |
| typedCall | 4794 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4798 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4809 | 1 | — | 0100-giac-1.js |
| casKind | 4813 | 4 | — | 0100-giac-1.js |
| lateReply | 4817 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4819 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4832 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4833 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4843 | 7 | — | 0100-giac-1.js |
| casHint | 4851 | 13 | — | 0100-giac-1.js |
| casLoad | 4867 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4871 | 9 | — | 0100-giac-1.js |
| casFailText | 4882 | 1 | — | 0100-giac-1.js |
| casPlain | 4889 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4890 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4895 | 6 | — | 0100-giac-1.js |
| casChecks | 4904 | 1 | — | 0100-giac-1.js |
| casSame | 4905 | 1 | — | 0100-giac-1.js |
| casClose | 4905 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4906 | 1 | — | 0100-giac-1.js |
| casCheck | 4906 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4913 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4943 | 21 | — | 0100-giac-1.js |
| casAngled | 4969 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4975 | 16 | — | 0100-giac-1.js |
| casSigned | 4994 | 9 | — | 0100-giac-1.js |
| casTry | 5004 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5152 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5175 | 64 | — | 0100-giac-1.js |
| whyNone | 5240 | 6 | — | 0100-giac-1.js |
| topArgs | 5247 | 10 | — | 0100-giac-1.js |
| orderNote | 5259 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5262 | 1 | — | 0100-giac-1.js |
| engineForm | 5263 | 1 | — | 0100-giac-1.js |
| exactAgain | 5274 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5285 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5323 | 15 | — | 0100-giac-1.js |
| quantityName | 5338 | 1 | — | 0100-giac-1.js |
| dimText | 5340 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5352 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5362 | 11 | — | 0100-giac-1.js |
| targetOf | 5373 | 19 | — | 0100-giac-1.js |
| dimSum | 5393 | 1 | — | 0100-giac-1.js |
| powersOf | 5394 | 1 | — | 0100-giac-1.js |
| sourceOf | 5396 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5415 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5416 | 1 | — | 0100-giac-1.js |
| otherKind | 5417 | 1 | — | 0100-giac-1.js |
| nearKind | 5420 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5470 | 25 | — | 0100-giac-1.js |
| showPreview | 5503 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5515 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5516 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5517 | 36 | — | 0100-giac-1.js |
| inchHint | 5556 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5570 | 1 | — | 0100-giac-1.js |
| symbolNote | 5573 | 21 | — | 0100-giac-1.js |
| inNote | 5595 | 4 | — | 0100-giac-1.js |
| inchNote | 5599 | 10 | — | 0100-giac-1.js |
| cutMessage | 5610 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5632 | 1 | — | 0100-giac-1.js |
| fieldStep | 5633 | 1 | — | 0100-giac-1.js |
| later | 5634 | 1 | — | 0100-giac-1.js |
| waits | 5635 | 1 | — | 0100-giac-1.js |
| commit | 5656 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5675 | 7 | — | 0100-giac-1.js |
| exactCame | 5685 | 3 | — | 0100-giac-1.js |
| commitWork | 5688 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5974 | 1 | — | 0100-giac-1.js |
| keptStale | 5975 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5979 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5983 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5993 | 12 | — | 0100-giac-1.js |
| keepLine | 6005 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6046 | 20 | — | 0100-giac-1.js |
| releaseKept | 6068 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6100 | 1 | — | 0100-giac-1.js |
| keptCut | 6107 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6158 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6183 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6215 | 16 | — | 0100-giac-1.js |
| definitionMade | 6231 | 27 | — | 0100-giac-1.js |
| setInput | 6258 | 12 | — | 0100-giac-1.js |
| hasAns | 6276 | 1 | — | 0110-giac-2.js |
| ansResolved | 6277 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6298 | 7 | — | 0110-giac-2.js |
| announce | 6330 | 7 | — | 0110-giac-2.js |
| formBoxes | 6363 | 1 | — | 0110-giac-2.js |
| cfRow | 6365 | 1 | — | 0110-giac-2.js |
| cfCol | 6366 | 1 | — | 0110-giac-2.js |
| cfOp | 6367 | 1 | — | 0110-giac-2.js |
| cfBig | 6368 | 1 | — | 0110-giac-2.js |
| cfT | 6369 | 1 | — | 0110-giac-2.js |
| cfLbl | 6370 | 1 | — | 0110-giac-2.js |
| textWidth | 6470 | 1 | — | 0110-giac-2.js |
| cfTeX | 6472 | 1 | — | 0110-giac-2.js |
| renderTeX | 6473 | 4 | — | 0110-giac-2.js |
| scanBox | 6481 | 11 | — | 0110-giac-2.js |
| boxText | 6493 | 5 | — | 0110-giac-2.js |
| asUnknown | 6501 | 5 | — | 0110-giac-2.js |
| formUnknown | 6509 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6511 | 9 | — | 0110-giac-2.js |
| formVar | 6521 | 5 | — | 0110-giac-2.js |
| formValue | 6526 | 10 | — | 0110-giac-2.js |
| eqNames | 6537 | 4 | — | 0110-giac-2.js |
| countEq | 6541 | 1 | — | 0110-giac-2.js |
| formProblems | 6543 | 36 | — | 0110-giac-2.js |
| formMissing | 6580 | 9 | — | 0110-giac-2.js |
| openForm | 6590 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6713 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6775 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6799 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6849 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6853 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6888 | 7 | — | 0110-giac-2.js |
| showCellPos | 6895 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6900 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6929 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6939 | 1 | — | 0110-giac-2.js |
| buildEquations | 6940 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6974 | 2 | — | 0110-giac-2.js |
| removeEquation | 6976 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6987 | 6 | — | 0110-giac-2.js |
| eqSide | 6994 | 5 | — | 0110-giac-2.js |
| solveExpr | 6999 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7013 | 4 | — | 0110-giac-2.js |
| closeForm | 7017 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7029 | 4 | — | 0110-giac-2.js |
| focusBox | 7036 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7045 | 11 | — | 0110-giac-2.js |
| formEnter | 7059 | 17 | — | 0110-giac-2.js |
| formChanged | 7076 | 68 | — | 0110-giac-2.js |
| revealResult | 7148 | 14 | — | 0110-giac-2.js |
| formInsert | 7163 | 17 | — | 0110-giac-2.js |
| formCalculate | 7180 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7213 | 8 | — | 0110-giac-2.js |
| formRestore | 7221 | 8 | — | 0110-giac-2.js |
| formRemember | 7230 | 19 | — | 0110-giac-2.js |
| keepDraft | 7252 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7257 | 5 | — | 0110-giac-2.js |
| formStep | 7263 | 14 | — | 0110-giac-2.js |
| formClear | 7277 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7288 | 23 | — | 0110-giac-2.js |
| matrixCells | 7312 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7322 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7335 | 8 | — | 0110-giac-2.js |
| tableIn | 7352 | 18 | — | 0110-giac-2.js |
| splitRow | 7370 | 1 | — | 0110-giac-2.js |
| pasteValue | 7377 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7385 | 10 | — | 0110-giac-2.js |
| pastedValues | 7396 | 7 | — | 0110-giac-2.js |
| pastedCells | 7404 | 8 | — | 0110-giac-2.js |
| pasteText | 7414 | 6 | — | 0110-giac-2.js |
| clipApi | 7423 | 1 | — | 0110-giac-2.js |
| clipShow | 7426 | 4 | — | 0110-giac-2.js |
| clipLook | 7430 | 8 | — | 0110-giac-2.js |
| clipPaste | 7438 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7451 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7520 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7529 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7558 | 27 | — | 0110-giac-2.js |
| parseBlock | 7586 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7600 | 21 | — | 0110-giac-2.js |
| formPaste | 7621 | 28 | — | 0110-giac-2.js |
| splitTop | 7651 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7662 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7705 | 9 | — | 0110-giac-2.js |
| hasX | 7720 | 1 | — | 0110-giac-2.js |
| r6 | 7721 | 1 | — | 0110-giac-2.js |
| eqVars | 7722 | 4 | — | 0110-giac-2.js |
| formGraphable | 7726 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7746 | 12 | — | 0110-giac-2.js |
| around | 7758 | 1 | — | 0110-giac-2.js |
| pairText | 7759 | 1 | — | 0110-giac-2.js |
| formGraph | 7760 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7844 | 11 | — | 0120-giac-3.js |
| plotSystem | 7856 | 15 | — | 0120-giac-3.js |
| matrixRows | 7882 | 15 | — | 0120-giac-3.js |
| graphRoute | 7897 | 39 | — | 0120-giac-3.js |
| graphOf | 7936 | 23 | — | 0120-giac-3.js |
| graphLabel | 7960 | 2 | — | 0120-giac-3.js |
| plottable | 7967 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7976 | 1 | — | 0120-giac-3.js |
| beforeClose | 7978 | 4 | — | 0120-giac-3.js |
| selectBox | 7984 | 17 | — | 0120-giac-3.js |
| firstPart | 8003 | 1 | — | 0120-giac-3.js |
| referenceParts | 8017 | 1 | — | 0120-giac-3.js |
| referenceText | 8018 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8019 | 1 | — | 0120-giac-3.js |
| lineRefs | 8021 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8022 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8049 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8071 | 1 | — | 0120-giac-3.js |
| refsPut | 8073 | 22 | — | 0120-giac-3.js |
| putAns | 8101 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8112 | 1 | — | 0120-giac-3.js |
| isOwnName | 8123 | 1 | — | 0120-giac-3.js |
| ansApart | 8124 | 1 | — | 0120-giac-3.js |
| ansFixed | 8125 | 12 | — | 0120-giac-3.js |
| ansNot | 8137 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8151 | 1 | — | 0120-giac-3.js |
| hasConstant | 8184 | 4 | — | 0120-giac-3.js |
| rowValue | 8189 | 9 | — | 0120-giac-3.js |
| insertText | 8202 | 1 | — | 0120-giac-3.js |
| wrapValue | 8203 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8206 | 7 | — | 0120-giac-3.js |
| roundHowText | 8214 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8220 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8226 | 1 | — | 0120-giac-3.js |
| sureZeros | 8231 | 5 | — | 0120-giac-3.js |
| farFrom | 8237 | 8 | — | 0120-giac-3.js |
| halfUlp | 8246 | 1 | — | 0120-giac-3.js |
| keptValue | 8254 | 10 | — | 0120-giac-3.js |
| applyUnc | 8266 | 1 | — | 0120-giac-3.js |
| settlePM | 8271 | 1 | — | 0120-giac-3.js |
| settleUnc | 8276 | 23 | — | 0120-giac-3.js |
| pmRight | 8316 | 1 | — | 0120-giac-3.js |
| lossKind | 8317 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8332 | 1 | — | 0120-giac-3.js |
| lossFound | 8336 | 18 | — | 0120-giac-3.js |
| settleLoss | 8356 | 35 | — | 0120-giac-3.js |
| lossPreview | 8393 | 6 | — | 0120-giac-3.js |
| decParts | 8401 | 1 | — | 0120-giac-3.js |
| sigDigits | 8403 | 1 | — | 0120-giac-3.js |
| roundSig | 8405 | 1 | — | 0120-giac-3.js |
| decAgree | 8407 | 1 | — | 0120-giac-3.js |
| curPrecision | 8409 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8413 | 1 | — | 0120-giac-3.js |
| ansBack | 8429 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8447 | 1 | — | 0120-giac-3.js |
| bigGet | 8453 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8456 | 1 | — | 0120-giac-3.js |
| bigTried | 8457 | 1 | — | 0120-giac-3.js |
| hpGet | 8458 | 1 | — | 0120-giac-3.js |
| selUnc | 8462 | 5 | — | 0120-giac-3.js |
| lineUsable | 8468 | 1 | — | 0120-giac-3.js |
| refApprox | 8470 | 7 | — | 0120-giac-3.js |
| refineRefs | 8481 | 36 | — | 0120-giac-3.js |
| askExact | 8527 | 8 | — | 0120-giac-3.js |
| askValue | 8535 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8545 | 23 | — | 0120-giac-3.js |
| knowSure | 8570 | 26 | — | 0120-giac-3.js |
| sureRefs | 8597 | 6 | — | 0120-giac-3.js |
| lineAgain | 8608 | 1 | — | 0120-giac-3.js |
| ungrouped | 8609 | 1 | — | 0120-giac-3.js |
| bigExact | 8610 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8651 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8663 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8669 | 4 | — | 0120-giac-3.js |
| insertResult | 8674 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8713 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8722 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8724 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8730 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8731 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8739 | 1 | — | 0120-giac-3.js |
| renderHistory | 8747 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8786 | 4 | — | 0120-giac-3.js |
| drawOlder | 8790 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8805 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8809 | 12 | — | 0120-giac-3.js |
| historyItem | 8822 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8885 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8911 | 16 | — | 0120-giac-3.js |
| oneItems | 8934 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8935 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8936 | 11 | — | 0120-giac-3.js |
| oneLines | 8947 | 14 | — | 0120-giac-3.js |
| edgeFade | 8963 | 6 | — | 0120-giac-3.js |
| fadeSel | 8973 | 1 | — | 0120-giac-3.js |
| fadesIn | 8974 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8987 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8999 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9030 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9082 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9083 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9091 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9126 | 1 | — | 0120-giac-3.js |
| historyMenu | 9127 | 93 | — | 0120-giac-3.js |
| functionOfX | 9223 | 8 | — | 0120-giac-3.js |
| outerParens | 9232 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9251 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9310 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9320 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9330 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9343 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9348 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9360 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9362 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9375 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9378 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9398 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9404 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9405 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9412 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9442 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9443 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9447 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9465 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9583 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9630 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9821 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9883 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9918 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9939 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11053 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11067 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11070 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11076 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11077 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11094 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11098 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11099 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11111 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11121 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11183 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11223 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11356 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11398 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11405 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11406 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11418 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11419 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11420 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11421 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11427 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11453 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11467 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11474 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11490 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11558 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11600 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11609 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11618 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11627 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11637 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11653 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11661 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11667 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11683 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11688 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11700 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11701 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11703 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11706 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11712 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11725 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11726 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11728 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11735 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11753 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11764 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11769 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11783 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11799 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11806 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11814 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11815 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11864 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11866 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11913 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11931 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11939 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11960 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11961 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11974 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11990 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12024 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12038 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12045 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12046 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12058 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12063 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12224 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12234 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12252 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12261 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12282 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12288 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12309 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12315 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12325 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12340 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12372 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12377 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12416 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12446 | 4 | — | 0150-a-line-of-the.js |
| layers | 12450 | 17 | — | 0150-a-line-of-the.js |
| panel | 12469 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12514 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12589 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12597 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12614 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12665 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12695 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12722 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12727 | 14 | — | 0160-examples.js |
| runStarter | 12741 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12751 | 1 | — | 0160-examples.js |
| useExample | 12893 | 4 | — | 0160-examples.js |
| openExamples | 12897 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12933 | 8 | — | 0170-catalogs.js |
| readCatalog | 12941 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12995 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13003 | 7 | — | 0170-catalogs.js |
| catName | 13051 | 1 | — | 0170-catalogs.js |
| openCatalog | 13213 | 68 | — | 0170-catalogs.js |
| localName | 13286 | 8 | — | 0170-catalogs.js |
| catalogRow | 13294 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13334 | 6 | — | 0170-catalogs.js |
| argSep | 13342 | 1 | — | 0170-catalogs.js |
| syntaxText | 13343 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13354 | 4 | — | 0170-catalogs.js |
| useItem | 13358 | 5 | — | 0170-catalogs.js |
| unitText | 13401 | 5 | — | 0170-catalogs.js |
| loadSugData | 13406 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13413 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13441 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13457 | 15 | — | 0170-catalogs.js |
| unitsIn | 13474 | 14 | — | 0170-catalogs.js |
| unitNote | 13488 | 1 | — | 0170-catalogs.js |
| conversionChips | 13516 | 13 | — | 0170-catalogs.js |
| nameChips | 13531 | 40 | — | 0170-catalogs.js |
| unitCategory | 13572 | 4 | — | 0170-catalogs.js |
| showSuggest | 13576 | 11 | — | 0170-catalogs.js |
| applySuggest | 13588 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13615 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13657 | 62 | — | 0170-catalogs.js |
| argContext | 13725 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13743 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13780 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13812 | 1 | — | 0180-plot.js |
| topParts | 13814 | 12 | — | 0180-plot.js |
| topEquals | 13827 | 9 | — | 0180-plot.js |
| polarText | 13837 | 1 | — | 0180-plot.js |
| lineItems | 13839 | 28 | — | 0180-plot.js |
| equal2dKey | 13871 | 1 | — | 0180-plot.js |
| equal2dFor | 13872 | 9 | — | 0180-plot.js |
| plotItems | 13881 | 7 | — | 0180-plot.js |
| itemDefines | 13891 | 1 | — | 0180-plot.js |
| boxKind | 13906 | 1 | — | 0180-plot.js |
| tRange | 13908 | 1 | — | 0180-plot.js |
| sampleCurve | 13910 | 28 | — | 0180-plot.js |
| marchCells | 13940 | 48 | — | 0180-plot.js |
| gridAxis | 13988 | 1 | — | 0180-plot.js |
| computeImplicit | 13990 | 50 | — | 0180-plot.js |
| implicitWindow | 14041 | 8 | — | 0180-plot.js |
| shownExpr | 14052 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14064 | 1 | — | 0190-sliders.js |
| fkLetters | 14067 | 4 | — | 0190-sliders.js |
| sliderLetters | 14071 | 10 | — | 0190-sliders.js |
| withSliders | 14082 | 4 | — | 0190-sliders.js |
| sliderOf | 14089 | 9 | — | 0190-sliders.js |
| sliderSet | 14098 | 5 | — | 0190-sliders.js |
| sliderValues | 14103 | 5 | — | 0190-sliders.js |
| sliderShown | 14108 | 1 | — | 0190-sliders.js |
| sliderBox | 14111 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14239 | 22 | — | 0190-sliders.js |
| sliderGif | 14263 | 39 | — | 0190-sliders.js |
| frameWithBand | 14303 | 12 | — | 0190-sliders.js |
| closedCurve | 14317 | 6 | — | 0190-sliders.js |
| selfCrossings | 14329 | 35 | — | 0190-sliders.js |
| crossesItself | 14364 | 40 | — | 0190-sliders.js |
| polarCover | 14413 | 42 | — | 0190-sliders.js |
| overlapShare | 14455 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14495 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14526 | 1 | — | 0190-sliders.js |
| curveValue | 14527 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14548 | 23 | — | 0190-sliders.js |
| computeCurves | 14571 | 12 | — | 0190-sliders.js |
| curvesBox | 14584 | 8 | — | 0190-sliders.js |
| drawCurves | 14592 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14612 | 10 | — | 0190-sliders.js |
| openPlot | 14622 | 213 | — | 0190-sliders.js |
| openPlotWith | 14843 | 30 | — | 0190-sliders.js |
| askEngine | 14878 | 4 | — | 0190-sliders.js |
| askNumber | 14887 | 4 | — | 0190-sliders.js |
| askText | 14893 | 1 | — | 0190-sliders.js |
| withoutC | 14897 | 8 | — | 0190-sliders.js |
| applyPending | 14906 | 45 | — | 0190-sliders.js |
| compute | 14951 | 98 | — | 0190-sliders.js |
| autoView | 15049 | 50 | — | 0190-sliders.js |
| ctlRoom | 15100 | 4 | — | 0190-sliders.js |
| withoutRoom | 15105 | 5 | — | 0190-sliders.js |
| gifRoom | 15111 | 5 | — | 0190-sliders.js |
| niceStep | 15116 | 6 | — | 0190-sliders.js |
| fmt | 15123 | 7 | — | 0190-sliders.js |
| gridValues | 15132 | 8 | — | 0190-sliders.js |
| viewOk | 15141 | 4 | — | 0190-sliders.js |
| draw | 15145 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15256 | 27 | — | 0190-sliders.js |
| shortValue | 15285 | 10 | — | 0190-sliders.js |
| zoom | 15295 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15326 | 134 | — | 0190-sliders.js |
| showPoint | 15460 | 22 | — | 0190-sliders.js |
| setItems | 15483 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15515 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15563 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15564 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15569 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15585 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15589 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15590 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15605 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15634 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15644 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15669 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15730 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15735 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15736 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15738 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15742 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15753 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15764 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15774 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15800 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15818 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15842 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15854 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15863 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15866 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15868 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15876 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15896 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15919 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15927 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15929 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15943 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15969 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15971 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15977 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15992 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16000 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16002 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16022 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16045 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16051 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16058 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16080 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16111 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16117 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16127 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16159 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16179 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16181 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16191 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16209 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16217 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16224 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16241 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16253 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16266 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16268 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16273 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16279 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16280 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16282 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16283 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16290 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16300 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16308 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16360 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16365 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16373 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16388 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16420 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16489 | 65 | — | 0230-area.js |
| syncAreaBox | 16555 | 8 | — | 0230-area.js |
| setAreaOpen | 16565 | 11 | — | 0230-area.js |
| revToggled | 16578 | 11 | — | 0230-area.js |
| revFailed | 16597 | 6 | — | 0230-area.js |
| revLit | 16603 | 1 | — | 0230-area.js |
| revTo3d | 16604 | 25 | — | 0230-area.js |
| revHint | 16631 | 13 | — | 0230-area.js |
| revReady | 16646 | 7 | — | 0230-area.js |
| buildShapes | 16657 | 27 | — | 0230-area.js |
| buildShapes2d | 16684 | 1 | — | 0230-area.js |
| drawShape2d | 16687 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16699 | 23 | — | 0230-area.js |
| areaG | 16722 | 1 | — | 0230-area.js |
| areaTyped | 16726 | 1 | — | 0230-area.js |
| areaPairChanged | 16727 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16799 | 16 | — | 0230-area.js |
| findCrossings | 16819 | 44 | — | 0230-area.js |
| crossingsOver | 16866 | 12 | — | 0230-area.js |
| niceNumber | 16880 | 14 | — | 0230-area.js |
| short | 16894 | 1 | — | 0230-area.js |
| splitRoots | 16896 | 8 | — | 0230-area.js |
| computeArea | 16907 | 12 | — | 0230-area.js |
| areaNotDrawn | 16920 | 10 | — | 0230-area.js |
| areaKey | 16931 | 4 | — | 0230-area.js |
| showAreaMode | 16935 | 7 | — | 0230-area.js |
| setAreaMode | 16942 | 11 | — | 0230-area.js |
| revealArea | 16954 | 9 | — | 0230-area.js |
| computeAreaOnly | 16964 | 95 | — | 0230-area.js |
| seriesY | 17061 | 11 | — | 0230-area.js |
| drawArea | 17072 | 88 | — | 0230-area.js |
| fmtK | 17161 | 5 | — | 0230-area.js |
| revState | 17167 | 4 | — | 0230-area.js |
| revUndoable | 17171 | 12 | — | 0230-area.js |
| revRestore | 17183 | 7 | — | 0230-area.js |
| revOpen | 17191 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17210 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17211 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17213 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17218 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17230 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17233 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17246 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17261 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17310 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17317 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17324 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17335 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17358 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17379 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17393 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17403 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17407 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17462 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17464 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17610 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17637 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17728 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17874 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17906 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17919 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17935 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17936 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17938 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17950 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17963 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17970 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17974 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17985 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18191 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18208 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18374 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18392 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18395 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18419 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18439 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18446 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18471 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18484 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18550 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18663 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18698 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18711 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18741 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18763 | 1 | — | 0260-volume.js |
| shapeTo3d | 18765 | 7 | — | 0260-volume.js |
| buildVolume3d | 18772 | 146 | — | 0260-volume.js |
| volumeAuto | 18920 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18932 | 7 | — | 0260-volume.js |
| drawSphere | 18941 | 26 | — | 0260-volume.js |
| clearVolume | 18968 | 8 | — | 0260-volume.js |
| setVolumeShade | 18978 | 15 | — | 0260-volume.js |
| solidNow | 19001 | 7 | — | 0260-volume.js |
| showSolidValues | 19008 | 17 | — | 0260-volume.js |
| solidRefresh | 19026 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19031 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19038 | 30 | — | 0260-volume.js |
| volumeSetup | 19069 | 10 | — | 0260-volume.js |
| realRegion | 19089 | 10 | — | 0260-volume.js |
| findRealRegion | 19099 | 58 | — | 0260-volume.js |
| signChanges | 19158 | 9 | — | 0260-volume.js |
| polar | 19167 | 1 | — | 0260-volume.js |
| regionExpr | 19170 | 6 | — | 0260-volume.js |
| regionNumeric | 19178 | 10 | — | 0260-volume.js |
| regionDigits | 19189 | 1 | — | 0260-volume.js |
| regionExact | 19195 | 1 | — | 0260-volume.js |
| regionIntegral | 19198 | 8 | — | 0260-volume.js |
| aboutValue | 19207 | 1 | — | 0260-volume.js |
| computeVolume | 19210 | 32 | — | 0260-volume.js |
| encOffer | 19245 | 9 | — | 0260-volume.js |
| computeSurface | 19256 | 71 | — | 0260-volume.js |
| encD | 19350 | 1 | — | 0260-volume.js |
| encGrid | 19352 | 5 | — | 0260-volume.js |
| encParts | 19358 | 22 | — | 0260-volume.js |
| encEdge | 19382 | 14 | — | 0260-volume.js |
| nearSimples | 19397 | 12 | — | 0260-volume.js |
| nearSimple | 19409 | 1 | — | 0260-volume.js |
| shiftSq | 19411 | 1 | — | 0260-volume.js |
| encValues | 19413 | 1 | — | 0260-volume.js |
| encRound | 19415 | 39 | — | 0260-volume.js |
| encRect | 19456 | 33 | — | 0260-volume.js |
| encSum | 19491 | 28 | — | 0260-volume.js |
| encNumeric | 19521 | 6 | — | 0260-volume.js |
| encText | 19528 | 12 | — | 0260-volume.js |
| encExpr | 19542 | 13 | — | 0260-volume.js |
| encIntegral | 19557 | 20 | — | 0260-volume.js |
| encRegion | 19580 | 34 | — | 0260-volume.js |
| computeEnclosed | 19615 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19705 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19706 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19719 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19731 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19752 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19754 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19854 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19927 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19944 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19944 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19946 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19954 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19969 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19977 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19983 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20018 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20028 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20040 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20124 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20130 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20139 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20218 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20220 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20229 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20254 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20285 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20351 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20371 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20384 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20395 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20396 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20402 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20460 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20461 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20461 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20462 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20463 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20464 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20465 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20502 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20516 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20517 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20523 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20547 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20556 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20591 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20598 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20601 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20608 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20626 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20633 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20661 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20668 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20673 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20674 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20864 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20877 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20927 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20935 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20951 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20985 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21003 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21004 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21011 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21017 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21029 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21034 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21049 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21068 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21089 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21139 | 10 | — | 0290-3d-plot-1.js |
| labText | 21150 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21153 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21154 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21165 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21180 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21185 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21204 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21219 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21248 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21250 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21252 | 1 | — | 0290-3d-plot-1.js |
| digits | 21254 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21264 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21268 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21275 | 29 | — | 0290-3d-plot-1.js |
| digText | 21305 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21314 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21316 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21318 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21322 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21334 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21414 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21423 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21439 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21446 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21619 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21646 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21675 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21696 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21708 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21721 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21734 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21792 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21795 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21824 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21902 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21933 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21974 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22019 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22026 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22032 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22041 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22046 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22052 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22053 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22054 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22058 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22059 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22060 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22068 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22120 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22144 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22201 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22231 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22264 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22288 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22295 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22354 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22361 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22572 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22591 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22634 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22637 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22638 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22640 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22644 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22650 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22765 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22814 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22834 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22969 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22982 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23039 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23160 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23325 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23368 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23569 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23590 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23592 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23603 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23622 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23653 | 1 | — | 0310-3d-plot-3.js |
| pp | 23655 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23658 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23665 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23675 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23682 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23720 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23760 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23768 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23775 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23805 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23807 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23814 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23831 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23845 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23920 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24035 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24105 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24134 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24187 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24212 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24271 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24283 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24535 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24539 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25326 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25339 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25360 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25391 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25611 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25612 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25614 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25623 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25624 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25626 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25629 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25630 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25636 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25647 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25648 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25661 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25694 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25708 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25728 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25751 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25775 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25795 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25812 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25817 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25823 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25837 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25838 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25855 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25881 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25892 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25916 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25929 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25956 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26499 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26505 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26507 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26526 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26584 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26588 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26594 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26602 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26615 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26820 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26882 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26885 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26888 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26889 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26890 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26916 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26923 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26935 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26944 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26964 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26987 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26993 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26997 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27016 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27054 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27098 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27132 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27134 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27135 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27141 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27143 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27155 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27168 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27180 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27191 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27210 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27223 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27245 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27252 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27264 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27269 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27314 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27342 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27357 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27405 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27628 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27653 | 14 | — | 0380-user-definitions.js |
| noteNames | 27668 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27687 | 8 | — | 0380-user-definitions.js |
| noArgument | 27696 | 1 | — | 0380-user-definitions.js |
| savedForm | 27698 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27703 | 30 | — | 0380-user-definitions.js |
| renameDef | 27737 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27748 | 5 | — | 0380-user-definitions.js |
| defsNow | 27754 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27760 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27776 | 1 | — | 0380-user-definitions.js |
| openDefs | 27777 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27932 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27940 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27959 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27987 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27997 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27998 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28007 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28018 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28028 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28072 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28093 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28105 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28118 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28131 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28132 | 28 | — | 0400-history-search-selection.js |
| selKey | 28165 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28166 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28190 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28215 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28223 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28252 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28260 | 12 | — | 0400-history-search-selection.js |
| selMore | 28272 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28345 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28350 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28362 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28363 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28379 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28388 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28418 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28432 | 7 | — | 0410-memory-keys.js |
| showMemory | 28439 | 10 | — | 0410-memory-keys.js |
| memOp | 28455 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28474 | 1 | — | 0410-memory-keys.js |
| memRecall | 28483 | 3 | — | 0410-memory-keys.js |
| memAdd | 28488 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28558 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28564 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28581 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28586 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28603 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28613 | 5 | — | 0420-what-is-new.js |
| CARDS | 28620 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28628 | 5 | — | 0420-what-is-new.js |
| closeNews | 28635 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28636 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28680 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28703 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28704 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28707 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28718 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28720 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28749 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28759 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28764 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28773 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28823 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28825 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28841 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28851 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28861 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28869 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28871 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28892 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28914 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28932 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28941 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28958 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28961 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28967 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28976 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28986 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28997 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29022 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29026 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29033 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29054 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29055 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29069 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29075 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29081 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29096 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29200 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29207 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29235 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29241 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29250 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29257 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29264 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29266 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29272 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29277 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29282 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29283 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29284 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29293 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29298 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29309 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29316 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29340 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29343 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29360 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29391 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29398 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29401 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29404 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29408 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29419 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29438 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29660 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29678 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29680 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29688 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29692 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29699 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29708 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29715 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29722 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29750 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29751 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29755 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29767 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29781 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29843 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29876 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29963 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29976 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30013 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30015 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30017 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30020 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30027 | 1 | — | 0440-everyday-calculations.js |
| grown | 30030 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30032 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30111 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30113 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30152 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30159 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30161 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30162 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30164 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30164 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30166 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30168 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30171 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30175 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30175 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30177 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30178 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30179 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30181 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30183 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30196 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30200 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30201 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30205 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30264 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30274 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30284 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30382 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30456 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30505 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30582 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30626 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30636 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30696 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30703 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30705 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30726 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30727 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30729 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30732 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30733 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30779 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30794 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30798 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30804 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30810 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30857 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30873 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30875 | 5 | — | 0460-statistics-1.js |
| statNum | 30881 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30896 | 5 | — | 0460-statistics-1.js |
| statVal | 30905 | 4 | — | 0460-statistics-1.js |
| statPlain | 30917 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30928 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30940 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30952 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30965 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30972 | 4 | — | 0460-statistics-1.js |
| statMedian | 30982 | 1 | — | 0460-statistics-1.js |
| statSum | 30986 | 5 | — | 0460-statistics-1.js |
| statOne | 30992 | 17 | — | 0460-statistics-1.js |
| allSame | 31012 | 1 | — | 0460-statistics-1.js |
| statLine | 31015 | 17 | — | 0460-statistics-1.js |
| statR2 | 31034 | 10 | — | 0460-statistics-1.js |
| statModels | 31045 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31165 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31179 | 1 | — | 0460-statistics-1.js |
| notePut | 31180 | 1 | — | 0460-statistics-1.js |
| noteSum | 31181 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31182 | 21 | — | 0460-statistics-1.js |
| slipKey | 31231 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31233 | 155 | — | 0460-statistics-1.js |
| importDecode | 31403 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31421 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31442 | 7 | — | 0460-statistics-1.js |
| importParse | 31450 | 33 | — | 0460-statistics-1.js |
| importFailText | 31483 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31494 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31509 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31585 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31609 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31615 | 2 | — | 0460-statistics-1.js |
| noteWord | 31619 | 1 | — | 0460-statistics-1.js |
| noteUses | 31621 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31635 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32329 | 9 | — | 0470-statistics-2.js |
| DISTS | 32339 | 7 | — | 0470-statistics-2.js |
| distCheck | 32348 | 7 | — | 0470-statistics-2.js |
| distPdf | 32356 | 14 | — | 0470-statistics-2.js |
| distMoments | 32391 | 7 | — | 0470-statistics-2.js |
| distRange | 32398 | 8 | — | 0470-statistics-2.js |
| distExpr | 32412 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32429 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32472 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32500 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32516 | 8 | — | 0470-statistics-2.js |
| tickNum | 32524 | 1 | — | 0470-statistics-2.js |
| binStep | 32528 | 10 | — | 0470-statistics-2.js |
| statPoly | 32539 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32560 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32562 | 1 | — | 0470-statistics-2.js |
| statsNow | 32568 | 1 | — | 0470-statistics-2.js |
| statsWith | 32575 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32587 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32610 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32624 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33374 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33378 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33379 | 1 | — | 0470-statistics-2.js |
| unitKind | 33390 | 1 | — | 0470-statistics-2.js |
| convUnits | 33393 | 1 | — | 0470-statistics-2.js |
| unitShort | 33395 | 1 | — | 0470-statistics-2.js |
| unitName | 33397 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33399 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33400 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33402 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33404 | 4 | — | 0470-statistics-2.js |
| plainText | 33414 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33416 | 6 | — | 0470-statistics-2.js |
| currencySign | 33423 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33428 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33430 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33433 | 1 | — | 0470-statistics-2.js |
| unitParts | 33435 | 12 | — | 0470-statistics-2.js |
| unitFind | 33448 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33462 | 33 | — | 0470-statistics-2.js |
| openConverter | 33497 | 5 | — | 0470-statistics-2.js |
| convertPane | 33509 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33516 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33970 | 1 | — | 0480-tools-1.js |
| toolMatches | 33971 | 6 | — | 0480-tools-1.js |
| toolTexts | 33982 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33995 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34004 | 4 | — | 0480-tools-1.js |
| toolMoment | 34013 | 1 | — | 0480-tools-1.js |
| toolCopy | 34014 | 1 | — | 0480-tools-1.js |
| toolKeep | 34015 | 1 | — | 0480-tools-1.js |
| toolMemo | 34017 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34018 | 1 | — | 0480-tools-1.js |
| itApi | 34019 | 8 | — | 0480-tools-1.js |
| loadCAD | 34028 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34034 | 4 | — | 0480-tools-1.js |
| cadApi | 34038 | 12 | — | 0480-tools-1.js |
| openCAD | 34050 | 4 | — | 0480-tools-1.js |
| pickCad | 34056 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34081 | 8 | — | 0480-tools-1.js |
| cadArrived | 34089 | 26 | — | 0480-tools-1.js |
| loadAR | 34116 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34119 | 4 | — | 0480-tools-1.js |
| arApi | 34125 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34132 | 3 | — | 0480-tools-1.js |
| loadTech | 34138 | 4 | — | 0480-tools-1.js |
| jsonOf | 34142 | 1 | — | 0480-tools-1.js |
| techApi | 34143 | 23 | — | 0480-tools-1.js |
| openTech | 34166 | 3 | — | 0480-tools-1.js |
| openToolLine | 34170 | 1 | — | 0480-tools-1.js |
| itKindOf | 34175 | 17 | — | 0480-tools-1.js |
| itWork | 34192 | 4 | — | 0480-tools-1.js |
| itPreview | 34197 | 8 | — | 0480-tools-1.js |
| itCommit | 34206 | 13 | — | 0480-tools-1.js |
| updateItBand | 34222 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34238 | 3 | — | 0480-tools-1.js |
| useTool | 34241 | 11 | — | 0480-tools-1.js |
| toolRow | 34252 | 5 | — | 0480-tools-1.js |
| openTools | 34257 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34323 | 2 | — | 0480-tools-1.js |
| PV | 34326 | 23 | — | 0480-tools-1.js |
| PHYS | 34351 | 146 | — | 0480-tools-1.js |
| sigDigits | 34498 | 8 | — | 0480-tools-1.js |
| sigRound | 34510 | 16 | — | 0480-tools-1.js |
| unitShow | 34527 | 1 | — | 0480-tools-1.js |
| supNum | 34528 | 1 | — | 0480-tools-1.js |
| unitDim | 34531 | 8 | — | 0480-tools-1.js |
| closedExpr | 34542 | 1 | — | 0480-tools-1.js |
| physValue | 34543 | 16 | — | 0480-tools-1.js |
| physParse | 34560 | 6 | — | 0480-tools-1.js |
| physAsk | 34579 | 1 | — | 0480-tools-1.js |
| physGate | 34581 | 21 | — | 0480-tools-1.js |
| physSolve | 34602 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34654 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34851 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34852 | 1 | — | 0480-tools-1.js |
| prRng | 34855 | 5 | — | 0480-tools-1.js |
| prGcd | 34860 | 1 | — | 0480-tools-1.js |
| prQ | 34861 | 1 | — | 0480-tools-1.js |
| prQtext | 34862 | 1 | — | 0480-tools-1.js |
| prPoly | 34865 | 9 | — | 0480-tools-1.js |
| prMake | 34875 | 75 | — | 0480-tools-1.js |
| prSteps | 34951 | 1 | — | 0480-tools-1.js |
| prAsk | 34952 | 6 | — | 0480-tools-1.js |
| prAnswer | 34959 | 8 | — | 0480-tools-1.js |
| prParts | 34968 | 7 | — | 0480-tools-1.js |
| prJudge | 34976 | 23 | — | 0480-tools-1.js |
| prHint | 35000 | 11 | — | 0480-tools-1.js |
| prRedo | 35011 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35012 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35013 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35017 | 2 | — | 0480-tools-1.js |
| prIsIT | 35019 | 1 | — | 0480-tools-1.js |
| prSub | 35020 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35021 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35022 | 76 | — | 0480-tools-1.js |
| prAskIT | 35098 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35124 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35136 | 18 | — | 0480-tools-1.js |
| prHintIT | 35155 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35183 | 32 | — | 0480-tools-1.js |
| itGoName | 35331 | 6 | — | 0490-tools-2.js |
| itGo | 35337 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35342 | 23 | — | 0490-tools-2.js |
| openITIndex | 35365 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35379 | 13 | — | 0490-tools-2.js |
| prPrint | 35392 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35402 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35512 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35596 | 1 | — | 0490-tools-2.js |
| cardOf | 35605 | 1 | — | 0490-tools-2.js |
| levelName | 35606 | 1 | — | 0490-tools-2.js |
| openLearn | 35607 | 30 | — | 0490-tools-2.js |
| cardGraph | 35638 | 37 | — | 0490-tools-2.js |
| cardExample | 35679 | 18 | — | 0490-tools-2.js |
| cardSection | 35697 | 1 | — | 0490-tools-2.js |
| symLearned | 35714 | 1 | — | 0490-tools-2.js |
| symDictInto | 35715 | 25 | — | 0490-tools-2.js |
| symExample | 35744 | 7 | — | 0490-tools-2.js |
| symSlider | 35752 | 28 | — | 0490-tools-2.js |
| openSymCard | 35781 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35808 | 33 | — | 0490-tools-2.js |
| openCard | 35842 | 34 | — | 0490-tools-2.js |
| autoArgs | 35877 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35878 | 27 | — | 0490-tools-2.js |
| keyWhere | 35909 | 8 | — | 0490-tools-2.js |
| howShown | 35917 | 1 | — | 0490-tools-2.js |
| howGo | 35918 | 1 | — | 0490-tools-2.js |
| howRow | 35919 | 9 | — | 0490-tools-2.js |
| cardForLine | 35929 | 24 | — | 0490-tools-2.js |
| cardKeys | 35954 | 1 | — | 0490-tools-2.js |
| cardHow | 35959 | 7 | — | 0490-tools-2.js |
| lsE | 35967 | 1 | — | 0490-tools-2.js |
| lsS | 35968 | 1 | — | 0490-tools-2.js |
| ownText | 35970 | 1 | — | 0490-tools-2.js |
| lessonFill | 35981 | 10 | — | 0490-tools-2.js |
| prHow | 35993 | 1 | — | 0490-tools-2.js |
| unitSheet | 35996 | 10 | — | 0490-tools-2.js |
| newestLine | 36009 | 1 | — | 0490-tools-2.js |
| openToolId | 36010 | 1 | — | 0490-tools-2.js |
| open3dTry | 36011 | 7 | — | 0490-tools-2.js |
| needLine | 36018 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36019 | 36 | — | 0490-tools-2.js |
| openAppCard | 36055 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36074 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36079 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36087 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36099 | 8 | — | 0500-lists.js |
| openLists | 36107 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36131 | 2 | — | 0510-result-actions.js |
| copyActs | 36133 | 1 | — | 0510-result-actions.js |
| valueSheet | 36134 | 6 | — | 0510-result-actions.js |
| resultSheet | 36148 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36161 | 7 | — | 0510-result-actions.js |
| keepResult | 36176 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36186 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36359 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36567 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36610 | 1 | — | 0520-settings.js |
| updateChips | 36611 | 12 | — | 0520-settings.js |
| fitBar | 36631 | 6 | — | 0520-settings.js |
| fitEntry | 36656 | 27 | — | 0520-settings.js |
| fieldInSight | 36685 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36695 | 10 | — | 0520-settings.js |
| precisionOther | 36706 | 6 | — | 0520-settings.js |
| cycle | 36712 | 7 | — | 0520-settings.js |
| quickNow | 36723 | 1 | — | 0520-settings.js |
| quickSheet | 36724 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36746 | 6 | — | 0520-settings.js |
| saveSettings | 36757 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36775 | 5 | — | 0530-about.js |
| shareApp | 36781 | 6 | — | 0530-about.js |
| sendFeedback | 36789 | 9 | — | 0530-about.js |
| openAbout | 36798 | 51 | — | 0530-about.js |
| loadLicenses | 36850 | 10 | — | 0530-about.js |
| openLicenses | 36860 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36889 | 1 | — | 0540-pro.js |
| proPrompt | 36895 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36932 | 5 | — | 0540-pro.js |
| openTerms | 36940 | 1 | — | 0540-pro.js |
| cautionLine | 36946 | 4 | — | 0540-pro.js |
| joinSentences | 36951 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36956 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36968 | 1 | — | 0540-pro.js |
| PRO_LINE | 36970 | 24 | — | 0540-pro.js |
| PRO_INFO | 36995 | 32 | — | 0540-pro.js |
| proFeatures | 37031 | 7 | — | 0540-pro.js |
| proIco | 37061 | 6 | — | 0540-pro.js |
| freeFeatures | 37068 | 6 | — | 0540-pro.js |
| openPro | 37074 | 7 | — | 0540-pro.js |
| proStrip | 37085 | 18 | — | 0540-pro.js |
| fillPro | 37103 | 78 | — | 0540-pro.js |
| buyPro | 37181 | 4 | — | 0540-pro.js |
| restorePro | 37185 | 5 | — | 0540-pro.js |
| proChanged | 37191 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37207 | 30 | — | 0550-export.js |
| plainNumber | 37242 | 4 | — | 0550-export.js |
| clearHistImport | 37254 | 4 | histImport | 0550-export.js |
| importHistory | 37258 | 6 | histImport | 0550-export.js |
| csvContext | 37279 | 6 | — | 0550-export.js |
| readContext | 37285 | 13 | — | 0550-export.js |
| mapSnapshot | 37298 | 1 | — | 0550-export.js |
| fitFormOk | 37303 | 1 | — | 0550-export.js |
| histArith | 37304 | 1 | — | 0550-export.js |
| histValueOk | 37305 | 1 | — | 0550-export.js |
| saysExact | 37308 | 1 | — | 0550-export.js |
| keptValueOk | 37309 | 1 | — | 0550-export.js |
| histDec | 37317 | 1 | — | 0550-export.js |
| histKindCell | 37325 | 1 | — | 0550-export.js |
| histValueCell | 37333 | 1 | — | 0550-export.js |
| histSolFits | 37336 | 9 | — | 0550-export.js |
| histValueFits | 37348 | 21 | — | 0550-export.js |
| histToolFromFile | 37373 | 15 | — | 0550-export.js |
| exprForm | 37392 | 1 | — | 0550-export.js |
| histKeyExpr | 37393 | 1 | — | 0550-export.js |
| histFromComma | 37395 | 7 | — | 0550-export.js |
| histFromFile | 37406 | 6 | — | 0550-export.js |
| histExprFromFile | 37415 | 4 | — | 0550-export.js |
| histMinute | 37421 | 1 | — | 0550-export.js |
| histFileSame | 37434 | 23 | — | 0550-export.js |
| histAnswerKey | 37460 | 6 | — | 0550-export.js |
| histSameLine | 37469 | 2 | — | 0550-export.js |
| renumberRead | 37475 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37490 | 6 | — | 0550-export.js |
| parseHistoryFile | 37497 | 94 | — | 0550-export.js |
| histCsvKey | 37616 | 1 | — | 0550-export.js |
| readHistoryFile | 37625 | 85 | histPinned | 0550-export.js |
| historyFileText | 37714 | 1 | — | 0550-export.js |
| exportHistory | 37717 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37748 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37753 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37761 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37771 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37777 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37786 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37804 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37834 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37857 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37864 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37901 | 7 | — | 0570-back-pause.js |
| resetKeys | 37912 | 5 | — | 0570-back-pause.js |
| resetSheet | 37917 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37942 | 12 | — | 0570-back-pause.js |
| undoReady | 37956 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37960 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37962 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37965 | 7 | — | 0570-back-pause.js |
| resetAll | 37972 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38002 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38011 | 23 | — | 0570-back-pause.js |
| defsOf | 38034 | 1 | — | 0570-back-pause.js |
| namesGone | 38036 | 10 | — | 0570-back-pause.js |
| putBackLater | 38049 | 7 | — | 0570-back-pause.js |
| lostSheet | 38058 | 10 | — | 0570-back-pause.js |
| resetUndo | 38068 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38129 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38138 | 4 | — | 0570-back-pause.js |
| plainObj | 38142 | 1 | — | 0570-back-pause.js |
| keptInner | 38144 | 1 | — | 0570-back-pause.js |
| nameOk | 38146 | 1 | — | 0570-back-pause.js |
| textOk | 38147 | 1 | — | 0570-back-pause.js |
| defVarOk | 38148 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38149 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38152 | 2 | — | 0570-back-pause.js |
| backupValue | 38155 | 57 | — | 0570-back-pause.js |
| backupCheck | 38215 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38264 | 4 | — | 0570-back-pause.js |
| utf8Size | 38289 | 10 | — | 0570-back-pause.js |
| megabytes | 38299 | 1 | — | 0570-back-pause.js |
| groupedInt | 38300 | 1 | — | 0570-back-pause.js |
| backupOver | 38302 | 35 | — | 0570-back-pause.js |
| backupData | 38338 | 24 | — | 0570-back-pause.js |
| backupExport | 38362 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38399 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38413 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38431 | 13 | — | 0570-back-pause.js |
| backupArrived | 38445 | 7 | — | 0570-back-pause.js |
| backupSheet | 38453 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38483 | 1 | — | 0570-back-pause.js |
| defineEach | 38485 | 13 | — | 0570-back-pause.js |
| backupApply | 38498 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38549 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38550 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38583 | 3 | — | 0580-boot.js |
| activeSkin | 38586 | 1 | — | 0580-boot.js |
| skinFace | 38588 | 6 | — | 0580-boot.js |
| openSettingAt | 38595 | 8 | — | 0580-boot.js |
| openThemes | 38604 | 5 | — | 0580-boot.js |
| closeSkinTip | 38614 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38615 | 21 | skinTip | 0580-boot.js |
| tellBars | 38639 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38649 | 7 | — | 0580-boot.js |
| addKeyHint | 38657 | 4 | — | 0580-boot.js |
| syncKeyHints | 38661 | 6 | — | 0580-boot.js |
| fitKeyHints | 38669 | 13 | — | 0580-boot.js |
| applyTheme | 38683 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38714 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38739 | 19 | — | 0580-boot.js |
| chooseLanguage | 38761 | 5 | — | 0580-boot.js |
| langAutoLabel | 38767 | 5 | — | 0580-boot.js |
| langAutoNote | 38772 | 1 | — | 0580-boot.js |
| setLanguage | 38773 | 25 | — | 0580-boot.js |
| boot | 38822 | 29 | — | 0580-boot.js |
| startupMark | 38856 | 8 | — | 0580-boot.js |
| startEngine | 38864 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
