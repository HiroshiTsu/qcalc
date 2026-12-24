# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,349、ページの関数の一番上の関数 1,667、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23322 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31226 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30257 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24713 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5327 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23066 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26151 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28125 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34793 | 208 | settings | 0520-settings.js |
| buildConverter | 31982 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13871 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16791 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25365 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22151 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9194 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33037 | 187 | tools | 0480-tools-1.js |
| build3d | 19462 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21144 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20229 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17014 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21943 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11575 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29857 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26504 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32788 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16534 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17577 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4800 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16286 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14566 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11743 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1798 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2796 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28359 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10933 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1805 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2297 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2533 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26676 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8313 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2761 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26804 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30130 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1802 | 52 | 2 | keepLine, releaseKept |
| histSel | 1780 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1807 | 7 | 2 | liveCell, liveCellOff |
| page | 2089 | 7 | 2 | setPage, settingsChanged |
| sugData | 12694 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1782 | 5 | 2 | memAdd, memOp |
| backupTip | 36976 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1780 | 4 | 2 | closeNews, showNews |
| fromBand | 1808 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5291 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5291 | 3 | 2 | commit, commitWork |
| skinTip | 37041 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1780 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1807 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1878 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1806 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5291 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12128 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12694 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35681 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 82 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3460 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2341 | 6 | 1 | foldKeys |
| dualKeys | 2297 | 5 | 1 | applyDualKeys |
| histTouching | 1821 | 4 | 1 | histTouchEnd |
| rpnKeys | 2252 | 4 | 1 | buildKeypad |
| digitsSeen | 27563 | 4 | 1 | digitsMark |
| histReveal | 1811 | 3 | 1 | revealHistLine |
| pinch | 1938 | 3 | 1 | bindPinch |
| engineName | 35194 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1806 | 2 | 1 | showPreview |
| progEl | 2469 | 2 | 1 | progBand |
| rpnEl | 2668 | 2 | 1 | rpnPaint |
| previewTimer | 3460 | 2 | 1 | exprChanged |
| busyTimer | 5291 | 2 | 1 | commitWork |
| flashTimer | 5614 | 2 | 1 | flashRecorded |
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
| textMax | 787 | 1 | — | 0040-settings.js |
| clampText | 788 | 1 | — | 0040-settings.js |
| textFactor | 789 | 1 | — | 0040-settings.js |
| textScale | 790 | 1 | — | 0040-settings.js |
| histScale | 791 | 1 | — | 0040-settings.js |
| wrapMode | 799 | 1 | — | 0040-settings.js |
| wrapChars | 800 | 1 | — | 0040-settings.js |
| applyWrap | 801 | 5 | — | 0040-settings.js |
| applyTextSize | 810 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 826 | 5 | refitT | 0040-settings.js |
| setTextFactor | 833 | 8 | — | 0040-settings.js |
| saveSettings | 891 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 911 | 4 | — | 0050-number-format.js |
| localeFormat | 918 | 11 | — | 0050-number-format.js |
| groupLike | 936 | 14 | — | 0050-number-format.js |
| applyNumFmt | 951 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 983 | 14 | — | 0050-number-format.js |
| isDigit | 997 | 1 | — | 0050-number-format.js |
| ungroupDots | 1003 | 5 | — | 0050-number-format.js |
| unApart | 1011 | 1 | — | 0050-number-format.js |
| toInternal | 1012 | 12 | — | 0050-number-format.js |
| basedPoint | 1025 | 1 | — | 0050-number-format.js |
| toDisplay | 1030 | 1 | — | 0050-number-format.js |
| answerDisplay | 1032 | 1 | — | 0050-number-format.js |
| withSigns | 1033 | 7 | — | 0050-number-format.js |
| displayed | 1040 | 8 | — | 0050-number-format.js |
| mathSource | 1065 | 13 | — | 0050-number-format.js |
| commaMath | 1079 | 17 | — | 0050-number-format.js |
| decSign | 1097 | 1 | — | 0050-number-format.js |
| digitSpaces | 1109 | 27 | — | 0050-number-format.js |
| groupedRun | 1139 | 11 | — | 0050-number-format.js |
| barsProblem | 1153 | 5 | — | 0050-number-format.js |
| formatProblem | 1159 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1207 | 8 | — | 0060-pro.js |
| proOffered | 1215 | 1 | — | 0060-pro.js |
| hasPro | 1216 | 1 | — | 0060-pro.js |
| proGate | 1287 | 6 | — | 0060-pro.js |
| maxPrecision | 1293 | 1 | — | 0060-pro.js |
| try3dLeft | 1303 | 4 | — | 0060-pro.js |
| can3d | 1307 | 1 | — | 0060-pro.js |
| may3d | 1309 | 1 | — | 0060-pro.js |
| open3dOk | 1311 | 6 | — | 0060-pro.js |
| startTry3d | 1317 | 6 | — | 0060-pro.js |
| endTry3d | 1324 | 7 | — | 0060-pro.js |
| showTry3d | 1331 | 1 | — | 0060-pro.js |
| trycadLeft | 1336 | 1 | — | 0060-pro.js |
| trycadMark | 1340 | 1 | — | 0060-pro.js |
| trycadWasOn | 1341 | 1 | — | 0060-pro.js |
| cadOk | 1342 | 12 | — | 0060-pro.js |
| endTrycad | 1354 | 6 | — | 0060-pro.js |
| left3d | 1362 | 6 | — | 0060-pro.js |
| reviewApi | 1392 | 4 | — | 0060-pro.js |
| reviewRec | 1396 | 1 | — | 0060-pro.js |
| installTime | 1404 | 6 | — | 0060-pro.js |
| reviewWhy | 1411 | 22 | — | 0060-pro.js |
| reviewMoment | 1434 | 6 | — | 0060-pro.js |
| askReview | 1440 | 6 | — | 0060-pro.js |
| reviewNote | 1446 | 1 | — | 0060-pro.js |
| noteUse | 1452 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1457 | 9 | — | 0060-pro.js |
| reviewDone | 1467 | 7 | — | 0060-pro.js |
| decimalsOnly | 1481 | 1 | — | 0060-pro.js |
| optsFor | 1482 | 4 | — | 0060-pro.js |
| addNotes | 1489 | 4 | — | 0060-pro.js |
| exactBeside | 1496 | 4 | — | 0060-pro.js |
| plainerForms | 1500 | 17 | — | 0060-pro.js |
| engineOpts | 1517 | 7 | — | 0060-pro.js |
| timeLimit | 1547 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1565 | 14 | — | 0070-history.js |
| histLineCheck | 1607 | 16 | — | 0070-history.js |
| validAnsNo | 1623 | 1 | — | 0070-history.js |
| histNoOf | 1641 | 1 | — | 0070-history.js |
| numberLines | 1644 | 6 | histNo | 0070-history.js |
| ansSkip | 1659 | 1 | — | 0070-history.js |
| setAnsNos | 1668 | 4 | ansNos | 0070-history.js |
| ansOf | 1674 | 13 | — | 0070-history.js |
| ansFollowHistory | 1689 | 9 | — | 0070-history.js |
| ansOfNow | 1699 | 7 | — | 0070-history.js |
| keepAsAns | 1708 | 15 | — | 0070-history.js |
| ansNowIndex | 1724 | 6 | — | 0070-history.js |
| ansNowAt | 1731 | 6 | — | 0070-history.js |
| toAsk | 1752 | 1 | — | 0070-history.js |
| askUses | 1753 | 16 | — | 0070-history.js |
| saveHistoryNow | 1770 | 1 | — | 0070-history.js |
| trimHistory | 1773 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1832 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1838 | 1 | — | 0080-elements-1.js |
| histUser | 1839 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1840 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1866 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1881 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1892 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1914 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1920 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1939 | 1 | — | 0080-elements-1.js |
| pinchApply | 1942 | 9 | — | 0080-elements-1.js |
| freezeLong | 1955 | 9 | — | 0080-elements-1.js |
| thawLong | 1964 | 1 | — | 0080-elements-1.js |
| bindPinch | 1965 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2075 | 1 | — | 0080-elements-1.js |
| makeKey | 2114 | 45 | — | 0080-elements-1.js |
| bindPress | 2162 | 26 | — | 0080-elements-1.js |
| openVarPop | 2191 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2203 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2209 | 1 | — | 0080-elements-1.js |
| symPage | 2213 | 23 | — | 0080-elements-1.js |
| symFields | 2237 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2253 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2299 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2322 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2323 | 12 | — | 0080-elements-1.js |
| foldKeys | 2342 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2358 | 35 | — | 0080-elements-1.js |
| setPage | 2393 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2406 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2419 | 9 | — | 0080-elements-1.js |
| progOn | 2439 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2440 | 4 | — | 0080-elements-1.js |
| progType | 2445 | 7 | — | 0080-elements-1.js |
| progInt | 2453 | 5 | — | 0080-elements-1.js |
| progParts | 2458 | 11 | — | 0080-elements-1.js |
| progBand | 2470 | 10 | progEl | 0080-elements-1.js |
| progSave | 2480 | 1 | — | 0080-elements-1.js |
| rpnClean | 2496 | 10 | — | 0080-elements-1.js |
| rpnItem | 2507 | 8 | — | 0080-elements-1.js |
| rpnLine | 2516 | 1 | — | 0080-elements-1.js |
| rpnFill | 2518 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2525 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2532 | 1 | — | 0080-elements-1.js |
| rpnSave | 2534 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2535 | 1 | — | 0080-elements-1.js |
| rpnKey | 2539 | 7 | — | 0080-elements-1.js |
| rpnArg | 2549 | 14 | — | 0080-elements-1.js |
| rpnWork | 2566 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2576 | 1 | — | 0080-elements-1.js |
| rpnTake | 2577 | 15 | — | 0080-elements-1.js |
| rpnOp | 2592 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2617 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2628 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2639 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2645 | 7 | — | 0080-elements-1.js |
| rpnShown | 2656 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2669 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2699 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2704 | 6 | — | 0080-elements-1.js |
| progRefresh | 2711 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2716 | 37 | — | 0080-elements-1.js |
| offerUndo | 2762 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2767 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2785 | 8 | — | 0080-elements-1.js |
| tgt | 2797 | 1 | — | 0080-elements-1.js |
| targetChanged | 2798 | 1 | — | 0080-elements-1.js |
| boxSelected | 2800 | 1 | — | 0080-elements-1.js |
| insert | 2801 | 32 | — | 0080-elements-1.js |
| naturalKey | 2838 | 17 | — | 0080-elements-1.js |
| naturalMove | 2857 | 11 | — | 0080-elements-1.js |
| mlOn | 2875 | 1 | — | 0080-elements-1.js |
| mlSetup | 2886 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2915 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2917 | 1 | — | 0080-elements-1.js |
| mlFromField | 2920 | 12 | — | 0080-elements-1.js |
| mlChanged | 2933 | 12 | — | 0080-elements-1.js |
| mlWords | 2946 | 5 | — | 0080-elements-1.js |
| mlTeX | 2956 | 15 | — | 0080-elements-1.js |
| mlInsert | 2972 | 11 | — | 0080-elements-1.js |
| mlAction | 2984 | 9 | — | 0080-elements-1.js |
| action | 2993 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3083 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3201 | 14 | — | 0080-elements-1.js |
| autosize | 3215 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3237 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3244 | 15 | — | 0080-elements-1.js |
| revealX | 3259 | 15 | — | 0080-elements-1.js |
| focusExpr | 3274 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3292 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3332 | 1 | — | 0086-key-modes.js |
| kmParen | 3334 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3340 | 5 | — | 0086-key-modes.js |
| kmPlace | 3347 | 4 | — | 0086-key-modes.js |
| kmBuild | 3351 | 15 | — | 0086-key-modes.js |
| kmSet | 3366 | 4 | — | 0086-key-modes.js |
| kmSync | 3371 | 18 | — | 0086-key-modes.js |
| kmLeave | 3390 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3394 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3413 | 9 | — | 0090-elements-2.js |
| givenExpr | 3429 | 21 | — | 0090-elements-2.js |
| normalizeField | 3450 | 7 | — | 0090-elements-2.js |
| noteField | 3467 | 9 | — | 0090-elements-2.js |
| stepField | 3476 | 13 | — | 0090-elements-2.js |
| syncTyping | 3491 | 1 | — | 0090-elements-2.js |
| exprChanged | 3492 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3513 | 1 | — | 0090-elements-2.js |
| asRead | 3514 | 1 | — | 0090-elements-2.js |
| treeProblem | 3516 | 17 | — | 0090-elements-2.js |
| isOpen | 3534 | 1 | — | 0090-elements-2.js |
| updateMathView | 3539 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3569 | 8 | — | 0090-elements-2.js |
| mathMarks | 3580 | 9 | — | 0090-elements-2.js |
| naturalSource | 3592 | 8 | — | 0090-elements-2.js |
| revealAt | 3600 | 10 | — | 0090-elements-2.js |
| revealIn | 3611 | 5 | — | 0090-elements-2.js |
| inputNotes | 3648 | 75 | — | 0090-elements-2.js |
| withNotes | 3725 | 10 | — | 0090-elements-2.js |
| previewFor | 3737 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3762 | 9 | — | 0090-elements-2.js |
| previewRefs | 3774 | 9 | — | 0090-elements-2.js |
| runPreview | 3783 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3820 | 16 | — | 0090-elements-2.js |
| shownText | 3837 | 6 | — | 0090-elements-2.js |
| displayResult | 3843 | 6 | — | 0090-elements-2.js |
| copyResultText | 3851 | 5 | — | 0090-elements-2.js |
| latexOf | 3859 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3893 | 20 | — | 0090-elements-2.js |
| ungroupText | 3915 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3921 | 4 | — | 0090-elements-2.js |
| resultText | 3925 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3936 | 40 | — | 0090-elements-2.js |
| supText | 3989 | 1 | — | 0090-elements-2.js |
| topApprox | 3991 | 13 | — | 0090-elements-2.js |
| resultLines | 4005 | 7 | — | 0090-elements-2.js |
| hasUnits | 4013 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4019 | 7 | — | 0090-elements-2.js |
| numberNodes | 4029 | 41 | — | 0090-elements-2.js |
| plainInto | 4071 | 14 | — | 0090-elements-2.js |
| groupText | 4091 | 14 | — | 0090-elements-2.js |
| mathWords | 4109 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4173 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4204 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4241 | 7 | — | 0090-elements-2.js |
| showResult | 4248 | 20 | — | 0090-elements-2.js |
| showReply | 4268 | 1 | — | 0090-elements-2.js |
| fitLines | 4271 | 33 | — | 0090-elements-2.js |
| isMathWord | 4307 | 1 | — | 0090-elements-2.js |
| mathResult | 4310 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4521 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4522 | 6 | — | 0090-elements-2.js |
| kindText | 4560 | 7 | — | 0090-elements-2.js |
| localMessage | 4569 | 15 | — | 0090-elements-2.js |
| sayable | 4592 | 1 | — | 0090-elements-2.js |
| POLE | 4593 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4594 | 1 | — | 0090-elements-2.js |
| typedCall | 4596 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4600 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4611 | 1 | — | 0100-giac-1.js |
| casKind | 4615 | 4 | — | 0100-giac-1.js |
| lateReply | 4619 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4621 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4632 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4633 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4643 | 7 | — | 0100-giac-1.js |
| casHint | 4651 | 13 | — | 0100-giac-1.js |
| casLoad | 4667 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4671 | 9 | — | 0100-giac-1.js |
| casFailText | 4682 | 1 | — | 0100-giac-1.js |
| casPlain | 4689 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4690 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4695 | 6 | — | 0100-giac-1.js |
| casChecks | 4704 | 1 | — | 0100-giac-1.js |
| casSame | 4705 | 1 | — | 0100-giac-1.js |
| casClose | 4705 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4706 | 1 | — | 0100-giac-1.js |
| casCheck | 4706 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4713 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4743 | 21 | — | 0100-giac-1.js |
| casAngled | 4769 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4775 | 12 | — | 0100-giac-1.js |
| casSigned | 4790 | 9 | — | 0100-giac-1.js |
| casTry | 4800 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4946 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4969 | 64 | — | 0100-giac-1.js |
| whyNone | 5034 | 6 | — | 0100-giac-1.js |
| topArgs | 5041 | 10 | — | 0100-giac-1.js |
| orderNote | 5053 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5056 | 1 | — | 0100-giac-1.js |
| engineForm | 5057 | 1 | — | 0100-giac-1.js |
| exactAgain | 5068 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5079 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5117 | 15 | — | 0100-giac-1.js |
| quantityName | 5132 | 1 | — | 0100-giac-1.js |
| dimText | 5134 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5146 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5151 | 25 | — | 0100-giac-1.js |
| showPreview | 5184 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5196 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5197 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5198 | 36 | — | 0100-giac-1.js |
| inchHint | 5237 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5248 | 1 | — | 0100-giac-1.js |
| symbolNote | 5251 | 21 | — | 0100-giac-1.js |
| inchNote | 5272 | 11 | — | 0100-giac-1.js |
| cutMessage | 5284 | 6 | — | 0100-giac-1.js |
| commit | 5308 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5324 | 3 | — | 0100-giac-1.js |
| commitWork | 5327 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5608 | 1 | — | 0100-giac-1.js |
| keptStale | 5609 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5611 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5615 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5624 | 12 | — | 0100-giac-1.js |
| keepLine | 5636 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5677 | 20 | — | 0100-giac-1.js |
| releaseKept | 5699 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5731 | 1 | — | 0100-giac-1.js |
| keptCut | 5738 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5789 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5814 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5824 | 16 | — | 0100-giac-1.js |
| definitionMade | 5840 | 24 | — | 0100-giac-1.js |
| setInput | 5864 | 12 | — | 0100-giac-1.js |
| hasAns | 5882 | 1 | — | 0110-giac-2.js |
| ansResolved | 5883 | 14 | — | 0110-giac-2.js |
| ansAgain | 5902 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5926 | 7 | — | 0110-giac-2.js |
| announce | 5958 | 7 | — | 0110-giac-2.js |
| formBoxes | 5991 | 1 | — | 0110-giac-2.js |
| cfRow | 5993 | 1 | — | 0110-giac-2.js |
| cfCol | 5994 | 1 | — | 0110-giac-2.js |
| cfOp | 5995 | 1 | — | 0110-giac-2.js |
| cfBig | 5996 | 1 | — | 0110-giac-2.js |
| cfT | 5997 | 1 | — | 0110-giac-2.js |
| cfLbl | 5998 | 1 | — | 0110-giac-2.js |
| textWidth | 6098 | 1 | — | 0110-giac-2.js |
| cfTeX | 6100 | 1 | — | 0110-giac-2.js |
| renderTeX | 6101 | 4 | — | 0110-giac-2.js |
| scanBox | 6109 | 11 | — | 0110-giac-2.js |
| boxText | 6121 | 5 | — | 0110-giac-2.js |
| asUnknown | 6129 | 5 | — | 0110-giac-2.js |
| formUnknown | 6137 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6139 | 9 | — | 0110-giac-2.js |
| formVar | 6149 | 5 | — | 0110-giac-2.js |
| formValue | 6154 | 10 | — | 0110-giac-2.js |
| eqNames | 6165 | 4 | — | 0110-giac-2.js |
| countEq | 6169 | 1 | — | 0110-giac-2.js |
| formProblems | 6171 | 36 | — | 0110-giac-2.js |
| formMissing | 6208 | 9 | — | 0110-giac-2.js |
| openForm | 6218 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6341 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6403 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6427 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6477 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6481 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6516 | 7 | — | 0110-giac-2.js |
| showCellPos | 6523 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6528 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6557 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6567 | 1 | — | 0110-giac-2.js |
| buildEquations | 6568 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6602 | 2 | — | 0110-giac-2.js |
| removeEquation | 6604 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6615 | 6 | — | 0110-giac-2.js |
| eqSide | 6622 | 5 | — | 0110-giac-2.js |
| solveExpr | 6627 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6641 | 4 | — | 0110-giac-2.js |
| closeForm | 6645 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6657 | 4 | — | 0110-giac-2.js |
| focusBox | 6664 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6673 | 11 | — | 0110-giac-2.js |
| formEnter | 6687 | 17 | — | 0110-giac-2.js |
| formChanged | 6704 | 68 | — | 0110-giac-2.js |
| revealResult | 6776 | 14 | — | 0110-giac-2.js |
| formInsert | 6791 | 17 | — | 0110-giac-2.js |
| formCalculate | 6808 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6841 | 8 | — | 0110-giac-2.js |
| formRestore | 6849 | 8 | — | 0110-giac-2.js |
| formRemember | 6858 | 19 | — | 0110-giac-2.js |
| keepDraft | 6880 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6885 | 5 | — | 0110-giac-2.js |
| formStep | 6891 | 14 | — | 0110-giac-2.js |
| formClear | 6905 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6916 | 23 | — | 0110-giac-2.js |
| matrixCells | 6940 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6950 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6963 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6980 | 11 | — | 0110-giac-2.js |
| pasteValue | 6993 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7001 | 10 | — | 0110-giac-2.js |
| pastedValues | 7012 | 12 | — | 0110-giac-2.js |
| pasteText | 7026 | 6 | — | 0110-giac-2.js |
| clipApi | 7035 | 1 | — | 0110-giac-2.js |
| clipShow | 7038 | 4 | — | 0110-giac-2.js |
| clipLook | 7042 | 8 | — | 0110-giac-2.js |
| clipPaste | 7050 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7063 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7130 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7139 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7168 | 27 | — | 0110-giac-2.js |
| parseBlock | 7195 | 17 | — | 0110-giac-2.js |
| formPaste | 7212 | 42 | — | 0110-giac-2.js |
| splitTop | 7256 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7267 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7310 | 9 | — | 0110-giac-2.js |
| hasX | 7325 | 1 | — | 0110-giac-2.js |
| r6 | 7326 | 1 | — | 0110-giac-2.js |
| eqVars | 7327 | 4 | — | 0110-giac-2.js |
| formGraphable | 7331 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7351 | 12 | — | 0110-giac-2.js |
| around | 7363 | 1 | — | 0110-giac-2.js |
| pairText | 7364 | 1 | — | 0110-giac-2.js |
| formGraph | 7365 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7449 | 11 | — | 0120-giac-3.js |
| plotSystem | 7461 | 15 | — | 0120-giac-3.js |
| matrixRows | 7487 | 15 | — | 0120-giac-3.js |
| graphRoute | 7502 | 39 | — | 0120-giac-3.js |
| graphOf | 7541 | 23 | — | 0120-giac-3.js |
| graphLabel | 7565 | 2 | — | 0120-giac-3.js |
| plottable | 7572 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7581 | 1 | — | 0120-giac-3.js |
| beforeClose | 7583 | 4 | — | 0120-giac-3.js |
| selectBox | 7589 | 17 | — | 0120-giac-3.js |
| firstPart | 7608 | 1 | — | 0120-giac-3.js |
| referenceParts | 7622 | 1 | — | 0120-giac-3.js |
| referenceText | 7623 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7624 | 1 | — | 0120-giac-3.js |
| lineRefs | 7626 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7627 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7654 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7675 | 22 | — | 0120-giac-3.js |
| putAns | 7701 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7712 | 1 | — | 0120-giac-3.js |
| isOwnName | 7723 | 1 | — | 0120-giac-3.js |
| ansApart | 7724 | 1 | — | 0120-giac-3.js |
| ansFixed | 7725 | 12 | — | 0120-giac-3.js |
| ansNot | 7737 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7751 | 1 | — | 0120-giac-3.js |
| hasConstant | 7782 | 4 | — | 0120-giac-3.js |
| rowValue | 7787 | 9 | — | 0120-giac-3.js |
| insertText | 7799 | 1 | — | 0120-giac-3.js |
| wrapValue | 7800 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7803 | 7 | — | 0120-giac-3.js |
| roundHowText | 7811 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7817 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7823 | 1 | — | 0120-giac-3.js |
| sureZeros | 7828 | 5 | — | 0120-giac-3.js |
| farFrom | 7834 | 8 | — | 0120-giac-3.js |
| halfUlp | 7843 | 1 | — | 0120-giac-3.js |
| keptValue | 7851 | 8 | — | 0120-giac-3.js |
| applyUnc | 7861 | 1 | — | 0120-giac-3.js |
| settlePM | 7866 | 1 | — | 0120-giac-3.js |
| settleUnc | 7871 | 23 | — | 0120-giac-3.js |
| pmRight | 7911 | 1 | — | 0120-giac-3.js |
| lossKind | 7912 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7927 | 1 | — | 0120-giac-3.js |
| lossFound | 7931 | 18 | — | 0120-giac-3.js |
| settleLoss | 7951 | 35 | — | 0120-giac-3.js |
| lossPreview | 7988 | 6 | — | 0120-giac-3.js |
| decParts | 7996 | 1 | — | 0120-giac-3.js |
| sigDigits | 7998 | 1 | — | 0120-giac-3.js |
| roundSig | 8000 | 1 | — | 0120-giac-3.js |
| decAgree | 8002 | 1 | — | 0120-giac-3.js |
| curPrecision | 8004 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8008 | 1 | — | 0120-giac-3.js |
| ansBack | 8024 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8042 | 1 | — | 0120-giac-3.js |
| bigGet | 8048 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8051 | 1 | — | 0120-giac-3.js |
| bigTried | 8052 | 1 | — | 0120-giac-3.js |
| hpGet | 8053 | 1 | — | 0120-giac-3.js |
| selUnc | 8057 | 5 | — | 0120-giac-3.js |
| lineUsable | 8063 | 1 | — | 0120-giac-3.js |
| refApprox | 8065 | 7 | — | 0120-giac-3.js |
| refineRefs | 8076 | 36 | — | 0120-giac-3.js |
| askExact | 8118 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8126 | 10 | — | 0120-giac-3.js |
| knowSure | 8138 | 26 | — | 0120-giac-3.js |
| sureRefs | 8165 | 6 | — | 0120-giac-3.js |
| lineAgain | 8176 | 1 | — | 0120-giac-3.js |
| ungrouped | 8177 | 1 | — | 0120-giac-3.js |
| bigExact | 8178 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8219 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8231 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8237 | 4 | — | 0120-giac-3.js |
| insertResult | 8242 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8280 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8289 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8291 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8297 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8298 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8306 | 1 | — | 0120-giac-3.js |
| renderHistory | 8314 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8353 | 4 | — | 0120-giac-3.js |
| drawOlder | 8357 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8372 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8376 | 12 | — | 0120-giac-3.js |
| historyItem | 8389 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8452 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8478 | 16 | — | 0120-giac-3.js |
| oneItems | 8500 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8501 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8502 | 11 | — | 0120-giac-3.js |
| oneLines | 8513 | 14 | — | 0120-giac-3.js |
| edgeFade | 8529 | 6 | — | 0120-giac-3.js |
| fadeSel | 8539 | 1 | — | 0120-giac-3.js |
| fadesIn | 8540 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8553 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8565 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8595 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8647 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8648 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8656 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8691 | 1 | — | 0120-giac-3.js |
| historyMenu | 8692 | 93 | — | 0120-giac-3.js |
| functionOfX | 8788 | 8 | — | 0120-giac-3.js |
| outerParens | 8797 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8816 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8875 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8885 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8895 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8908 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8912 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8924 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8926 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8939 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8942 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8962 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8968 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8969 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8976 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9006 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9007 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9011 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9029 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9147 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9194 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9385 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9447 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9482 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9503 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10617 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10631 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10634 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10640 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10641 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10658 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10662 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10663 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10675 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10685 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10747 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10787 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10917 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10959 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10966 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10967 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10979 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10980 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10981 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10982 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10988 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11014 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 11023 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11089 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11131 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11140 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11149 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11158 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11168 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11182 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11198 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11203 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11215 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11216 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11218 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11221 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11227 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11240 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11241 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11243 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11250 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11268 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11279 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11284 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11298 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11314 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11321 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11329 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11330 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11379 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11381 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11425 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11443 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11451 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11472 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11473 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11486 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11502 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11536 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11550 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11557 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11558 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11570 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11575 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11735 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11745 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11763 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11772 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11793 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11799 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11820 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11826 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11836 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11851 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11883 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11888 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11927 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11957 | 4 | — | 0150-a-line-of-the.js |
| layers | 11961 | 17 | — | 0150-a-line-of-the.js |
| panel | 11980 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12025 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12100 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12108 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12129 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12134 | 14 | — | 0160-examples.js |
| runStarter | 12148 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12158 | 1 | — | 0160-examples.js |
| useExample | 12300 | 5 | — | 0160-examples.js |
| openExamples | 12305 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12339 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12379 | 7 | — | 0170-catalogs.js |
| catName | 12423 | 1 | — | 0170-catalogs.js |
| openCatalog | 12542 | 73 | — | 0170-catalogs.js |
| localName | 12620 | 6 | — | 0170-catalogs.js |
| catalogRow | 12626 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12667 | 11 | — | 0170-catalogs.js |
| useItem | 12678 | 5 | — | 0170-catalogs.js |
| unitText | 12720 | 5 | — | 0170-catalogs.js |
| loadSugData | 12725 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12732 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12760 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12776 | 15 | — | 0170-catalogs.js |
| unitsIn | 12793 | 14 | — | 0170-catalogs.js |
| unitNote | 12807 | 1 | — | 0170-catalogs.js |
| conversionChips | 12842 | 13 | — | 0170-catalogs.js |
| nameChips | 12857 | 40 | — | 0170-catalogs.js |
| unitCategory | 12898 | 4 | — | 0170-catalogs.js |
| showSuggest | 12902 | 11 | — | 0170-catalogs.js |
| applySuggest | 12914 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12935 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12977 | 62 | — | 0170-catalogs.js |
| argContext | 13045 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13064 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13100 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13128 | 1 | — | 0180-plot.js |
| topParts | 13130 | 12 | — | 0180-plot.js |
| topEquals | 13143 | 9 | — | 0180-plot.js |
| polarText | 13153 | 1 | — | 0180-plot.js |
| lineItems | 13155 | 28 | — | 0180-plot.js |
| equal2dKey | 13187 | 1 | — | 0180-plot.js |
| equal2dFor | 13188 | 9 | — | 0180-plot.js |
| plotItems | 13197 | 7 | — | 0180-plot.js |
| itemDefines | 13207 | 1 | — | 0180-plot.js |
| boxKind | 13222 | 1 | — | 0180-plot.js |
| tRange | 13224 | 1 | — | 0180-plot.js |
| sampleCurve | 13226 | 27 | — | 0180-plot.js |
| marchCells | 13255 | 48 | — | 0180-plot.js |
| gridAxis | 13303 | 1 | — | 0180-plot.js |
| computeImplicit | 13305 | 50 | — | 0180-plot.js |
| implicitWindow | 13356 | 8 | — | 0180-plot.js |
| shownExpr | 13367 | 1 | — | 0180-plot.js |
| setItems | 13368 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13408 | 1 | — | 0190-sliders.js |
| sliderLetters | 13410 | 10 | — | 0190-sliders.js |
| withSliders | 13421 | 4 | — | 0190-sliders.js |
| sliderOf | 13428 | 9 | — | 0190-sliders.js |
| sliderSet | 13437 | 5 | — | 0190-sliders.js |
| sliderValues | 13442 | 5 | — | 0190-sliders.js |
| sliderShown | 13447 | 1 | — | 0190-sliders.js |
| sliderBox | 13450 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13578 | 22 | — | 0190-sliders.js |
| sliderGif | 13602 | 39 | — | 0190-sliders.js |
| frameWithBand | 13642 | 12 | — | 0190-sliders.js |
| closedCurve | 13656 | 6 | — | 0190-sliders.js |
| selfCrossings | 13668 | 35 | — | 0190-sliders.js |
| crossesItself | 13703 | 38 | — | 0190-sliders.js |
| overlapShare | 13744 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13780 | 1 | — | 0190-sliders.js |
| curveValue | 13781 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13797 | 23 | — | 0190-sliders.js |
| computeCurves | 13820 | 12 | — | 0190-sliders.js |
| curvesBox | 13833 | 8 | — | 0190-sliders.js |
| drawCurves | 13841 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13861 | 10 | — | 0190-sliders.js |
| openPlot | 13871 | 204 | — | 0190-sliders.js |
| openPlotWith | 14083 | 30 | — | 0190-sliders.js |
| askEngine | 14118 | 4 | — | 0190-sliders.js |
| askNumber | 14127 | 4 | — | 0190-sliders.js |
| askText | 14133 | 1 | — | 0190-sliders.js |
| withoutC | 14137 | 8 | — | 0190-sliders.js |
| applyPending | 14146 | 45 | — | 0190-sliders.js |
| compute | 14191 | 98 | — | 0190-sliders.js |
| autoView | 14289 | 50 | — | 0190-sliders.js |
| ctlRoom | 14340 | 4 | — | 0190-sliders.js |
| withoutRoom | 14345 | 5 | — | 0190-sliders.js |
| gifRoom | 14351 | 5 | — | 0190-sliders.js |
| niceStep | 14356 | 6 | — | 0190-sliders.js |
| fmt | 14363 | 7 | — | 0190-sliders.js |
| gridValues | 14372 | 8 | — | 0190-sliders.js |
| viewOk | 14381 | 4 | — | 0190-sliders.js |
| draw | 14385 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14496 | 27 | — | 0190-sliders.js |
| shortValue | 14525 | 10 | — | 0190-sliders.js |
| zoom | 14535 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14566 | 134 | — | 0190-sliders.js |
| showPoint | 14700 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14726 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14774 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14775 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14780 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14796 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14800 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14801 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14816 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14845 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14855 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14876 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14932 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14933 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14939 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14950 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14961 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14971 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14997 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15013 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15034 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15041 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15048 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15067 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15085 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15087 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15100 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15127 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15129 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15134 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15147 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15155 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15157 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15177 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15200 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15206 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15213 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15232 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15263 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15275 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15288 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15290 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15295 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15301 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15302 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15304 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15305 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15312 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15323 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15351 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15419 | 62 | — | 0230-area.js |
| syncAreaBox | 15482 | 8 | — | 0230-area.js |
| setAreaOpen | 15492 | 11 | — | 0230-area.js |
| revToggled | 15505 | 11 | — | 0230-area.js |
| revFailed | 15524 | 6 | — | 0230-area.js |
| revLit | 15530 | 1 | — | 0230-area.js |
| revTo3d | 15531 | 25 | — | 0230-area.js |
| revHint | 15558 | 13 | — | 0230-area.js |
| revReady | 15573 | 7 | — | 0230-area.js |
| buildShapes | 15584 | 27 | — | 0230-area.js |
| buildShapes2d | 15611 | 1 | — | 0230-area.js |
| drawShape2d | 15614 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15626 | 23 | — | 0230-area.js |
| areaG | 15649 | 1 | — | 0230-area.js |
| areaTyped | 15653 | 1 | — | 0230-area.js |
| areaPairChanged | 15654 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15726 | 16 | — | 0230-area.js |
| findCrossings | 15746 | 35 | — | 0230-area.js |
| crossingsOver | 15784 | 12 | — | 0230-area.js |
| niceNumber | 15798 | 14 | — | 0230-area.js |
| short | 15812 | 1 | — | 0230-area.js |
| splitRoots | 15814 | 8 | — | 0230-area.js |
| computeArea | 15825 | 11 | — | 0230-area.js |
| areaNotDrawn | 15837 | 10 | — | 0230-area.js |
| areaKey | 15848 | 4 | — | 0230-area.js |
| showAreaMode | 15852 | 7 | — | 0230-area.js |
| setAreaMode | 15859 | 11 | — | 0230-area.js |
| revealArea | 15871 | 9 | — | 0230-area.js |
| computeAreaOnly | 15881 | 75 | — | 0230-area.js |
| seriesY | 15958 | 11 | — | 0230-area.js |
| drawArea | 15969 | 88 | — | 0230-area.js |
| fmtK | 16058 | 5 | — | 0230-area.js |
| revState | 16064 | 4 | — | 0230-area.js |
| revUndoable | 16068 | 12 | — | 0230-area.js |
| revRestore | 16080 | 7 | — | 0230-area.js |
| revOpen | 16088 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16107 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16108 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16110 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16115 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16127 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16130 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16145 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16179 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16186 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16194 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16215 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16225 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16229 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16284 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16286 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16424 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16451 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16534 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16680 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16712 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16725 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16741 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16742 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16744 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16756 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16769 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16776 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16780 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16791 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16997 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17014 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17179 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17197 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17200 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17224 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17244 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17251 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17276 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17289 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17355 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17468 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17503 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17516 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17546 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17568 | 1 | — | 0260-volume.js |
| shapeTo3d | 17570 | 7 | — | 0260-volume.js |
| buildVolume3d | 17577 | 143 | — | 0260-volume.js |
| volumeAuto | 17722 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17734 | 6 | — | 0260-volume.js |
| drawSphere | 17742 | 26 | — | 0260-volume.js |
| clearVolume | 17769 | 8 | — | 0260-volume.js |
| setVolumeShade | 17779 | 15 | — | 0260-volume.js |
| solidNow | 17802 | 7 | — | 0260-volume.js |
| showSolidValues | 17809 | 17 | — | 0260-volume.js |
| solidRefresh | 17827 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17832 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17839 | 30 | — | 0260-volume.js |
| volumeSetup | 17870 | 10 | — | 0260-volume.js |
| realRegion | 17890 | 10 | — | 0260-volume.js |
| findRealRegion | 17900 | 58 | — | 0260-volume.js |
| signChanges | 17959 | 9 | — | 0260-volume.js |
| polar | 17968 | 1 | — | 0260-volume.js |
| regionExpr | 17971 | 6 | — | 0260-volume.js |
| regionNumeric | 17979 | 10 | — | 0260-volume.js |
| regionDigits | 17990 | 1 | — | 0260-volume.js |
| regionExact | 17996 | 1 | — | 0260-volume.js |
| regionIntegral | 17999 | 9 | — | 0260-volume.js |
| aboutValue | 18009 | 1 | — | 0260-volume.js |
| computeVolume | 18012 | 32 | — | 0260-volume.js |
| encOffer | 18047 | 9 | — | 0260-volume.js |
| computeSurface | 18058 | 64 | — | 0260-volume.js |
| encD | 18145 | 1 | — | 0260-volume.js |
| encGrid | 18147 | 5 | — | 0260-volume.js |
| encParts | 18153 | 22 | — | 0260-volume.js |
| encEdge | 18177 | 14 | — | 0260-volume.js |
| nearSimples | 18192 | 12 | — | 0260-volume.js |
| nearSimple | 18204 | 1 | — | 0260-volume.js |
| shiftSq | 18206 | 1 | — | 0260-volume.js |
| encValues | 18208 | 1 | — | 0260-volume.js |
| encRound | 18210 | 39 | — | 0260-volume.js |
| encRect | 18251 | 33 | — | 0260-volume.js |
| encSum | 18286 | 28 | — | 0260-volume.js |
| encNumeric | 18316 | 6 | — | 0260-volume.js |
| encText | 18323 | 12 | — | 0260-volume.js |
| encExpr | 18337 | 13 | — | 0260-volume.js |
| encIntegral | 18352 | 20 | — | 0260-volume.js |
| encRegion | 18375 | 34 | — | 0260-volume.js |
| computeEnclosed | 18410 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18500 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18501 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18514 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18526 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18547 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18549 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18649 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18722 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18739 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18739 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18741 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18748 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18763 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18771 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18777 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18811 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18821 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18833 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18917 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18923 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18932 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19011 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19013 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19022 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19047 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19078 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19144 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19164 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19177 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19188 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19189 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19195 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19253 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19254 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19254 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19255 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19256 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19257 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19258 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19295 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19309 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19310 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19316 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19340 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19349 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19384 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19391 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19394 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19401 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19419 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19423 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19449 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19456 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19461 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19462 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19647 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19660 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19710 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19718 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19734 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19768 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19786 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19787 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19794 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19800 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19812 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19817 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19832 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19851 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19872 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19922 | 10 | — | 0290-3d-plot-1.js |
| labText | 19933 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19936 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19937 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19948 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19963 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19968 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19987 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20002 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20031 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20033 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20035 | 1 | — | 0290-3d-plot-1.js |
| digits | 20037 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20047 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20051 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20058 | 29 | — | 0290-3d-plot-1.js |
| digText | 20088 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20097 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20099 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20101 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20105 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20117 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20197 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20206 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20222 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20229 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20402 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20429 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20458 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20479 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20491 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20504 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20517 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20575 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20578 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20607 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20685 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20716 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20757 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20802 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20809 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20815 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20824 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20829 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20835 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20836 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20837 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20841 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20842 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20843 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20851 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20903 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20927 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20984 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21014 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21047 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21071 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21078 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21137 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21144 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21355 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21374 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21417 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21420 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21421 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21423 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21427 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21433 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21548 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21597 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21617 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21752 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21765 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21822 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21943 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22108 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22151 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22352 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22373 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22375 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22386 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22405 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22436 | 1 | — | 0310-3d-plot-3.js |
| pp | 22438 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22441 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22448 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22458 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22465 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22503 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22543 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22551 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22558 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22588 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22590 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22597 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22614 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22628 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22703 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22818 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22888 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22917 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22970 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22995 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23054 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23066 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23318 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23322 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24109 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24122 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24143 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24174 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24394 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24395 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24397 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24406 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24407 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24409 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24412 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24413 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24419 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24430 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24431 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24444 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24477 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24491 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24511 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24534 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24558 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24579 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24594 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24614 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24640 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24650 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24674 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24687 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24713 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25250 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25256 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25258 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25277 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25335 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25339 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25345 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25353 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25365 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25571 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25574 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25577 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25578 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25579 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25605 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25612 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25624 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25633 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25653 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25676 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25682 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25686 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25705 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25743 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25787 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25821 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25823 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25824 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25830 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25832 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25844 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25857 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25869 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25880 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25899 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25912 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25934 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25941 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25953 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25958 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26003 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26031 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26046 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26083 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26151 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26371 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26396 | 14 | — | 0380-user-definitions.js |
| noteNames | 26411 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26430 | 8 | — | 0380-user-definitions.js |
| noArgument | 26439 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26440 | 27 | — | 0380-user-definitions.js |
| renameDef | 26471 | 9 | — | 0380-user-definitions.js |
| defsNow | 26481 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26487 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26503 | 1 | — | 0380-user-definitions.js |
| openDefs | 26504 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26650 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26658 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26677 | 9 | — | 0390-exchange-rates.js |
| openRates | 26686 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26720 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26730 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26731 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26740 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26751 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26761 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26805 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26826 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26838 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26851 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26864 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26865 | 28 | — | 0400-history-search-selection.js |
| selKey | 26898 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26899 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26923 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26948 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26956 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26985 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26993 | 12 | — | 0400-history-search-selection.js |
| selMore | 27005 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27078 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27083 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27095 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27096 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27112 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27121 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27146 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27171 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27185 | 7 | — | 0410-memory-keys.js |
| showMemory | 27192 | 10 | — | 0410-memory-keys.js |
| memOp | 27208 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27226 | 3 | — | 0410-memory-keys.js |
| memAdd | 27231 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27297 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27302 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27319 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27329 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27335 | 5 | — | 0420-what-is-new.js |
| closeNews | 27342 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27343 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27394 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27417 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27418 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27421 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27432 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27434 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27463 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27473 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27478 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27487 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27537 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27539 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27555 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27564 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27573 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27591 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27613 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27631 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27640 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27657 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27660 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27666 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27675 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27685 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27696 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27720 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27741 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27742 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27756 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27762 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27768 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27783 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27887 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27894 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27922 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27928 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27937 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27944 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27951 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27953 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27959 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27964 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27969 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27970 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27971 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27980 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27985 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27996 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28003 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28027 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28030 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28047 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28078 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28085 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28088 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28091 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28095 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28106 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28125 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28344 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28362 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28364 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28372 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28375 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28384 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28391 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28398 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28426 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28427 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28431 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28443 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28457 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28519 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28552 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28640 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28653 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28686 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28750 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28752 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28790 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28797 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28800 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28802 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28802 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28804 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28815 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28817 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28819 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28821 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28834 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28838 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28839 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28843 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28902 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28912 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28922 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29020 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29094 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29143 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29217 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29257 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29263 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29321 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29328 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29330 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29350 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29351 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29352 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29354 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29357 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29358 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29404 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29419 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29423 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29429 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29435 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29481 | 1 | — | 0450-conversion.js |
| fuelFrom | 29482 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29485 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29504 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29506 | 5 | — | 0460-statistics-1.js |
| statNum | 29512 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29527 | 5 | — | 0460-statistics-1.js |
| statVal | 29536 | 4 | — | 0460-statistics-1.js |
| statPlain | 29548 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29559 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29571 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29583 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29596 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29603 | 4 | — | 0460-statistics-1.js |
| statMedian | 29613 | 1 | — | 0460-statistics-1.js |
| statSum | 29617 | 5 | — | 0460-statistics-1.js |
| statOne | 29623 | 17 | — | 0460-statistics-1.js |
| allSame | 29643 | 1 | — | 0460-statistics-1.js |
| statLine | 29646 | 17 | — | 0460-statistics-1.js |
| statR2 | 29665 | 10 | — | 0460-statistics-1.js |
| statModels | 29676 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29793 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29806 | 21 | — | 0460-statistics-1.js |
| slipKey | 29855 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29857 | 155 | — | 0460-statistics-1.js |
| importDecode | 30027 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30044 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30065 | 7 | — | 0460-statistics-1.js |
| importParse | 30073 | 33 | — | 0460-statistics-1.js |
| importFailText | 30106 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30117 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30132 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30207 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30231 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30237 | 2 | — | 0460-statistics-1.js |
| noteWord | 30241 | 1 | — | 0460-statistics-1.js |
| noteUses | 30243 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30257 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30931 | 9 | — | 0460-statistics-1.js |
| DISTS | 30941 | 7 | — | 0460-statistics-1.js |
| distCheck | 30950 | 7 | — | 0460-statistics-1.js |
| distPdf | 30958 | 14 | — | 0460-statistics-1.js |
| distMoments | 30993 | 7 | — | 0470-statistics-2.js |
| distRange | 31000 | 8 | — | 0470-statistics-2.js |
| distExpr | 31014 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31031 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31074 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31102 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31118 | 8 | — | 0470-statistics-2.js |
| tickNum | 31126 | 1 | — | 0470-statistics-2.js |
| binStep | 31130 | 10 | — | 0470-statistics-2.js |
| statPoly | 31141 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31162 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31164 | 1 | — | 0470-statistics-2.js |
| statsNow | 31170 | 1 | — | 0470-statistics-2.js |
| statsWith | 31177 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31189 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31212 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31226 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31968 | 5 | — | 0470-statistics-2.js |
| convertPane | 31975 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31982 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32395 | 1 | — | 0480-tools-1.js |
| toolMatches | 32396 | 6 | — | 0480-tools-1.js |
| toolTexts | 32407 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32420 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32429 | 4 | — | 0480-tools-1.js |
| toolMoment | 32438 | 1 | — | 0480-tools-1.js |
| toolCopy | 32439 | 1 | — | 0480-tools-1.js |
| toolKeep | 32440 | 1 | — | 0480-tools-1.js |
| toolMemo | 32442 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32443 | 1 | — | 0480-tools-1.js |
| itApi | 32444 | 8 | — | 0480-tools-1.js |
| loadCAD | 32453 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32459 | 4 | — | 0480-tools-1.js |
| cadApi | 32463 | 12 | — | 0480-tools-1.js |
| openCAD | 32475 | 4 | — | 0480-tools-1.js |
| pickCad | 32481 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32506 | 8 | — | 0480-tools-1.js |
| cadArrived | 32514 | 26 | — | 0480-tools-1.js |
| loadAR | 32541 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32544 | 4 | — | 0480-tools-1.js |
| arApi | 32550 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32557 | 3 | — | 0480-tools-1.js |
| loadTech | 32563 | 4 | — | 0480-tools-1.js |
| jsonOf | 32567 | 1 | — | 0480-tools-1.js |
| techApi | 32568 | 23 | — | 0480-tools-1.js |
| openTech | 32591 | 3 | — | 0480-tools-1.js |
| addToolLine | 32596 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32611 | 1 | — | 0480-tools-1.js |
| itKindOf | 32616 | 15 | — | 0480-tools-1.js |
| itWork | 32631 | 4 | — | 0480-tools-1.js |
| itPreview | 32636 | 8 | — | 0480-tools-1.js |
| itCommit | 32645 | 11 | — | 0480-tools-1.js |
| updateItBand | 32659 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32675 | 3 | — | 0480-tools-1.js |
| useTool | 32678 | 11 | — | 0480-tools-1.js |
| toolRow | 32689 | 5 | — | 0480-tools-1.js |
| openTools | 32694 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32760 | 2 | — | 0480-tools-1.js |
| PV | 32763 | 23 | — | 0480-tools-1.js |
| PHYS | 32788 | 144 | — | 0480-tools-1.js |
| sigDigits | 32933 | 8 | — | 0480-tools-1.js |
| sigRound | 32943 | 13 | — | 0480-tools-1.js |
| unitShow | 32957 | 1 | — | 0480-tools-1.js |
| supNum | 32958 | 1 | — | 0480-tools-1.js |
| unitDim | 32961 | 8 | — | 0480-tools-1.js |
| closedExpr | 32972 | 1 | — | 0480-tools-1.js |
| physValue | 32973 | 15 | — | 0480-tools-1.js |
| physParse | 32989 | 6 | — | 0480-tools-1.js |
| physSolve | 32996 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 33037 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33232 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33233 | 1 | — | 0480-tools-1.js |
| prRng | 33236 | 5 | — | 0480-tools-1.js |
| prGcd | 33241 | 1 | — | 0480-tools-1.js |
| prQ | 33242 | 1 | — | 0480-tools-1.js |
| prQtext | 33243 | 1 | — | 0480-tools-1.js |
| prPoly | 33246 | 9 | — | 0480-tools-1.js |
| prMake | 33256 | 75 | — | 0480-tools-1.js |
| prSteps | 33332 | 1 | — | 0480-tools-1.js |
| prAsk | 33333 | 6 | — | 0480-tools-1.js |
| prAnswer | 33340 | 8 | — | 0480-tools-1.js |
| prParts | 33349 | 7 | — | 0480-tools-1.js |
| prJudge | 33357 | 23 | — | 0480-tools-1.js |
| prHint | 33381 | 11 | — | 0480-tools-1.js |
| prRedo | 33392 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33393 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33394 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33398 | 2 | — | 0480-tools-1.js |
| prIsIT | 33400 | 1 | — | 0480-tools-1.js |
| prSub | 33401 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33402 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33403 | 76 | — | 0480-tools-1.js |
| prAskIT | 33479 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33505 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33517 | 18 | — | 0480-tools-1.js |
| prHintIT | 33536 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33564 | 32 | — | 0480-tools-1.js |
| itGoName | 33712 | 6 | — | 0490-tools-2.js |
| itGo | 33718 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33723 | 23 | — | 0490-tools-2.js |
| openITIndex | 33746 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33760 | 13 | — | 0490-tools-2.js |
| prPrint | 33773 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33783 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33893 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33977 | 1 | — | 0490-tools-2.js |
| cardOf | 33986 | 1 | — | 0490-tools-2.js |
| levelName | 33987 | 1 | — | 0490-tools-2.js |
| openLearn | 33988 | 30 | — | 0490-tools-2.js |
| cardGraph | 34019 | 37 | — | 0490-tools-2.js |
| cardExample | 34060 | 18 | — | 0490-tools-2.js |
| cardSection | 34078 | 1 | — | 0490-tools-2.js |
| symLearned | 34095 | 1 | — | 0490-tools-2.js |
| symDictInto | 34096 | 26 | — | 0490-tools-2.js |
| symExample | 34126 | 7 | — | 0490-tools-2.js |
| symSlider | 34134 | 28 | — | 0490-tools-2.js |
| openSymCard | 34163 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34190 | 33 | — | 0490-tools-2.js |
| openCard | 34224 | 34 | — | 0490-tools-2.js |
| autoArgs | 34259 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34269 | 27 | — | 0490-tools-2.js |
| keyWhere | 34300 | 8 | — | 0490-tools-2.js |
| howShown | 34308 | 1 | — | 0490-tools-2.js |
| howGo | 34309 | 1 | — | 0490-tools-2.js |
| howRow | 34310 | 9 | — | 0490-tools-2.js |
| cardForLine | 34320 | 24 | — | 0490-tools-2.js |
| cardKeys | 34345 | 1 | — | 0490-tools-2.js |
| cardHow | 34350 | 7 | — | 0490-tools-2.js |
| lsE | 34358 | 1 | — | 0490-tools-2.js |
| lsS | 34359 | 1 | — | 0490-tools-2.js |
| ownText | 34361 | 1 | — | 0490-tools-2.js |
| lessonFill | 34372 | 10 | — | 0490-tools-2.js |
| prHow | 34384 | 1 | — | 0490-tools-2.js |
| unitSheet | 34387 | 10 | — | 0490-tools-2.js |
| newestLine | 34400 | 1 | — | 0490-tools-2.js |
| openToolId | 34401 | 1 | — | 0490-tools-2.js |
| open3dTry | 34402 | 7 | — | 0490-tools-2.js |
| needLine | 34409 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34410 | 36 | — | 0490-tools-2.js |
| openAppCard | 34446 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34465 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34470 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34478 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34490 | 8 | — | 0500-lists.js |
| openLists | 34498 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34508 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34575 | 2 | — | 0510-result-actions.js |
| copyActs | 34577 | 1 | — | 0510-result-actions.js |
| valueSheet | 34578 | 6 | — | 0510-result-actions.js |
| resultSheet | 34592 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34605 | 7 | — | 0510-result-actions.js |
| keepResult | 34619 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34793 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35001 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35041 | 1 | — | 0520-settings.js |
| updateChips | 35042 | 14 | — | 0520-settings.js |
| fitBar | 35062 | 8 | — | 0520-settings.js |
| fitEntry | 35084 | 15 | — | 0520-settings.js |
| fieldInSight | 35100 | 6 | — | 0520-settings.js |
| newScreen | 35110 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35120 | 10 | — | 0520-settings.js |
| precisionOther | 35131 | 6 | — | 0520-settings.js |
| precisionSheet | 35137 | 8 | — | 0520-settings.js |
| cycle | 35145 | 7 | — | 0520-settings.js |
| quickNow | 35159 | 1 | — | 0520-settings.js |
| quickSheet | 35160 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35182 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35204 | 5 | — | 0530-about.js |
| shareApp | 35210 | 6 | — | 0530-about.js |
| sendFeedback | 35218 | 9 | — | 0530-about.js |
| openAbout | 35227 | 51 | — | 0530-about.js |
| loadLicenses | 35279 | 10 | — | 0530-about.js |
| openLicenses | 35289 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35319 | 1 | — | 0540-pro.js |
| proPrompt | 35325 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35362 | 5 | — | 0540-pro.js |
| openTerms | 35370 | 1 | — | 0540-pro.js |
| cautionLine | 35376 | 4 | — | 0540-pro.js |
| joinSentences | 35381 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35386 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35398 | 1 | — | 0540-pro.js |
| PRO_LINE | 35400 | 24 | — | 0540-pro.js |
| PRO_INFO | 35425 | 32 | — | 0540-pro.js |
| proFeatures | 35461 | 7 | — | 0540-pro.js |
| proIco | 35491 | 6 | — | 0540-pro.js |
| freeFeatures | 35498 | 6 | — | 0540-pro.js |
| openPro | 35504 | 7 | — | 0540-pro.js |
| proStrip | 35515 | 18 | — | 0540-pro.js |
| fillPro | 35533 | 78 | — | 0540-pro.js |
| buyPro | 35611 | 4 | — | 0540-pro.js |
| restorePro | 35615 | 5 | — | 0540-pro.js |
| proChanged | 35621 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35637 | 30 | — | 0550-export.js |
| plainNumber | 35672 | 4 | — | 0550-export.js |
| clearHistImport | 35684 | 4 | histImport | 0550-export.js |
| importHistory | 35688 | 6 | histImport | 0550-export.js |
| csvContext | 35709 | 6 | — | 0550-export.js |
| readContext | 35715 | 13 | — | 0550-export.js |
| mapSnapshot | 35728 | 1 | — | 0550-export.js |
| fitFormOk | 35733 | 1 | — | 0550-export.js |
| histArith | 35734 | 1 | — | 0550-export.js |
| histValueOk | 35735 | 1 | — | 0550-export.js |
| saysExact | 35738 | 1 | — | 0550-export.js |
| keptValueOk | 35739 | 1 | — | 0550-export.js |
| histDec | 35747 | 1 | — | 0550-export.js |
| histKindCell | 35755 | 1 | — | 0550-export.js |
| histValueCell | 35763 | 1 | — | 0550-export.js |
| histSolFits | 35766 | 9 | — | 0550-export.js |
| histValueFits | 35778 | 21 | — | 0550-export.js |
| histToolFromFile | 35803 | 15 | — | 0550-export.js |
| exprForm | 35822 | 1 | — | 0550-export.js |
| histKeyExpr | 35823 | 1 | — | 0550-export.js |
| histFromComma | 35825 | 7 | — | 0550-export.js |
| histFromFile | 35836 | 6 | — | 0550-export.js |
| histExprFromFile | 35845 | 4 | — | 0550-export.js |
| histMinute | 35851 | 1 | — | 0550-export.js |
| histFileSame | 35864 | 23 | — | 0550-export.js |
| histAnswerKey | 35890 | 6 | — | 0550-export.js |
| histSameLine | 35899 | 2 | — | 0550-export.js |
| renumberRead | 35905 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35920 | 6 | — | 0550-export.js |
| parseHistoryFile | 35927 | 94 | — | 0550-export.js |
| histCsvKey | 36046 | 1 | — | 0550-export.js |
| readHistoryFile | 36055 | 85 | histPinned | 0550-export.js |
| historyFileText | 36144 | 1 | — | 0550-export.js |
| exportHistory | 36147 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36178 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36183 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36191 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36201 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36207 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36216 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36234 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36264 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36287 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36294 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36329 | 7 | — | 0570-back-pause.js |
| resetKeys | 36340 | 5 | — | 0570-back-pause.js |
| resetSheet | 36345 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36370 | 12 | — | 0570-back-pause.js |
| undoReady | 36384 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36388 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36390 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36393 | 7 | — | 0570-back-pause.js |
| resetAll | 36400 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36430 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36439 | 23 | — | 0570-back-pause.js |
| defsOf | 36462 | 1 | — | 0570-back-pause.js |
| namesGone | 36464 | 10 | — | 0570-back-pause.js |
| putBackLater | 36477 | 7 | — | 0570-back-pause.js |
| lostSheet | 36486 | 10 | — | 0570-back-pause.js |
| resetUndo | 36496 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36557 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36566 | 4 | — | 0570-back-pause.js |
| plainObj | 36570 | 1 | — | 0570-back-pause.js |
| keptInner | 36572 | 1 | — | 0570-back-pause.js |
| nameOk | 36574 | 1 | — | 0570-back-pause.js |
| textOk | 36575 | 1 | — | 0570-back-pause.js |
| defVarOk | 36576 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36577 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36580 | 2 | — | 0570-back-pause.js |
| backupValue | 36583 | 57 | — | 0570-back-pause.js |
| backupCheck | 36643 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36692 | 4 | — | 0570-back-pause.js |
| utf8Size | 36717 | 10 | — | 0570-back-pause.js |
| megabytes | 36727 | 1 | — | 0570-back-pause.js |
| groupedInt | 36728 | 1 | — | 0570-back-pause.js |
| backupOver | 36730 | 35 | — | 0570-back-pause.js |
| backupData | 36766 | 24 | — | 0570-back-pause.js |
| backupExport | 36790 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36827 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36841 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36859 | 13 | — | 0570-back-pause.js |
| backupArrived | 36873 | 7 | — | 0570-back-pause.js |
| backupSheet | 36881 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36911 | 1 | — | 0570-back-pause.js |
| defineEach | 36913 | 13 | — | 0570-back-pause.js |
| backupApply | 36926 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36977 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36978 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37011 | 3 | — | 0580-boot.js |
| activeSkin | 37014 | 1 | — | 0580-boot.js |
| skinFace | 37016 | 6 | — | 0580-boot.js |
| openSettingAt | 37023 | 8 | — | 0580-boot.js |
| openThemes | 37032 | 5 | — | 0580-boot.js |
| closeSkinTip | 37042 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37043 | 21 | skinTip | 0580-boot.js |
| tellBars | 37067 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37077 | 7 | — | 0580-boot.js |
| addKeyHint | 37085 | 4 | — | 0580-boot.js |
| syncKeyHints | 37089 | 6 | — | 0580-boot.js |
| fitKeyHints | 37097 | 13 | — | 0580-boot.js |
| applyTheme | 37111 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37142 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37166 | 20 | — | 0580-boot.js |
| chooseLanguage | 37189 | 5 | — | 0580-boot.js |
| langAutoLabel | 37195 | 5 | — | 0580-boot.js |
| langAutoNote | 37200 | 1 | — | 0580-boot.js |
| setLanguage | 37201 | 25 | — | 0580-boot.js |
| boot | 37250 | 29 | — | 0580-boot.js |
| startupMark | 37284 | 8 | — | 0580-boot.js |
| startEngine | 37292 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
