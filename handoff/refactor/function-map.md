# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,168、ページの関数の一番上の関数 1,666、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23172 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31074 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30105 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24559 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5195 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22916 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25997 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27973 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13721 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34629 | 208 | settings | 0520-settings.js |
| buildConverter | 31826 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16648 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25211 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22002 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9046 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32880 | 187 | tools | 0480-tools-1.js |
| build3d | 19317 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20995 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20086 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16871 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21794 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11433 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29705 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26350 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32631 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16391 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17434 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4668 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16143 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14423 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11601 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1795 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2785 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28207 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10781 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1802 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2290 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2526 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26522 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8169 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2750 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26650 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29978 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1799 | 52 | 2 | keepLine, releaseKept |
| histSel | 1777 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1804 | 8 | 2 | liveCell, liveCellOff |
| page | 2086 | 7 | 2 | setPage, settingsChanged |
| sugData | 12545 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1779 | 5 | 2 | memAdd, memOp |
| backupTip | 36796 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1777 | 4 | 2 | closeNews, showNews |
| fromBand | 1805 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5159 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5159 | 3 | 2 | commit, commitWork |
| skinTip | 36861 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1777 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1804 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1875 | 2 | 2 | autoFold, foldKeys |
| refitT | 808 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 889 | 1 | 2 | openSettings, saveSettings |
| livePending | 1803 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5159 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11984 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12545 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35500 | 1 | 2 | clearHistImport, importHistory |
| S | 857 | 81 | 1 | openSettings |
| NF | 928 | 44 | 1 | applyNumFmt |
| commaMode | 928 | 34 | 1 | applyNumFmt |
| engineReady | 3437 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2334 | 6 | 1 | foldKeys |
| dualKeys | 2290 | 5 | 1 | applyDualKeys |
| histTouching | 1818 | 4 | 1 | histTouchEnd |
| rpnKeys | 2245 | 4 | 1 | buildKeypad |
| digitsSeen | 27411 | 4 | 1 | digitsMark |
| histReveal | 1808 | 3 | 1 | revealHistLine |
| pinch | 1935 | 3 | 1 | bindPinch |
| engineName | 35014 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1803 | 2 | 1 | showPreview |
| progEl | 2462 | 2 | 1 | progBand |
| previewTimer | 3437 | 2 | 1 | exprChanged |
| busyTimer | 5159 | 2 | 1 | commitWork |
| flashTimer | 5482 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 808 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 786 | 1 | — | 0040-settings.js |
| clampText | 787 | 1 | — | 0040-settings.js |
| textFactor | 788 | 1 | — | 0040-settings.js |
| textScale | 789 | 1 | — | 0040-settings.js |
| histScale | 790 | 1 | — | 0040-settings.js |
| wrapMode | 798 | 1 | — | 0040-settings.js |
| wrapChars | 799 | 1 | — | 0040-settings.js |
| applyWrap | 800 | 5 | — | 0040-settings.js |
| applyTextSize | 809 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 825 | 5 | refitT | 0040-settings.js |
| setTextFactor | 832 | 8 | — | 0040-settings.js |
| saveSettings | 890 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 910 | 4 | — | 0050-number-format.js |
| localeFormat | 917 | 11 | — | 0050-number-format.js |
| groupLike | 935 | 14 | — | 0050-number-format.js |
| applyNumFmt | 950 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 982 | 14 | — | 0050-number-format.js |
| isDigit | 996 | 1 | — | 0050-number-format.js |
| ungroupDots | 1002 | 5 | — | 0050-number-format.js |
| unApart | 1010 | 1 | — | 0050-number-format.js |
| toInternal | 1011 | 12 | — | 0050-number-format.js |
| basedPoint | 1024 | 1 | — | 0050-number-format.js |
| toDisplay | 1029 | 1 | — | 0050-number-format.js |
| answerDisplay | 1031 | 1 | — | 0050-number-format.js |
| withSigns | 1032 | 7 | — | 0050-number-format.js |
| displayed | 1039 | 8 | — | 0050-number-format.js |
| mathSource | 1064 | 13 | — | 0050-number-format.js |
| commaMath | 1078 | 17 | — | 0050-number-format.js |
| decSign | 1096 | 1 | — | 0050-number-format.js |
| digitSpaces | 1108 | 25 | — | 0050-number-format.js |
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
| ansNowIndex | 1721 | 6 | — | 0070-history.js |
| ansNowAt | 1728 | 6 | — | 0070-history.js |
| toAsk | 1749 | 1 | — | 0070-history.js |
| askUses | 1750 | 16 | — | 0070-history.js |
| saveHistoryNow | 1767 | 1 | — | 0070-history.js |
| trimHistory | 1770 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1829 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1835 | 1 | — | 0080-elements-1.js |
| histUser | 1836 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1837 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1863 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1878 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1889 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1911 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1917 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1936 | 1 | — | 0080-elements-1.js |
| pinchApply | 1939 | 9 | — | 0080-elements-1.js |
| freezeLong | 1952 | 9 | — | 0080-elements-1.js |
| thawLong | 1961 | 1 | — | 0080-elements-1.js |
| bindPinch | 1962 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2072 | 1 | — | 0080-elements-1.js |
| makeKey | 2111 | 45 | — | 0080-elements-1.js |
| bindPress | 2159 | 25 | — | 0080-elements-1.js |
| openVarPop | 2187 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2201 | 1 | — | 0080-elements-1.js |
| symPage | 2205 | 23 | — | 0080-elements-1.js |
| symFields | 2229 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2246 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2292 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2315 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2316 | 12 | — | 0080-elements-1.js |
| foldKeys | 2335 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2351 | 35 | — | 0080-elements-1.js |
| setPage | 2386 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2399 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2412 | 9 | — | 0080-elements-1.js |
| progOn | 2432 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2433 | 4 | — | 0080-elements-1.js |
| progType | 2438 | 7 | — | 0080-elements-1.js |
| progInt | 2446 | 5 | — | 0080-elements-1.js |
| progParts | 2451 | 11 | — | 0080-elements-1.js |
| progBand | 2463 | 10 | progEl | 0080-elements-1.js |
| progSave | 2473 | 1 | — | 0080-elements-1.js |
| rpnClean | 2489 | 10 | — | 0080-elements-1.js |
| rpnItem | 2500 | 8 | — | 0080-elements-1.js |
| rpnLine | 2509 | 1 | — | 0080-elements-1.js |
| rpnFill | 2511 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2518 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2525 | 1 | — | 0080-elements-1.js |
| rpnSave | 2527 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2528 | 1 | — | 0080-elements-1.js |
| rpnKey | 2532 | 7 | — | 0080-elements-1.js |
| rpnArg | 2542 | 14 | — | 0080-elements-1.js |
| rpnWork | 2559 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2569 | 1 | — | 0080-elements-1.js |
| rpnTake | 2570 | 15 | — | 0080-elements-1.js |
| rpnOp | 2585 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2610 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2621 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2632 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2638 | 7 | — | 0080-elements-1.js |
| rpnShown | 2649 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2662 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2693 | 6 | — | 0080-elements-1.js |
| progRefresh | 2700 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2705 | 37 | — | 0080-elements-1.js |
| offerUndo | 2751 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2756 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2774 | 8 | — | 0080-elements-1.js |
| nfOpts | 2786 | 1 | — | 0080-elements-1.js |
| tgt | 2790 | 1 | — | 0080-elements-1.js |
| boxed | 2790 | 1 | — | 0080-elements-1.js |
| targetChanged | 2791 | 1 | — | 0080-elements-1.js |
| boxSelected | 2793 | 1 | — | 0080-elements-1.js |
| insert | 2794 | 32 | — | 0080-elements-1.js |
| naturalKey | 2831 | 17 | — | 0080-elements-1.js |
| naturalMove | 2850 | 11 | — | 0080-elements-1.js |
| mlOn | 2869 | 1 | — | 0080-elements-1.js |
| mlSetup | 2880 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2911 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2913 | 1 | — | 0080-elements-1.js |
| mlFromField | 2917 | 22 | — | 0080-elements-1.js |
| mlPlain | 2939 | 6 | — | 0080-elements-1.js |
| mlChanged | 2947 | 9 | — | 0080-elements-1.js |
| mlText | 2956 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2957 | 2 | — | 0080-elements-1.js |
| mlWords | 2960 | 5 | — | 0080-elements-1.js |
| mlInsert | 2966 | 10 | — | 0080-elements-1.js |
| mlAction | 2977 | 8 | — | 0080-elements-1.js |
| action | 2985 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3078 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3197 | 14 | — | 0080-elements-1.js |
| autosize | 3211 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3233 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3240 | 15 | — | 0080-elements-1.js |
| revealX | 3255 | 15 | — | 0080-elements-1.js |
| focusExpr | 3270 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3288 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3330 | 1 | — | 0086-key-modes.js |
| kmParen | 3332 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3338 | 5 | — | 0086-key-modes.js |
| kmBuild | 3343 | 11 | — | 0086-key-modes.js |
| kmTitle | 3354 | 1 | — | 0086-key-modes.js |
| kmChoose | 3355 | 5 | — | 0086-key-modes.js |
| kmSet | 3360 | 4 | — | 0086-key-modes.js |
| kmSync | 3365 | 22 | — | 0086-key-modes.js |
| kmLeave | 3388 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3392 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3410 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3421 | 6 | — | 0090-elements-2.js |
| normalizeField | 3427 | 7 | — | 0090-elements-2.js |
| noteField | 3444 | 9 | — | 0090-elements-2.js |
| stepField | 3453 | 13 | — | 0090-elements-2.js |
| syncTyping | 3468 | 1 | — | 0090-elements-2.js |
| exprChanged | 3469 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3490 | 1 | — | 0090-elements-2.js |
| asRead | 3491 | 1 | — | 0090-elements-2.js |
| treeProblem | 3493 | 17 | — | 0090-elements-2.js |
| isOpen | 3511 | 1 | — | 0090-elements-2.js |
| updateMathView | 3515 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3550 | 9 | — | 0090-elements-2.js |
| mathMarks | 3562 | 9 | — | 0090-elements-2.js |
| naturalSource | 3574 | 8 | — | 0090-elements-2.js |
| revealAt | 3582 | 10 | — | 0090-elements-2.js |
| revealIn | 3593 | 5 | — | 0090-elements-2.js |
| inputNotes | 3630 | 75 | — | 0090-elements-2.js |
| withNotes | 3707 | 10 | — | 0090-elements-2.js |
| previewFor | 3719 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3744 | 9 | — | 0090-elements-2.js |
| previewRefs | 3756 | 9 | — | 0090-elements-2.js |
| runPreview | 3765 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3802 | 16 | — | 0090-elements-2.js |
| shownText | 3819 | 6 | — | 0090-elements-2.js |
| displayResult | 3825 | 6 | — | 0090-elements-2.js |
| copyResultText | 3833 | 5 | — | 0090-elements-2.js |
| latexOf | 3841 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3875 | 20 | — | 0090-elements-2.js |
| ungroupText | 3897 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3903 | 4 | — | 0090-elements-2.js |
| resultText | 3907 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3918 | 40 | — | 0090-elements-2.js |
| supText | 3971 | 1 | — | 0090-elements-2.js |
| topApprox | 3973 | 13 | — | 0090-elements-2.js |
| resultLines | 3987 | 7 | — | 0090-elements-2.js |
| hasUnits | 3995 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4001 | 7 | — | 0090-elements-2.js |
| numberNodes | 4011 | 41 | — | 0090-elements-2.js |
| plainInto | 4053 | 14 | — | 0090-elements-2.js |
| groupText | 4073 | 14 | — | 0090-elements-2.js |
| mathWords | 4091 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4155 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4186 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4223 | 7 | — | 0090-elements-2.js |
| showResult | 4230 | 20 | — | 0090-elements-2.js |
| showReply | 4250 | 1 | — | 0090-elements-2.js |
| fitLines | 4253 | 33 | — | 0090-elements-2.js |
| isMathWord | 4289 | 1 | — | 0090-elements-2.js |
| mathResult | 4292 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4432 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4433 | 6 | — | 0090-elements-2.js |
| localMessage | 4439 | 13 | — | 0090-elements-2.js |
| sayable | 4460 | 1 | — | 0090-elements-2.js |
| POLE | 4461 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4462 | 1 | — | 0090-elements-2.js |
| typedCall | 4464 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4468 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4479 | 1 | — | 0100-giac-1.js |
| casKind | 4483 | 4 | — | 0100-giac-1.js |
| lateReply | 4487 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4489 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4500 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4501 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4511 | 7 | — | 0100-giac-1.js |
| casHint | 4519 | 13 | — | 0100-giac-1.js |
| casLoad | 4535 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4539 | 9 | — | 0100-giac-1.js |
| casFailText | 4550 | 1 | — | 0100-giac-1.js |
| casPlain | 4557 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4558 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4563 | 6 | — | 0100-giac-1.js |
| casChecks | 4572 | 1 | — | 0100-giac-1.js |
| casSame | 4573 | 1 | — | 0100-giac-1.js |
| casClose | 4573 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4574 | 1 | — | 0100-giac-1.js |
| casCheck | 4574 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4581 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4611 | 21 | — | 0100-giac-1.js |
| casAngled | 4637 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4643 | 12 | — | 0100-giac-1.js |
| casSigned | 4658 | 9 | — | 0100-giac-1.js |
| casTry | 4668 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4814 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4837 | 64 | — | 0100-giac-1.js |
| whyNone | 4902 | 6 | — | 0100-giac-1.js |
| topArgs | 4909 | 10 | — | 0100-giac-1.js |
| orderNote | 4921 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4924 | 1 | — | 0100-giac-1.js |
| engineForm | 4925 | 1 | — | 0100-giac-1.js |
| exactAgain | 4936 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4947 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4985 | 15 | — | 0100-giac-1.js |
| quantityName | 5000 | 1 | — | 0100-giac-1.js |
| dimText | 5002 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5014 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5019 | 25 | — | 0100-giac-1.js |
| showPreview | 5052 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5064 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5065 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5066 | 36 | — | 0100-giac-1.js |
| inchHint | 5105 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5116 | 1 | — | 0100-giac-1.js |
| symbolNote | 5119 | 21 | — | 0100-giac-1.js |
| inchNote | 5140 | 11 | — | 0100-giac-1.js |
| cutMessage | 5152 | 6 | — | 0100-giac-1.js |
| commit | 5176 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5192 | 3 | — | 0100-giac-1.js |
| commitWork | 5195 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5476 | 1 | — | 0100-giac-1.js |
| keptStale | 5477 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5479 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5483 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5490 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5536 | 19 | — | 0100-giac-1.js |
| releaseKept | 5557 | 31 | kept | 0100-giac-1.js |
| keptCut | 5594 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5645 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5670 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5680 | 16 | — | 0100-giac-1.js |
| definitionMade | 5696 | 24 | — | 0100-giac-1.js |
| setInput | 5720 | 12 | — | 0100-giac-1.js |
| hasAns | 5738 | 1 | — | 0110-giac-2.js |
| ansResolved | 5739 | 14 | — | 0110-giac-2.js |
| ansAgain | 5758 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5782 | 7 | — | 0110-giac-2.js |
| announce | 5814 | 7 | — | 0110-giac-2.js |
| formBoxes | 5847 | 1 | — | 0110-giac-2.js |
| cfRow | 5849 | 1 | — | 0110-giac-2.js |
| cfCol | 5850 | 1 | — | 0110-giac-2.js |
| cfOp | 5851 | 1 | — | 0110-giac-2.js |
| cfBig | 5852 | 1 | — | 0110-giac-2.js |
| cfT | 5853 | 1 | — | 0110-giac-2.js |
| cfLbl | 5854 | 1 | — | 0110-giac-2.js |
| textWidth | 5954 | 1 | — | 0110-giac-2.js |
| cfTeX | 5956 | 1 | — | 0110-giac-2.js |
| renderTeX | 5957 | 4 | — | 0110-giac-2.js |
| scanBox | 5965 | 11 | — | 0110-giac-2.js |
| boxText | 5977 | 5 | — | 0110-giac-2.js |
| asUnknown | 5985 | 5 | — | 0110-giac-2.js |
| formUnknown | 5993 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5995 | 9 | — | 0110-giac-2.js |
| formVar | 6005 | 5 | — | 0110-giac-2.js |
| formValue | 6010 | 10 | — | 0110-giac-2.js |
| eqNames | 6021 | 4 | — | 0110-giac-2.js |
| countEq | 6025 | 1 | — | 0110-giac-2.js |
| formProblems | 6027 | 36 | — | 0110-giac-2.js |
| formMissing | 6064 | 9 | — | 0110-giac-2.js |
| openForm | 6074 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6197 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6259 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6283 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6333 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6337 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6372 | 7 | — | 0110-giac-2.js |
| showCellPos | 6379 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6384 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6413 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6423 | 1 | — | 0110-giac-2.js |
| buildEquations | 6424 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6458 | 2 | — | 0110-giac-2.js |
| removeEquation | 6460 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6471 | 6 | — | 0110-giac-2.js |
| eqSide | 6478 | 5 | — | 0110-giac-2.js |
| solveExpr | 6483 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6497 | 4 | — | 0110-giac-2.js |
| closeForm | 6501 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6513 | 4 | — | 0110-giac-2.js |
| focusBox | 6520 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6529 | 11 | — | 0110-giac-2.js |
| formEnter | 6543 | 17 | — | 0110-giac-2.js |
| formChanged | 6560 | 68 | — | 0110-giac-2.js |
| revealResult | 6632 | 14 | — | 0110-giac-2.js |
| formInsert | 6647 | 17 | — | 0110-giac-2.js |
| formCalculate | 6664 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6697 | 8 | — | 0110-giac-2.js |
| formRestore | 6705 | 8 | — | 0110-giac-2.js |
| formRemember | 6714 | 19 | — | 0110-giac-2.js |
| keepDraft | 6736 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6741 | 5 | — | 0110-giac-2.js |
| formStep | 6747 | 14 | — | 0110-giac-2.js |
| formClear | 6761 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6772 | 23 | — | 0110-giac-2.js |
| matrixCells | 6796 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6806 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6819 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6836 | 11 | — | 0110-giac-2.js |
| pasteValue | 6849 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6857 | 10 | — | 0110-giac-2.js |
| pastedValues | 6868 | 12 | — | 0110-giac-2.js |
| pasteText | 6882 | 6 | — | 0110-giac-2.js |
| clipApi | 6891 | 1 | — | 0110-giac-2.js |
| clipShow | 6894 | 4 | — | 0110-giac-2.js |
| clipLook | 6898 | 8 | — | 0110-giac-2.js |
| clipPaste | 6906 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6919 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6986 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6995 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7024 | 27 | — | 0110-giac-2.js |
| parseBlock | 7051 | 17 | — | 0110-giac-2.js |
| formPaste | 7068 | 42 | — | 0110-giac-2.js |
| splitTop | 7112 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7123 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7166 | 9 | — | 0110-giac-2.js |
| hasX | 7181 | 1 | — | 0110-giac-2.js |
| r6 | 7182 | 1 | — | 0110-giac-2.js |
| eqVars | 7183 | 4 | — | 0110-giac-2.js |
| formGraphable | 7187 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7207 | 12 | — | 0110-giac-2.js |
| around | 7219 | 1 | — | 0110-giac-2.js |
| pairText | 7220 | 1 | — | 0110-giac-2.js |
| formGraph | 7221 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7305 | 11 | — | 0120-giac-3.js |
| plotSystem | 7317 | 15 | — | 0120-giac-3.js |
| matrixRows | 7343 | 15 | — | 0120-giac-3.js |
| graphRoute | 7358 | 39 | — | 0120-giac-3.js |
| graphOf | 7397 | 23 | — | 0120-giac-3.js |
| graphLabel | 7421 | 2 | — | 0120-giac-3.js |
| plottable | 7428 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7437 | 1 | — | 0120-giac-3.js |
| beforeClose | 7439 | 4 | — | 0120-giac-3.js |
| selectBox | 7445 | 17 | — | 0120-giac-3.js |
| firstPart | 7464 | 1 | — | 0120-giac-3.js |
| referenceParts | 7478 | 1 | — | 0120-giac-3.js |
| referenceText | 7479 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7480 | 1 | — | 0120-giac-3.js |
| lineRefs | 7482 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7483 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7510 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7531 | 22 | — | 0120-giac-3.js |
| putAns | 7557 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7568 | 1 | — | 0120-giac-3.js |
| isOwnName | 7579 | 1 | — | 0120-giac-3.js |
| ansApart | 7580 | 1 | — | 0120-giac-3.js |
| ansFixed | 7581 | 12 | — | 0120-giac-3.js |
| ansNot | 7593 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7607 | 1 | — | 0120-giac-3.js |
| hasConstant | 7638 | 4 | — | 0120-giac-3.js |
| rowValue | 7643 | 9 | — | 0120-giac-3.js |
| insertText | 7655 | 1 | — | 0120-giac-3.js |
| wrapValue | 7656 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7659 | 7 | — | 0120-giac-3.js |
| roundHowText | 7667 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7673 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7679 | 1 | — | 0120-giac-3.js |
| sureZeros | 7684 | 5 | — | 0120-giac-3.js |
| farFrom | 7690 | 8 | — | 0120-giac-3.js |
| halfUlp | 7699 | 1 | — | 0120-giac-3.js |
| keptValue | 7707 | 8 | — | 0120-giac-3.js |
| applyUnc | 7717 | 1 | — | 0120-giac-3.js |
| settlePM | 7722 | 1 | — | 0120-giac-3.js |
| settleUnc | 7727 | 23 | — | 0120-giac-3.js |
| pmRight | 7767 | 1 | — | 0120-giac-3.js |
| lossKind | 7768 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7783 | 1 | — | 0120-giac-3.js |
| lossFound | 7787 | 18 | — | 0120-giac-3.js |
| settleLoss | 7807 | 35 | — | 0120-giac-3.js |
| lossPreview | 7844 | 6 | — | 0120-giac-3.js |
| decParts | 7852 | 1 | — | 0120-giac-3.js |
| sigDigits | 7854 | 1 | — | 0120-giac-3.js |
| roundSig | 7856 | 1 | — | 0120-giac-3.js |
| decAgree | 7858 | 1 | — | 0120-giac-3.js |
| curPrecision | 7860 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7864 | 1 | — | 0120-giac-3.js |
| ansBack | 7880 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7898 | 1 | — | 0120-giac-3.js |
| bigGet | 7904 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7907 | 1 | — | 0120-giac-3.js |
| bigTried | 7908 | 1 | — | 0120-giac-3.js |
| hpGet | 7909 | 1 | — | 0120-giac-3.js |
| selUnc | 7913 | 5 | — | 0120-giac-3.js |
| lineUsable | 7919 | 1 | — | 0120-giac-3.js |
| refApprox | 7921 | 7 | — | 0120-giac-3.js |
| refineRefs | 7932 | 36 | — | 0120-giac-3.js |
| askExact | 7974 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7982 | 10 | — | 0120-giac-3.js |
| knowSure | 7994 | 26 | — | 0120-giac-3.js |
| sureRefs | 8021 | 6 | — | 0120-giac-3.js |
| lineAgain | 8032 | 1 | — | 0120-giac-3.js |
| ungrouped | 8033 | 1 | — | 0120-giac-3.js |
| bigExact | 8034 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8075 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8087 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8093 | 4 | — | 0120-giac-3.js |
| insertResult | 8098 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8136 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8145 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8147 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8153 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8154 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8162 | 1 | — | 0120-giac-3.js |
| renderHistory | 8170 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8209 | 4 | — | 0120-giac-3.js |
| drawOlder | 8213 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8228 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8232 | 12 | — | 0120-giac-3.js |
| historyItem | 8245 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8308 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8334 | 16 | — | 0120-giac-3.js |
| oneItems | 8356 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8357 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8358 | 11 | — | 0120-giac-3.js |
| oneLines | 8369 | 14 | — | 0120-giac-3.js |
| edgeFade | 8385 | 6 | — | 0120-giac-3.js |
| fadeSel | 8395 | 1 | — | 0120-giac-3.js |
| fadesIn | 8396 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8409 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8418 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8448 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8499 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8500 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8508 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8543 | 1 | — | 0120-giac-3.js |
| historyMenu | 8544 | 93 | — | 0120-giac-3.js |
| functionOfX | 8640 | 8 | — | 0120-giac-3.js |
| outerParens | 8649 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8668 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8727 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8737 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8747 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8760 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8764 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8776 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8778 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8791 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8794 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8814 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8820 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8821 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8828 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8858 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8859 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8863 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8881 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8999 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9046 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9235 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9297 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9329 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9350 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10464 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10478 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10481 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10487 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10488 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10505 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10509 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10510 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10522 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10532 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10594 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10634 | 130 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10765 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10807 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10814 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10815 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10827 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10828 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10829 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10830 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10836 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10862 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10870 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10936 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10978 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10987 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10996 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11005 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11015 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11031 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11040 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11056 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11061 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11073 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11074 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11076 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11079 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11085 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11098 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11099 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11101 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11108 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11126 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11137 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11142 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11156 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11172 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11179 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11187 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11188 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11237 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11239 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11283 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11301 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11309 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11330 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11331 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11344 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11360 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11394 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11408 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11415 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11416 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11428 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11433 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11593 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11603 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11621 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11630 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11651 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11657 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11678 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11684 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11694 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11709 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11741 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11746 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11785 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11815 | 4 | — | 0150-a-line-of-the.js |
| layers | 11819 | 17 | — | 0150-a-line-of-the.js |
| panel | 11838 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11883 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11956 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11964 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11985 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11990 | 14 | — | 0160-examples.js |
| runStarter | 12004 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12014 | 1 | — | 0160-examples.js |
| useExample | 12156 | 5 | — | 0160-examples.js |
| openExamples | 12161 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12195 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12235 | 7 | — | 0170-catalogs.js |
| catName | 12279 | 1 | — | 0170-catalogs.js |
| openCatalog | 12398 | 68 | — | 0170-catalogs.js |
| localName | 12471 | 6 | — | 0170-catalogs.js |
| catalogRow | 12477 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12518 | 11 | — | 0170-catalogs.js |
| useItem | 12529 | 5 | — | 0170-catalogs.js |
| unitText | 12571 | 5 | — | 0170-catalogs.js |
| loadSugData | 12576 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12583 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12611 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12627 | 15 | — | 0170-catalogs.js |
| unitsIn | 12644 | 14 | — | 0170-catalogs.js |
| unitNote | 12658 | 1 | — | 0170-catalogs.js |
| conversionChips | 12693 | 13 | — | 0170-catalogs.js |
| nameChips | 12708 | 40 | — | 0170-catalogs.js |
| unitCategory | 12749 | 4 | — | 0170-catalogs.js |
| showSuggest | 12753 | 11 | — | 0170-catalogs.js |
| applySuggest | 12765 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12786 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12828 | 62 | — | 0170-catalogs.js |
| argContext | 12896 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12914 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12950 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12978 | 1 | — | 0180-plot.js |
| topParts | 12980 | 12 | — | 0180-plot.js |
| topEquals | 12993 | 9 | — | 0180-plot.js |
| polarText | 13003 | 1 | — | 0180-plot.js |
| lineItems | 13005 | 28 | — | 0180-plot.js |
| equal2dKey | 13037 | 1 | — | 0180-plot.js |
| equal2dFor | 13038 | 9 | — | 0180-plot.js |
| plotItems | 13047 | 7 | — | 0180-plot.js |
| itemDefines | 13057 | 1 | — | 0180-plot.js |
| boxKind | 13072 | 1 | — | 0180-plot.js |
| tRange | 13074 | 1 | — | 0180-plot.js |
| sampleCurve | 13076 | 27 | — | 0180-plot.js |
| marchCells | 13105 | 48 | — | 0180-plot.js |
| gridAxis | 13153 | 1 | — | 0180-plot.js |
| computeImplicit | 13155 | 50 | — | 0180-plot.js |
| implicitWindow | 13206 | 8 | — | 0180-plot.js |
| shownExpr | 13217 | 1 | — | 0180-plot.js |
| setItems | 13218 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13258 | 1 | — | 0190-sliders.js |
| sliderLetters | 13260 | 10 | — | 0190-sliders.js |
| withSliders | 13271 | 4 | — | 0190-sliders.js |
| sliderOf | 13278 | 9 | — | 0190-sliders.js |
| sliderSet | 13287 | 5 | — | 0190-sliders.js |
| sliderValues | 13292 | 5 | — | 0190-sliders.js |
| sliderShown | 13297 | 1 | — | 0190-sliders.js |
| sliderBox | 13300 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13428 | 22 | — | 0190-sliders.js |
| sliderGif | 13452 | 39 | — | 0190-sliders.js |
| frameWithBand | 13492 | 12 | — | 0190-sliders.js |
| closedCurve | 13506 | 6 | — | 0190-sliders.js |
| selfCrossings | 13518 | 35 | — | 0190-sliders.js |
| crossesItself | 13553 | 38 | — | 0190-sliders.js |
| overlapShare | 13594 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13630 | 1 | — | 0190-sliders.js |
| curveValue | 13631 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13647 | 23 | — | 0190-sliders.js |
| computeCurves | 13670 | 12 | — | 0190-sliders.js |
| curvesBox | 13683 | 8 | — | 0190-sliders.js |
| drawCurves | 13691 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13711 | 10 | — | 0190-sliders.js |
| openPlot | 13721 | 211 | — | 0190-sliders.js |
| openPlotWith | 13940 | 30 | — | 0190-sliders.js |
| askEngine | 13975 | 4 | — | 0190-sliders.js |
| askNumber | 13984 | 4 | — | 0190-sliders.js |
| askText | 13990 | 1 | — | 0190-sliders.js |
| withoutC | 13994 | 8 | — | 0190-sliders.js |
| applyPending | 14003 | 45 | — | 0190-sliders.js |
| compute | 14048 | 98 | — | 0190-sliders.js |
| autoView | 14146 | 50 | — | 0190-sliders.js |
| ctlRoom | 14197 | 4 | — | 0190-sliders.js |
| withoutRoom | 14202 | 5 | — | 0190-sliders.js |
| gifRoom | 14208 | 5 | — | 0190-sliders.js |
| niceStep | 14213 | 6 | — | 0190-sliders.js |
| fmt | 14220 | 7 | — | 0190-sliders.js |
| gridValues | 14229 | 8 | — | 0190-sliders.js |
| viewOk | 14238 | 4 | — | 0190-sliders.js |
| draw | 14242 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14353 | 27 | — | 0190-sliders.js |
| shortValue | 14382 | 10 | — | 0190-sliders.js |
| zoom | 14392 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14423 | 134 | — | 0190-sliders.js |
| showPoint | 14557 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14583 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14631 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14632 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14637 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14653 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14657 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14658 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14673 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14702 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14712 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14733 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14785 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14789 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14790 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14796 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14807 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14818 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14828 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14854 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14870 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14891 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14898 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14905 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14924 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14942 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14944 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14957 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14984 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14986 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14991 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15004 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15014 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15034 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15057 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15063 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15070 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15089 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15120 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15132 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15145 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15147 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15152 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15158 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15159 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15161 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15162 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15169 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15180 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15208 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15276 | 62 | — | 0230-area.js |
| syncAreaBox | 15339 | 8 | — | 0230-area.js |
| setAreaOpen | 15349 | 11 | — | 0230-area.js |
| revToggled | 15362 | 11 | — | 0230-area.js |
| revFailed | 15381 | 6 | — | 0230-area.js |
| revLit | 15387 | 1 | — | 0230-area.js |
| revTo3d | 15388 | 25 | — | 0230-area.js |
| revHint | 15415 | 13 | — | 0230-area.js |
| revReady | 15430 | 7 | — | 0230-area.js |
| buildShapes | 15441 | 27 | — | 0230-area.js |
| buildShapes2d | 15468 | 1 | — | 0230-area.js |
| drawShape2d | 15471 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15483 | 23 | — | 0230-area.js |
| areaG | 15506 | 1 | — | 0230-area.js |
| areaTyped | 15510 | 1 | — | 0230-area.js |
| areaPairChanged | 15511 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15583 | 16 | — | 0230-area.js |
| findCrossings | 15603 | 35 | — | 0230-area.js |
| crossingsOver | 15641 | 12 | — | 0230-area.js |
| niceNumber | 15655 | 14 | — | 0230-area.js |
| short | 15669 | 1 | — | 0230-area.js |
| splitRoots | 15671 | 8 | — | 0230-area.js |
| computeArea | 15682 | 11 | — | 0230-area.js |
| areaNotDrawn | 15694 | 10 | — | 0230-area.js |
| areaKey | 15705 | 4 | — | 0230-area.js |
| showAreaMode | 15709 | 7 | — | 0230-area.js |
| setAreaMode | 15716 | 11 | — | 0230-area.js |
| revealArea | 15728 | 9 | — | 0230-area.js |
| computeAreaOnly | 15738 | 75 | — | 0230-area.js |
| seriesY | 15815 | 11 | — | 0230-area.js |
| drawArea | 15826 | 88 | — | 0230-area.js |
| fmtK | 15915 | 5 | — | 0230-area.js |
| revState | 15921 | 4 | — | 0230-area.js |
| revUndoable | 15925 | 12 | — | 0230-area.js |
| revRestore | 15937 | 7 | — | 0230-area.js |
| revOpen | 15945 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15964 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15965 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15967 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15972 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15984 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15987 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16002 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16036 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16043 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16051 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16072 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16082 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16086 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16141 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16143 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16281 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16308 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16391 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16537 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16569 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16582 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16598 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16599 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16601 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16613 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16626 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16633 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16637 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16648 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16854 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16871 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17036 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17054 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17057 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17081 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17101 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17108 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17133 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17146 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17212 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17325 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17360 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17373 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17403 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17425 | 1 | — | 0260-volume.js |
| shapeTo3d | 17427 | 7 | — | 0260-volume.js |
| buildVolume3d | 17434 | 143 | — | 0260-volume.js |
| volumeAuto | 17579 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17591 | 6 | — | 0260-volume.js |
| drawSphere | 17599 | 26 | — | 0260-volume.js |
| clearVolume | 17626 | 8 | — | 0260-volume.js |
| setVolumeShade | 17636 | 15 | — | 0260-volume.js |
| solidNow | 17659 | 7 | — | 0260-volume.js |
| showSolidValues | 17666 | 17 | — | 0260-volume.js |
| solidRefresh | 17684 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17689 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17696 | 30 | — | 0260-volume.js |
| volumeSetup | 17727 | 10 | — | 0260-volume.js |
| realRegion | 17747 | 10 | — | 0260-volume.js |
| findRealRegion | 17757 | 58 | — | 0260-volume.js |
| signChanges | 17816 | 9 | — | 0260-volume.js |
| polar | 17825 | 1 | — | 0260-volume.js |
| regionExpr | 17828 | 6 | — | 0260-volume.js |
| regionNumeric | 17836 | 10 | — | 0260-volume.js |
| regionDigits | 17847 | 1 | — | 0260-volume.js |
| regionExact | 17853 | 1 | — | 0260-volume.js |
| regionIntegral | 17856 | 9 | — | 0260-volume.js |
| aboutValue | 17866 | 1 | — | 0260-volume.js |
| computeVolume | 17869 | 32 | — | 0260-volume.js |
| encOffer | 17904 | 9 | — | 0260-volume.js |
| computeSurface | 17915 | 64 | — | 0260-volume.js |
| encD | 18002 | 1 | — | 0260-volume.js |
| encGrid | 18004 | 5 | — | 0260-volume.js |
| encParts | 18010 | 22 | — | 0260-volume.js |
| encEdge | 18034 | 14 | — | 0260-volume.js |
| nearSimples | 18049 | 12 | — | 0260-volume.js |
| nearSimple | 18061 | 1 | — | 0260-volume.js |
| shiftSq | 18063 | 1 | — | 0260-volume.js |
| encValues | 18065 | 1 | — | 0260-volume.js |
| encRound | 18067 | 39 | — | 0260-volume.js |
| encRect | 18108 | 33 | — | 0260-volume.js |
| encSum | 18143 | 28 | — | 0260-volume.js |
| encNumeric | 18173 | 6 | — | 0260-volume.js |
| encText | 18180 | 12 | — | 0260-volume.js |
| encExpr | 18194 | 13 | — | 0260-volume.js |
| encIntegral | 18209 | 20 | — | 0260-volume.js |
| encRegion | 18232 | 34 | — | 0260-volume.js |
| computeEnclosed | 18267 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18357 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18358 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18371 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18383 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18404 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18406 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18506 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18579 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18596 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18596 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18598 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18605 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18620 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18628 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18634 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18668 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18678 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18690 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18774 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18780 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18789 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18868 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18870 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18879 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18904 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18935 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19001 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19021 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19034 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19045 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19046 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19052 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19110 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19111 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19111 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19112 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19113 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19114 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19115 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19152 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19166 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19167 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19173 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19197 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19206 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19241 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19248 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19251 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19258 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19276 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19280 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19304 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19311 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19316 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19317 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19504 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19517 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19567 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19575 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19591 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19625 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19643 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19644 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19651 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19657 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19669 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19674 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19689 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19708 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19729 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19779 | 10 | — | 0290-3d-plot-1.js |
| labText | 19790 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19793 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19794 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19805 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19820 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19825 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19844 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19859 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19888 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19890 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19892 | 1 | — | 0290-3d-plot-1.js |
| digits | 19894 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19904 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19908 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19915 | 29 | — | 0290-3d-plot-1.js |
| digText | 19945 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19954 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19956 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19958 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19962 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19974 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20054 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20063 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20079 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20086 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20259 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20286 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20315 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20336 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20348 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20361 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20374 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20432 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20435 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20464 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20542 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20573 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20614 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20659 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20666 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20672 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20681 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20686 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20692 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20693 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20694 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20698 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20699 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20700 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20708 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20760 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20784 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20841 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20871 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20902 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20926 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20933 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20988 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20995 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21206 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21225 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21268 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21271 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21272 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21274 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21278 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21284 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21399 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21448 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21468 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21603 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21616 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21673 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21794 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21959 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22002 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22202 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22223 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22225 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22236 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22255 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22286 | 1 | — | 0310-3d-plot-3.js |
| pp | 22288 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22291 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22298 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22308 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22315 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22353 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22393 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22401 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22408 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22438 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22440 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22447 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22464 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22478 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22553 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22668 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22738 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22767 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22820 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22845 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22904 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22916 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23168 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23172 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23955 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23968 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23989 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24020 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24240 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24241 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24243 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24252 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24253 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24255 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24258 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24259 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24265 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24276 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24277 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24290 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24323 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24337 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24357 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24380 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24404 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24425 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24440 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24460 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24486 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24496 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24520 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24533 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24559 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25096 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25102 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25104 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25123 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25181 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25185 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25191 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25199 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25211 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25417 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25420 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25423 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25424 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25425 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25451 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25458 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25470 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25479 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25499 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25522 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25528 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25532 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25551 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25589 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25633 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25667 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25669 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25670 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25676 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25678 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25690 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25703 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25715 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25726 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25745 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25758 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25780 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25787 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25799 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25804 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25849 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25877 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25892 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25929 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25997 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26217 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26242 | 14 | — | 0380-user-definitions.js |
| noteNames | 26257 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26276 | 8 | — | 0380-user-definitions.js |
| noArgument | 26285 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26286 | 27 | — | 0380-user-definitions.js |
| renameDef | 26317 | 9 | — | 0380-user-definitions.js |
| defsNow | 26327 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26333 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26349 | 1 | — | 0380-user-definitions.js |
| openDefs | 26350 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26496 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26504 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26523 | 9 | — | 0390-exchange-rates.js |
| openRates | 26532 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26566 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26576 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26577 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26586 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26597 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26607 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26651 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26672 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26684 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26697 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26710 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26711 | 28 | — | 0400-history-search-selection.js |
| selKey | 26744 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26745 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26769 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26794 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26802 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26831 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26839 | 12 | — | 0400-history-search-selection.js |
| selMore | 26851 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26924 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26929 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26941 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26942 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26958 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26967 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26993 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27019 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27033 | 7 | — | 0410-memory-keys.js |
| showMemory | 27040 | 10 | — | 0410-memory-keys.js |
| memOp | 27056 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27074 | 3 | — | 0410-memory-keys.js |
| memAdd | 27079 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27145 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27150 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27167 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27177 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27183 | 5 | — | 0420-what-is-new.js |
| closeNews | 27190 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27191 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27242 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27265 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27266 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27269 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27280 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27282 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27311 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27321 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27326 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27335 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27385 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27387 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27403 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27412 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27421 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27439 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27461 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27479 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27488 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27505 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27508 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27514 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27523 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27533 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27544 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27568 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27589 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27590 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27604 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27610 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27616 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27631 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27735 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27742 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27770 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27776 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27785 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27792 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27799 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27801 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27807 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27812 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27817 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27818 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27819 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27828 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27833 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27844 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27851 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27875 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27878 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27895 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27926 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27933 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27936 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27939 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27943 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27954 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27973 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28192 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28210 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28212 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28220 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28223 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28232 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28239 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28246 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28274 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28275 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28279 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28291 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28305 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28367 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28400 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28488 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28501 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28534 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28598 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28600 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28638 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28645 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28647 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28648 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28650 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28650 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28652 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28657 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28661 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28661 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28663 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28664 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28665 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28667 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28669 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28682 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28687 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28691 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28750 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28760 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28770 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28868 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28942 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28991 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29065 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29105 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29111 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29169 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29176 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29178 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29198 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29199 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29200 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29202 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29205 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29206 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29252 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29267 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29271 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29277 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29283 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29329 | 1 | — | 0450-conversion.js |
| fuelFrom | 29330 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29333 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29352 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29354 | 5 | — | 0460-statistics-1.js |
| statNum | 29360 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29375 | 5 | — | 0460-statistics-1.js |
| statVal | 29384 | 4 | — | 0460-statistics-1.js |
| statPlain | 29396 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29407 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29419 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29431 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29444 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29451 | 4 | — | 0460-statistics-1.js |
| statMedian | 29461 | 1 | — | 0460-statistics-1.js |
| statSum | 29465 | 5 | — | 0460-statistics-1.js |
| statOne | 29471 | 17 | — | 0460-statistics-1.js |
| allSame | 29491 | 1 | — | 0460-statistics-1.js |
| statLine | 29494 | 17 | — | 0460-statistics-1.js |
| statR2 | 29513 | 10 | — | 0460-statistics-1.js |
| statModels | 29524 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29641 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29654 | 21 | — | 0460-statistics-1.js |
| slipKey | 29703 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29705 | 155 | — | 0460-statistics-1.js |
| importDecode | 29875 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29892 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29913 | 7 | — | 0460-statistics-1.js |
| importParse | 29921 | 33 | — | 0460-statistics-1.js |
| importFailText | 29954 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29965 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29980 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30055 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30079 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30085 | 2 | — | 0460-statistics-1.js |
| noteWord | 30089 | 1 | — | 0460-statistics-1.js |
| noteUses | 30091 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30105 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30779 | 9 | — | 0460-statistics-1.js |
| DISTS | 30789 | 7 | — | 0460-statistics-1.js |
| distCheck | 30798 | 7 | — | 0460-statistics-1.js |
| distPdf | 30806 | 14 | — | 0460-statistics-1.js |
| distMoments | 30841 | 7 | — | 0470-statistics-2.js |
| distRange | 30848 | 8 | — | 0470-statistics-2.js |
| distExpr | 30862 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30879 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30922 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30950 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30966 | 8 | — | 0470-statistics-2.js |
| tickNum | 30974 | 1 | — | 0470-statistics-2.js |
| binStep | 30978 | 10 | — | 0470-statistics-2.js |
| statPoly | 30989 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31010 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31012 | 1 | — | 0470-statistics-2.js |
| statsNow | 31018 | 1 | — | 0470-statistics-2.js |
| statsWith | 31025 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31037 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31060 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31074 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31812 | 5 | — | 0470-statistics-2.js |
| convertPane | 31819 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31826 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32238 | 1 | — | 0480-tools-1.js |
| toolMatches | 32239 | 6 | — | 0480-tools-1.js |
| toolTexts | 32250 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32263 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32272 | 4 | — | 0480-tools-1.js |
| toolMoment | 32281 | 1 | — | 0480-tools-1.js |
| toolCopy | 32282 | 1 | — | 0480-tools-1.js |
| toolKeep | 32283 | 1 | — | 0480-tools-1.js |
| toolMemo | 32285 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32286 | 1 | — | 0480-tools-1.js |
| itApi | 32287 | 8 | — | 0480-tools-1.js |
| loadCAD | 32296 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32302 | 4 | — | 0480-tools-1.js |
| cadApi | 32306 | 12 | — | 0480-tools-1.js |
| openCAD | 32318 | 4 | — | 0480-tools-1.js |
| pickCad | 32324 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32349 | 8 | — | 0480-tools-1.js |
| cadArrived | 32357 | 26 | — | 0480-tools-1.js |
| loadAR | 32384 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32387 | 4 | — | 0480-tools-1.js |
| arApi | 32393 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32400 | 3 | — | 0480-tools-1.js |
| loadTech | 32406 | 4 | — | 0480-tools-1.js |
| jsonOf | 32410 | 1 | — | 0480-tools-1.js |
| techApi | 32411 | 23 | — | 0480-tools-1.js |
| openTech | 32434 | 3 | — | 0480-tools-1.js |
| addToolLine | 32439 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32454 | 1 | — | 0480-tools-1.js |
| itKindOf | 32459 | 15 | — | 0480-tools-1.js |
| itWork | 32474 | 4 | — | 0480-tools-1.js |
| itPreview | 32479 | 8 | — | 0480-tools-1.js |
| itCommit | 32488 | 11 | — | 0480-tools-1.js |
| updateItBand | 32502 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32518 | 3 | — | 0480-tools-1.js |
| useTool | 32521 | 11 | — | 0480-tools-1.js |
| toolRow | 32532 | 5 | — | 0480-tools-1.js |
| openTools | 32537 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32603 | 2 | — | 0480-tools-1.js |
| PV | 32606 | 23 | — | 0480-tools-1.js |
| PHYS | 32631 | 144 | — | 0480-tools-1.js |
| sigDigits | 32776 | 8 | — | 0480-tools-1.js |
| sigRound | 32786 | 13 | — | 0480-tools-1.js |
| unitShow | 32800 | 1 | — | 0480-tools-1.js |
| supNum | 32801 | 1 | — | 0480-tools-1.js |
| unitDim | 32804 | 8 | — | 0480-tools-1.js |
| closedExpr | 32815 | 1 | — | 0480-tools-1.js |
| physValue | 32816 | 15 | — | 0480-tools-1.js |
| physParse | 32832 | 6 | — | 0480-tools-1.js |
| physSolve | 32839 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32880 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33075 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33076 | 1 | — | 0480-tools-1.js |
| prRng | 33079 | 5 | — | 0480-tools-1.js |
| prGcd | 33084 | 1 | — | 0480-tools-1.js |
| prQ | 33085 | 1 | — | 0480-tools-1.js |
| prQtext | 33086 | 1 | — | 0480-tools-1.js |
| prPoly | 33089 | 9 | — | 0480-tools-1.js |
| prMake | 33099 | 75 | — | 0480-tools-1.js |
| prSteps | 33175 | 1 | — | 0480-tools-1.js |
| prAsk | 33176 | 6 | — | 0480-tools-1.js |
| prAnswer | 33183 | 8 | — | 0480-tools-1.js |
| prParts | 33192 | 7 | — | 0480-tools-1.js |
| prJudge | 33200 | 23 | — | 0480-tools-1.js |
| prHint | 33224 | 11 | — | 0480-tools-1.js |
| prRedo | 33235 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33236 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33237 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33241 | 2 | — | 0480-tools-1.js |
| prIsIT | 33243 | 1 | — | 0480-tools-1.js |
| prSub | 33244 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33245 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33246 | 76 | — | 0480-tools-1.js |
| prAskIT | 33322 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33348 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33360 | 18 | — | 0480-tools-1.js |
| prHintIT | 33379 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33407 | 32 | — | 0480-tools-1.js |
| itGoName | 33555 | 6 | — | 0490-tools-2.js |
| itGo | 33561 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33566 | 23 | — | 0490-tools-2.js |
| openITIndex | 33589 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33603 | 13 | — | 0490-tools-2.js |
| prPrint | 33616 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33626 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33736 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33820 | 1 | — | 0490-tools-2.js |
| cardOf | 33829 | 1 | — | 0490-tools-2.js |
| levelName | 33830 | 1 | — | 0490-tools-2.js |
| openLearn | 33831 | 30 | — | 0490-tools-2.js |
| cardGraph | 33862 | 34 | — | 0490-tools-2.js |
| cardExample | 33900 | 18 | — | 0490-tools-2.js |
| cardSection | 33918 | 1 | — | 0490-tools-2.js |
| symLearned | 33935 | 1 | — | 0490-tools-2.js |
| symDictInto | 33936 | 25 | — | 0490-tools-2.js |
| symExample | 33965 | 7 | — | 0490-tools-2.js |
| symSlider | 33973 | 25 | — | 0490-tools-2.js |
| openSymCard | 33999 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34026 | 33 | — | 0490-tools-2.js |
| openCard | 34060 | 34 | — | 0490-tools-2.js |
| autoArgs | 34095 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34105 | 27 | — | 0490-tools-2.js |
| keyWhere | 34136 | 8 | — | 0490-tools-2.js |
| howShown | 34144 | 1 | — | 0490-tools-2.js |
| howGo | 34145 | 1 | — | 0490-tools-2.js |
| howRow | 34146 | 9 | — | 0490-tools-2.js |
| cardForLine | 34156 | 24 | — | 0490-tools-2.js |
| cardKeys | 34181 | 1 | — | 0490-tools-2.js |
| cardHow | 34186 | 7 | — | 0490-tools-2.js |
| lsE | 34194 | 1 | — | 0490-tools-2.js |
| lsS | 34195 | 1 | — | 0490-tools-2.js |
| ownText | 34197 | 1 | — | 0490-tools-2.js |
| lessonFill | 34208 | 10 | — | 0490-tools-2.js |
| prHow | 34220 | 1 | — | 0490-tools-2.js |
| unitSheet | 34223 | 10 | — | 0490-tools-2.js |
| newestLine | 34236 | 1 | — | 0490-tools-2.js |
| openToolId | 34237 | 1 | — | 0490-tools-2.js |
| open3dTry | 34238 | 7 | — | 0490-tools-2.js |
| needLine | 34245 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34246 | 36 | — | 0490-tools-2.js |
| openAppCard | 34282 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34301 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34306 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34314 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34326 | 8 | — | 0500-lists.js |
| openLists | 34334 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34344 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34411 | 2 | — | 0510-result-actions.js |
| copyActs | 34413 | 1 | — | 0510-result-actions.js |
| valueSheet | 34414 | 6 | — | 0510-result-actions.js |
| resultSheet | 34428 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34441 | 7 | — | 0510-result-actions.js |
| keepResult | 34455 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34629 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34837 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34879 | 1 | — | 0520-settings.js |
| updateChips | 34880 | 12 | — | 0520-settings.js |
| fitBar | 34900 | 6 | — | 0520-settings.js |
| fitEntry | 34924 | 15 | — | 0520-settings.js |
| fieldInSight | 34941 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34951 | 10 | — | 0520-settings.js |
| precisionOther | 34962 | 6 | — | 0520-settings.js |
| cycle | 34968 | 7 | — | 0520-settings.js |
| quickNow | 34979 | 1 | — | 0520-settings.js |
| quickSheet | 34980 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35002 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35024 | 5 | — | 0530-about.js |
| shareApp | 35030 | 6 | — | 0530-about.js |
| sendFeedback | 35038 | 9 | — | 0530-about.js |
| openAbout | 35047 | 51 | — | 0530-about.js |
| loadLicenses | 35099 | 10 | — | 0530-about.js |
| openLicenses | 35109 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35138 | 1 | — | 0540-pro.js |
| proPrompt | 35144 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35181 | 5 | — | 0540-pro.js |
| openTerms | 35189 | 1 | — | 0540-pro.js |
| cautionLine | 35195 | 4 | — | 0540-pro.js |
| joinSentences | 35200 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35205 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35217 | 1 | — | 0540-pro.js |
| PRO_LINE | 35219 | 24 | — | 0540-pro.js |
| PRO_INFO | 35244 | 32 | — | 0540-pro.js |
| proFeatures | 35280 | 7 | — | 0540-pro.js |
| proIco | 35310 | 6 | — | 0540-pro.js |
| freeFeatures | 35317 | 6 | — | 0540-pro.js |
| openPro | 35323 | 7 | — | 0540-pro.js |
| proStrip | 35334 | 18 | — | 0540-pro.js |
| fillPro | 35352 | 78 | — | 0540-pro.js |
| buyPro | 35430 | 4 | — | 0540-pro.js |
| restorePro | 35434 | 5 | — | 0540-pro.js |
| proChanged | 35440 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35456 | 30 | — | 0550-export.js |
| plainNumber | 35491 | 4 | — | 0550-export.js |
| clearHistImport | 35503 | 4 | histImport | 0550-export.js |
| importHistory | 35507 | 6 | histImport | 0550-export.js |
| csvContext | 35528 | 6 | — | 0550-export.js |
| readContext | 35534 | 13 | — | 0550-export.js |
| mapSnapshot | 35547 | 1 | — | 0550-export.js |
| fitFormOk | 35552 | 1 | — | 0550-export.js |
| histArith | 35553 | 1 | — | 0550-export.js |
| histValueOk | 35554 | 1 | — | 0550-export.js |
| saysExact | 35557 | 1 | — | 0550-export.js |
| keptValueOk | 35558 | 1 | — | 0550-export.js |
| histDec | 35566 | 1 | — | 0550-export.js |
| histKindCell | 35574 | 1 | — | 0550-export.js |
| histValueCell | 35582 | 1 | — | 0550-export.js |
| histSolFits | 35585 | 9 | — | 0550-export.js |
| histValueFits | 35597 | 21 | — | 0550-export.js |
| histToolFromFile | 35622 | 15 | — | 0550-export.js |
| exprForm | 35641 | 1 | — | 0550-export.js |
| histKeyExpr | 35642 | 1 | — | 0550-export.js |
| histFromComma | 35644 | 7 | — | 0550-export.js |
| histFromFile | 35655 | 6 | — | 0550-export.js |
| histExprFromFile | 35664 | 4 | — | 0550-export.js |
| histMinute | 35670 | 1 | — | 0550-export.js |
| histFileSame | 35683 | 23 | — | 0550-export.js |
| histAnswerKey | 35709 | 6 | — | 0550-export.js |
| histSameLine | 35718 | 2 | — | 0550-export.js |
| renumberRead | 35724 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35739 | 6 | — | 0550-export.js |
| parseHistoryFile | 35746 | 94 | — | 0550-export.js |
| histCsvKey | 35865 | 1 | — | 0550-export.js |
| readHistoryFile | 35874 | 85 | histPinned | 0550-export.js |
| historyFileText | 35963 | 1 | — | 0550-export.js |
| exportHistory | 35966 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35997 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36002 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36010 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36020 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36026 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36035 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36053 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36083 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36106 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36113 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36149 | 7 | — | 0570-back-pause.js |
| resetKeys | 36160 | 5 | — | 0570-back-pause.js |
| resetSheet | 36165 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36190 | 12 | — | 0570-back-pause.js |
| undoReady | 36204 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36208 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36210 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36213 | 7 | — | 0570-back-pause.js |
| resetAll | 36220 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36250 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36259 | 23 | — | 0570-back-pause.js |
| defsOf | 36282 | 1 | — | 0570-back-pause.js |
| namesGone | 36284 | 10 | — | 0570-back-pause.js |
| putBackLater | 36297 | 7 | — | 0570-back-pause.js |
| lostSheet | 36306 | 10 | — | 0570-back-pause.js |
| resetUndo | 36316 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36377 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36386 | 4 | — | 0570-back-pause.js |
| plainObj | 36390 | 1 | — | 0570-back-pause.js |
| keptInner | 36392 | 1 | — | 0570-back-pause.js |
| nameOk | 36394 | 1 | — | 0570-back-pause.js |
| textOk | 36395 | 1 | — | 0570-back-pause.js |
| defVarOk | 36396 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36397 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36400 | 2 | — | 0570-back-pause.js |
| backupValue | 36403 | 57 | — | 0570-back-pause.js |
| backupCheck | 36463 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36512 | 4 | — | 0570-back-pause.js |
| utf8Size | 36537 | 10 | — | 0570-back-pause.js |
| megabytes | 36547 | 1 | — | 0570-back-pause.js |
| groupedInt | 36548 | 1 | — | 0570-back-pause.js |
| backupOver | 36550 | 35 | — | 0570-back-pause.js |
| backupData | 36586 | 24 | — | 0570-back-pause.js |
| backupExport | 36610 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36647 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36661 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36679 | 13 | — | 0570-back-pause.js |
| backupArrived | 36693 | 7 | — | 0570-back-pause.js |
| backupSheet | 36701 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36731 | 1 | — | 0570-back-pause.js |
| defineEach | 36733 | 13 | — | 0570-back-pause.js |
| backupApply | 36746 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36797 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36798 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36831 | 3 | — | 0580-boot.js |
| activeSkin | 36834 | 1 | — | 0580-boot.js |
| skinFace | 36836 | 6 | — | 0580-boot.js |
| openSettingAt | 36843 | 8 | — | 0580-boot.js |
| openThemes | 36852 | 5 | — | 0580-boot.js |
| closeSkinTip | 36862 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36863 | 21 | skinTip | 0580-boot.js |
| tellBars | 36887 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36897 | 7 | — | 0580-boot.js |
| addKeyHint | 36905 | 4 | — | 0580-boot.js |
| syncKeyHints | 36909 | 6 | — | 0580-boot.js |
| fitKeyHints | 36917 | 13 | — | 0580-boot.js |
| applyTheme | 36931 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36962 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36986 | 19 | — | 0580-boot.js |
| chooseLanguage | 37008 | 5 | — | 0580-boot.js |
| langAutoLabel | 37014 | 5 | — | 0580-boot.js |
| langAutoNote | 37019 | 1 | — | 0580-boot.js |
| setLanguage | 37020 | 25 | — | 0580-boot.js |
| boot | 37069 | 29 | — | 0580-boot.js |
| startupMark | 37103 | 8 | — | 0580-boot.js |
| startEngine | 37111 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
