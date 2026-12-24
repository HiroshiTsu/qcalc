# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,886、ページの関数の一番上の関数 1,641、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22936 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30823 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29854 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24323 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5141 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22680 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25759 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27720 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13567 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31575 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34385 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16490 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24975 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21766 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32634 | 189 | tools | 0480-tools-1.js |
| openWhole | 8915 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19084 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20759 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19850 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16713 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21558 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11284 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29454 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32376 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16233 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17276 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26112 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4617 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15985 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14265 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11452 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1761 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2751 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27954 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1627 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10645 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1768 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2256 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2492 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26282 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8044 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2716 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26410 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29727 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1765 | 48 | 2 | keepLine, releaseKept |
| histSel | 1743 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1770 | 7 | 2 | liveCell, liveCellOff |
| page | 2052 | 7 | 2 | setPage, settingsChanged |
| sugData | 12391 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1745 | 5 | 2 | memAdd, memOp |
| backupTip | 36513 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1743 | 4 | 2 | closeNews, showNews |
| fromBand | 1771 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5107 | 4 | 2 | commit, commitWork |
| ansLater | 556 | 3 | 2 | ansAgain, ansBack |
| committing | 5107 | 3 | 2 | commit, commitWork |
| skinTip | 36578 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1743 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1770 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1841 | 2 | 2 | autoFold, foldKeys |
| refitT | 802 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 883 | 1 | 2 | openSettings, saveSettings |
| livePending | 1769 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5107 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11829 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12391 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35222 | 1 | 2 | clearHistImport, importHistory |
| S | 851 | 81 | 1 | openSettings |
| NF | 922 | 44 | 1 | applyNumFmt |
| commaMode | 922 | 34 | 1 | applyNumFmt |
| engineReady | 3394 | 11 | 1 | startEngine |
| ansNos | 1644 | 9 | 1 | setAnsNos |
| PRO | 1193 | 6 | 1 | proChanged |
| keysFolded | 2300 | 6 | 1 | foldKeys |
| dualKeys | 2256 | 5 | 1 | applyDualKeys |
| histTouching | 1784 | 4 | 1 | histTouchEnd |
| rpnKeys | 2211 | 4 | 1 | buildKeypad |
| digitsSeen | 27158 | 4 | 1 | digitsMark |
| histReveal | 1774 | 3 | 1 | revealHistLine |
| pinch | 1901 | 3 | 1 | bindPinch |
| engineName | 34735 | 3 | 1 | startEngine |
| toastTimer | 346 | 2 | 1 | toast |
| ansFromPage | 566 | 2 | 1 | setAnsFromPage |
| liveRes | 1769 | 2 | 1 | showPreview |
| progEl | 2428 | 2 | 1 | progBand |
| previewTimer | 3394 | 2 | 1 | exprChanged |
| busyTimer | 5107 | 2 | 1 | commitWork |
| flashTimer | 5427 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 802 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 4 | — | 0020-helpers.js |
| copyText | 389 | 4 | — | 0020-helpers.js |
| openUrl | 393 | 4 | — | 0020-helpers.js |
| manualLang | 407 | 1 | — | 0020-helpers.js |
| manualUrl | 408 | 1 | — | 0020-helpers.js |
| manualPdf | 409 | 1 | — | 0020-helpers.js |
| loadManual | 410 | 11 | — | 0020-helpers.js |
| openManualWeb | 422 | 4 | — | 0020-helpers.js |
| openManual | 427 | 13 | — | 0020-helpers.js |
| renderManual | 440 | 32 | — | 0020-helpers.js |
| manualGo | 472 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 572 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 780 | 1 | — | 0040-settings.js |
| clampText | 781 | 1 | — | 0040-settings.js |
| textFactor | 782 | 1 | — | 0040-settings.js |
| textScale | 783 | 1 | — | 0040-settings.js |
| histScale | 784 | 1 | — | 0040-settings.js |
| wrapMode | 792 | 1 | — | 0040-settings.js |
| wrapChars | 793 | 1 | — | 0040-settings.js |
| applyWrap | 794 | 5 | — | 0040-settings.js |
| applyTextSize | 803 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 819 | 5 | refitT | 0040-settings.js |
| setTextFactor | 826 | 8 | — | 0040-settings.js |
| saveSettings | 884 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 904 | 4 | — | 0050-number-format.js |
| localeFormat | 911 | 11 | — | 0050-number-format.js |
| groupLike | 929 | 14 | — | 0050-number-format.js |
| applyNumFmt | 944 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 976 | 14 | — | 0050-number-format.js |
| isDigit | 990 | 1 | — | 0050-number-format.js |
| ungroupDots | 996 | 5 | — | 0050-number-format.js |
| unApart | 1004 | 1 | — | 0050-number-format.js |
| toInternal | 1005 | 12 | — | 0050-number-format.js |
| basedPoint | 1018 | 1 | — | 0050-number-format.js |
| toDisplay | 1021 | 1 | — | 0050-number-format.js |
| answerDisplay | 1023 | 1 | — | 0050-number-format.js |
| withSigns | 1024 | 7 | — | 0050-number-format.js |
| displayed | 1031 | 8 | — | 0050-number-format.js |
| mathSource | 1056 | 13 | — | 0050-number-format.js |
| commaMath | 1070 | 17 | — | 0050-number-format.js |
| decSign | 1088 | 1 | — | 0050-number-format.js |
| digitSpaces | 1100 | 23 | — | 0050-number-format.js |
| groupedRun | 1126 | 11 | — | 0050-number-format.js |
| barsProblem | 1140 | 5 | — | 0050-number-format.js |
| formatProblem | 1146 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1194 | 8 | — | 0060-pro.js |
| proOffered | 1202 | 1 | — | 0060-pro.js |
| hasPro | 1203 | 1 | — | 0060-pro.js |
| proGate | 1274 | 6 | — | 0060-pro.js |
| maxPrecision | 1280 | 1 | — | 0060-pro.js |
| try3dLeft | 1290 | 4 | — | 0060-pro.js |
| can3d | 1294 | 1 | — | 0060-pro.js |
| may3d | 1296 | 1 | — | 0060-pro.js |
| open3dOk | 1298 | 6 | — | 0060-pro.js |
| startTry3d | 1304 | 6 | — | 0060-pro.js |
| endTry3d | 1311 | 7 | — | 0060-pro.js |
| showTry3d | 1318 | 1 | — | 0060-pro.js |
| trycadLeft | 1323 | 1 | — | 0060-pro.js |
| trycadMark | 1327 | 1 | — | 0060-pro.js |
| trycadWasOn | 1328 | 1 | — | 0060-pro.js |
| cadOk | 1329 | 12 | — | 0060-pro.js |
| endTrycad | 1341 | 6 | — | 0060-pro.js |
| left3d | 1349 | 6 | — | 0060-pro.js |
| reviewApi | 1379 | 4 | — | 0060-pro.js |
| reviewRec | 1383 | 1 | — | 0060-pro.js |
| installTime | 1391 | 6 | — | 0060-pro.js |
| reviewWhy | 1398 | 22 | — | 0060-pro.js |
| reviewMoment | 1421 | 6 | — | 0060-pro.js |
| askReview | 1427 | 6 | — | 0060-pro.js |
| reviewNote | 1433 | 1 | — | 0060-pro.js |
| noteUse | 1439 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1444 | 9 | — | 0060-pro.js |
| reviewDone | 1454 | 7 | — | 0060-pro.js |
| decimalsOnly | 1468 | 1 | — | 0060-pro.js |
| optsFor | 1469 | 4 | — | 0060-pro.js |
| addNotes | 1476 | 4 | — | 0060-pro.js |
| exactBeside | 1483 | 4 | — | 0060-pro.js |
| plainerForms | 1487 | 17 | — | 0060-pro.js |
| engineOpts | 1504 | 7 | — | 0060-pro.js |
| timeLimit | 1534 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1552 | 14 | — | 0070-history.js |
| histLineCheck | 1592 | 16 | — | 0070-history.js |
| validAnsNo | 1608 | 1 | — | 0070-history.js |
| histNoOf | 1626 | 1 | — | 0070-history.js |
| numberLines | 1629 | 6 | histNo | 0070-history.js |
| ansSkip | 1643 | 1 | — | 0070-history.js |
| setAnsNos | 1652 | 4 | ansNos | 0070-history.js |
| ansOf | 1658 | 13 | — | 0070-history.js |
| ansFollowHistory | 1673 | 13 | — | 0070-history.js |
| ansNowIndex | 1687 | 6 | — | 0070-history.js |
| ansNowAt | 1694 | 6 | — | 0070-history.js |
| toAsk | 1715 | 1 | — | 0070-history.js |
| askUses | 1716 | 16 | — | 0070-history.js |
| saveHistoryNow | 1733 | 1 | — | 0070-history.js |
| trimHistory | 1736 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1795 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1801 | 1 | — | 0080-elements-1.js |
| histUser | 1802 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1803 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1829 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1844 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1855 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1877 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1883 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1902 | 1 | — | 0080-elements-1.js |
| pinchApply | 1905 | 9 | — | 0080-elements-1.js |
| freezeLong | 1918 | 9 | — | 0080-elements-1.js |
| thawLong | 1927 | 1 | — | 0080-elements-1.js |
| bindPinch | 1928 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2038 | 1 | — | 0080-elements-1.js |
| makeKey | 2077 | 44 | — | 0080-elements-1.js |
| bindPress | 2124 | 26 | — | 0080-elements-1.js |
| openVarPop | 2153 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2167 | 1 | — | 0080-elements-1.js |
| symPage | 2171 | 23 | — | 0080-elements-1.js |
| symFields | 2195 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2212 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2258 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2281 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2282 | 12 | — | 0080-elements-1.js |
| foldKeys | 2301 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2317 | 35 | — | 0080-elements-1.js |
| setPage | 2352 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2365 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2378 | 9 | — | 0080-elements-1.js |
| progOn | 2398 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2399 | 4 | — | 0080-elements-1.js |
| progType | 2404 | 7 | — | 0080-elements-1.js |
| progInt | 2412 | 5 | — | 0080-elements-1.js |
| progParts | 2417 | 11 | — | 0080-elements-1.js |
| progBand | 2429 | 10 | progEl | 0080-elements-1.js |
| progSave | 2439 | 1 | — | 0080-elements-1.js |
| rpnClean | 2455 | 10 | — | 0080-elements-1.js |
| rpnItem | 2466 | 8 | — | 0080-elements-1.js |
| rpnLine | 2475 | 1 | — | 0080-elements-1.js |
| rpnFill | 2477 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2484 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2491 | 1 | — | 0080-elements-1.js |
| rpnSave | 2493 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2494 | 1 | — | 0080-elements-1.js |
| rpnKey | 2498 | 7 | — | 0080-elements-1.js |
| rpnArg | 2508 | 14 | — | 0080-elements-1.js |
| rpnWork | 2525 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2535 | 1 | — | 0080-elements-1.js |
| rpnTake | 2536 | 15 | — | 0080-elements-1.js |
| rpnOp | 2551 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2576 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2587 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2598 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2604 | 7 | — | 0080-elements-1.js |
| rpnShown | 2615 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2628 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2659 | 6 | — | 0080-elements-1.js |
| progRefresh | 2666 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2671 | 37 | — | 0080-elements-1.js |
| offerUndo | 2717 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2722 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2740 | 8 | — | 0080-elements-1.js |
| tgt | 2752 | 1 | — | 0080-elements-1.js |
| targetChanged | 2753 | 1 | — | 0080-elements-1.js |
| boxSelected | 2755 | 1 | — | 0080-elements-1.js |
| insert | 2756 | 32 | — | 0080-elements-1.js |
| naturalKey | 2793 | 17 | — | 0080-elements-1.js |
| naturalMove | 2812 | 11 | — | 0080-elements-1.js |
| mlOn | 2830 | 1 | — | 0080-elements-1.js |
| mlSetup | 2841 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2870 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2872 | 1 | — | 0080-elements-1.js |
| mlFromField | 2875 | 12 | — | 0080-elements-1.js |
| mlChanged | 2888 | 12 | — | 0080-elements-1.js |
| mlWords | 2901 | 5 | — | 0080-elements-1.js |
| mlTeX | 2911 | 15 | — | 0080-elements-1.js |
| mlInsert | 2927 | 11 | — | 0080-elements-1.js |
| mlAction | 2939 | 9 | — | 0080-elements-1.js |
| action | 2948 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3038 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3156 | 14 | — | 0080-elements-1.js |
| autosize | 3170 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3192 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3199 | 15 | — | 0080-elements-1.js |
| revealX | 3214 | 15 | — | 0080-elements-1.js |
| focusExpr | 3229 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3247 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3287 | 1 | — | 0086-key-modes.js |
| kmParen | 3289 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3295 | 5 | — | 0086-key-modes.js |
| kmPlace | 3302 | 4 | — | 0086-key-modes.js |
| kmBuild | 3306 | 15 | — | 0086-key-modes.js |
| kmSet | 3321 | 4 | — | 0086-key-modes.js |
| kmSync | 3326 | 18 | — | 0086-key-modes.js |
| kmLeave | 3345 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3349 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3367 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3378 | 6 | — | 0090-elements-2.js |
| normalizeField | 3384 | 7 | — | 0090-elements-2.js |
| noteField | 3401 | 9 | — | 0090-elements-2.js |
| stepField | 3410 | 13 | — | 0090-elements-2.js |
| syncTyping | 3425 | 1 | — | 0090-elements-2.js |
| exprChanged | 3426 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3447 | 1 | — | 0090-elements-2.js |
| asRead | 3448 | 1 | — | 0090-elements-2.js |
| treeProblem | 3450 | 16 | — | 0090-elements-2.js |
| isOpen | 3467 | 1 | — | 0090-elements-2.js |
| updateMathView | 3471 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3501 | 8 | — | 0090-elements-2.js |
| mathMarks | 3512 | 9 | — | 0090-elements-2.js |
| naturalSource | 3524 | 8 | — | 0090-elements-2.js |
| revealAt | 3532 | 10 | — | 0090-elements-2.js |
| revealIn | 3543 | 5 | — | 0090-elements-2.js |
| inputNotes | 3580 | 74 | — | 0090-elements-2.js |
| withNotes | 3656 | 10 | — | 0090-elements-2.js |
| previewFor | 3668 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3693 | 9 | — | 0090-elements-2.js |
| previewRefs | 3705 | 9 | — | 0090-elements-2.js |
| runPreview | 3714 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3751 | 16 | — | 0090-elements-2.js |
| shownText | 3768 | 6 | — | 0090-elements-2.js |
| displayResult | 3774 | 6 | — | 0090-elements-2.js |
| copyResultText | 3782 | 5 | — | 0090-elements-2.js |
| latexOf | 3790 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3824 | 20 | — | 0090-elements-2.js |
| ungroupText | 3846 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3852 | 4 | — | 0090-elements-2.js |
| resultText | 3856 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3867 | 40 | — | 0090-elements-2.js |
| supText | 3920 | 1 | — | 0090-elements-2.js |
| topApprox | 3922 | 13 | — | 0090-elements-2.js |
| resultLines | 3936 | 7 | — | 0090-elements-2.js |
| hasUnits | 3944 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3950 | 7 | — | 0090-elements-2.js |
| numberNodes | 3960 | 41 | — | 0090-elements-2.js |
| plainInto | 4002 | 14 | — | 0090-elements-2.js |
| groupText | 4022 | 14 | — | 0090-elements-2.js |
| mathWords | 4040 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4104 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4135 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4172 | 7 | — | 0090-elements-2.js |
| showResult | 4179 | 20 | — | 0090-elements-2.js |
| showReply | 4199 | 1 | — | 0090-elements-2.js |
| fitLines | 4202 | 33 | — | 0090-elements-2.js |
| isMathWord | 4238 | 1 | — | 0090-elements-2.js |
| mathResult | 4241 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4381 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4382 | 6 | — | 0090-elements-2.js |
| localMessage | 4388 | 13 | — | 0090-elements-2.js |
| sayable | 4409 | 1 | — | 0090-elements-2.js |
| POLE | 4410 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4411 | 1 | — | 0090-elements-2.js |
| typedCall | 4413 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4417 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4428 | 1 | — | 0100-giac-1.js |
| casKind | 4432 | 4 | — | 0100-giac-1.js |
| lateReply | 4436 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4438 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4449 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4450 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4460 | 7 | — | 0100-giac-1.js |
| casHint | 4468 | 13 | — | 0100-giac-1.js |
| casLoad | 4484 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4488 | 9 | — | 0100-giac-1.js |
| casFailText | 4499 | 1 | — | 0100-giac-1.js |
| casPlain | 4506 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4507 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4512 | 6 | — | 0100-giac-1.js |
| casChecks | 4521 | 1 | — | 0100-giac-1.js |
| casSame | 4522 | 1 | — | 0100-giac-1.js |
| casClose | 4522 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4523 | 1 | — | 0100-giac-1.js |
| casCheck | 4523 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4530 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4560 | 21 | — | 0100-giac-1.js |
| casAngled | 4586 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4592 | 12 | — | 0100-giac-1.js |
| casSigned | 4607 | 9 | — | 0100-giac-1.js |
| casTry | 4617 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4763 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4786 | 64 | — | 0100-giac-1.js |
| whyNone | 4851 | 6 | — | 0100-giac-1.js |
| topArgs | 4858 | 10 | — | 0100-giac-1.js |
| orderNote | 4870 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4873 | 1 | — | 0100-giac-1.js |
| engineForm | 4874 | 1 | — | 0100-giac-1.js |
| exactAgain | 4885 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4896 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4934 | 15 | — | 0100-giac-1.js |
| quantityName | 4949 | 1 | — | 0100-giac-1.js |
| dimText | 4951 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4963 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4968 | 25 | — | 0100-giac-1.js |
| showPreview | 5001 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5013 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5014 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5015 | 36 | — | 0100-giac-1.js |
| inchHint | 5054 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5065 | 1 | — | 0100-giac-1.js |
| symbolNote | 5068 | 20 | — | 0100-giac-1.js |
| inchNote | 5088 | 11 | — | 0100-giac-1.js |
| cutMessage | 5100 | 6 | — | 0100-giac-1.js |
| commit | 5122 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5138 | 3 | — | 0100-giac-1.js |
| commitWork | 5141 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5421 | 1 | — | 0100-giac-1.js |
| keptStale | 5422 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5424 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5428 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5435 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5481 | 19 | — | 0100-giac-1.js |
| releaseKept | 5502 | 31 | kept | 0100-giac-1.js |
| keptCut | 5539 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5590 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5615 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5625 | 16 | — | 0100-giac-1.js |
| definitionMade | 5641 | 24 | — | 0100-giac-1.js |
| setInput | 5665 | 11 | — | 0100-giac-1.js |
| hasAns | 5682 | 1 | — | 0110-giac-2.js |
| ansResolved | 5683 | 14 | — | 0110-giac-2.js |
| ansAgain | 5702 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5726 | 7 | — | 0110-giac-2.js |
| announce | 5758 | 7 | — | 0110-giac-2.js |
| formBoxes | 5791 | 1 | — | 0110-giac-2.js |
| cfRow | 5793 | 1 | — | 0110-giac-2.js |
| cfCol | 5794 | 1 | — | 0110-giac-2.js |
| cfOp | 5795 | 1 | — | 0110-giac-2.js |
| cfBig | 5796 | 1 | — | 0110-giac-2.js |
| cfT | 5797 | 1 | — | 0110-giac-2.js |
| cfLbl | 5798 | 1 | — | 0110-giac-2.js |
| textWidth | 5898 | 1 | — | 0110-giac-2.js |
| cfTeX | 5900 | 1 | — | 0110-giac-2.js |
| renderTeX | 5901 | 4 | — | 0110-giac-2.js |
| scanBox | 5909 | 11 | — | 0110-giac-2.js |
| boxText | 5921 | 5 | — | 0110-giac-2.js |
| isName | 5926 | 1 | — | 0110-giac-2.js |
| asUnknown | 5929 | 5 | — | 0110-giac-2.js |
| formUnknown | 5937 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5939 | 9 | — | 0110-giac-2.js |
| formVar | 5949 | 5 | — | 0110-giac-2.js |
| formValue | 5954 | 10 | — | 0110-giac-2.js |
| eqNames | 5965 | 4 | — | 0110-giac-2.js |
| countEq | 5969 | 1 | — | 0110-giac-2.js |
| formProblems | 5971 | 36 | — | 0110-giac-2.js |
| formMissing | 6008 | 9 | — | 0110-giac-2.js |
| openForm | 6018 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6141 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6203 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6227 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6277 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6281 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6316 | 7 | — | 0110-giac-2.js |
| showCellPos | 6323 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6328 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6356 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6366 | 1 | — | 0110-giac-2.js |
| buildEquations | 6367 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6401 | 2 | — | 0110-giac-2.js |
| removeEquation | 6403 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6414 | 6 | — | 0110-giac-2.js |
| eqSide | 6421 | 5 | — | 0110-giac-2.js |
| solveExpr | 6426 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6440 | 4 | — | 0110-giac-2.js |
| closeForm | 6444 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6456 | 4 | — | 0110-giac-2.js |
| focusBox | 6463 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6472 | 11 | — | 0110-giac-2.js |
| formEnter | 6486 | 17 | — | 0110-giac-2.js |
| formChanged | 6503 | 68 | — | 0110-giac-2.js |
| revealResult | 6575 | 14 | — | 0110-giac-2.js |
| formInsert | 6590 | 17 | — | 0110-giac-2.js |
| formCalculate | 6607 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6640 | 8 | — | 0110-giac-2.js |
| formRestore | 6648 | 8 | — | 0110-giac-2.js |
| formRemember | 6657 | 19 | — | 0110-giac-2.js |
| keepDraft | 6679 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6684 | 5 | — | 0110-giac-2.js |
| formStep | 6690 | 14 | — | 0110-giac-2.js |
| formClear | 6704 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6715 | 23 | — | 0110-giac-2.js |
| matrixCells | 6739 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6749 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6762 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6779 | 11 | — | 0110-giac-2.js |
| pasteValue | 6792 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6800 | 10 | — | 0110-giac-2.js |
| pastedValues | 6811 | 12 | — | 0110-giac-2.js |
| pasteText | 6825 | 6 | — | 0110-giac-2.js |
| clipApi | 6834 | 1 | — | 0110-giac-2.js |
| clipShow | 6837 | 4 | — | 0110-giac-2.js |
| clipLook | 6841 | 8 | — | 0110-giac-2.js |
| clipPaste | 6849 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6862 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6929 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6938 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6967 | 27 | — | 0110-giac-2.js |
| parseBlock | 6994 | 17 | — | 0110-giac-2.js |
| formPaste | 7011 | 42 | — | 0110-giac-2.js |
| splitTop | 7055 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7066 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7109 | 9 | — | 0110-giac-2.js |
| hasX | 7124 | 1 | — | 0110-giac-2.js |
| r6 | 7125 | 1 | — | 0110-giac-2.js |
| eqVars | 7126 | 4 | — | 0110-giac-2.js |
| formGraphable | 7130 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7150 | 12 | — | 0110-giac-2.js |
| around | 7162 | 1 | — | 0110-giac-2.js |
| pairText | 7163 | 1 | — | 0110-giac-2.js |
| formGraph | 7164 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7248 | 11 | — | 0120-giac-3.js |
| plotSystem | 7260 | 15 | — | 0120-giac-3.js |
| matrixRows | 7286 | 15 | — | 0120-giac-3.js |
| graphRoute | 7301 | 39 | — | 0120-giac-3.js |
| graphOf | 7340 | 23 | — | 0120-giac-3.js |
| graphLabel | 7364 | 2 | — | 0120-giac-3.js |
| plottable | 7371 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7380 | 1 | — | 0120-giac-3.js |
| beforeClose | 7382 | 4 | — | 0120-giac-3.js |
| selectBox | 7388 | 17 | — | 0120-giac-3.js |
| firstPart | 7407 | 1 | — | 0120-giac-3.js |
| referenceParts | 7421 | 1 | — | 0120-giac-3.js |
| referenceText | 7422 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7423 | 1 | — | 0120-giac-3.js |
| lineRefs | 7425 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7426 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7453 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7460 | 20 | — | 0120-giac-3.js |
| putAns | 7483 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7494 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7496 | 1 | — | 0120-giac-3.js |
| rowValue | 7527 | 8 | — | 0120-giac-3.js |
| insertText | 7538 | 1 | — | 0120-giac-3.js |
| wrapValue | 7539 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7542 | 7 | — | 0120-giac-3.js |
| roundHowText | 7550 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7556 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7562 | 1 | — | 0120-giac-3.js |
| sureZeros | 7567 | 5 | — | 0120-giac-3.js |
| farFrom | 7573 | 8 | — | 0120-giac-3.js |
| halfUlp | 7582 | 1 | — | 0120-giac-3.js |
| keptValue | 7590 | 7 | — | 0120-giac-3.js |
| applyUnc | 7599 | 1 | — | 0120-giac-3.js |
| settlePM | 7604 | 1 | — | 0120-giac-3.js |
| settleUnc | 7609 | 22 | — | 0120-giac-3.js |
| pmRight | 7648 | 1 | — | 0120-giac-3.js |
| lossKind | 7649 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7664 | 1 | — | 0120-giac-3.js |
| lossFound | 7668 | 18 | — | 0120-giac-3.js |
| settleLoss | 7688 | 35 | — | 0120-giac-3.js |
| lossPreview | 7725 | 6 | — | 0120-giac-3.js |
| decParts | 7733 | 1 | — | 0120-giac-3.js |
| sigDigits | 7735 | 1 | — | 0120-giac-3.js |
| roundSig | 7737 | 1 | — | 0120-giac-3.js |
| decAgree | 7739 | 1 | — | 0120-giac-3.js |
| curPrecision | 7741 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7745 | 1 | — | 0120-giac-3.js |
| ansBack | 7761 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7779 | 1 | — | 0120-giac-3.js |
| bigGet | 7785 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7788 | 1 | — | 0120-giac-3.js |
| bigTried | 7789 | 1 | — | 0120-giac-3.js |
| hpGet | 7790 | 1 | — | 0120-giac-3.js |
| selUnc | 7794 | 5 | — | 0120-giac-3.js |
| lineUsable | 7800 | 1 | — | 0120-giac-3.js |
| refApprox | 7802 | 6 | — | 0120-giac-3.js |
| refineRefs | 7812 | 36 | — | 0120-giac-3.js |
| askExact | 7854 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7862 | 10 | — | 0120-giac-3.js |
| knowSure | 7874 | 26 | — | 0120-giac-3.js |
| sureRefs | 7901 | 1 | — | 0120-giac-3.js |
| lineAgain | 7907 | 1 | — | 0120-giac-3.js |
| ungrouped | 7908 | 1 | — | 0120-giac-3.js |
| bigExact | 7909 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7950 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7962 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7968 | 4 | — | 0120-giac-3.js |
| insertResult | 7973 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8011 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8020 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8022 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8028 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8029 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8037 | 1 | — | 0120-giac-3.js |
| renderHistory | 8045 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8084 | 4 | — | 0120-giac-3.js |
| drawOlder | 8088 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8103 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8107 | 12 | — | 0120-giac-3.js |
| historyItem | 8120 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8183 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8209 | 16 | — | 0120-giac-3.js |
| oneItems | 8231 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8232 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8233 | 11 | — | 0120-giac-3.js |
| oneLines | 8244 | 14 | — | 0120-giac-3.js |
| edgeFade | 8260 | 6 | — | 0120-giac-3.js |
| fadeSel | 8270 | 1 | — | 0120-giac-3.js |
| fadesIn | 8271 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8284 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8293 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8319 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8370 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8371 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8379 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8413 | 93 | — | 0120-giac-3.js |
| functionOfX | 8509 | 8 | — | 0120-giac-3.js |
| outerParens | 8518 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8537 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8596 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8606 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8616 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8629 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8633 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8645 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8647 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8660 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8663 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8683 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8689 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8690 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8697 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8727 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8728 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8732 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8750 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8868 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8915 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9101 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9163 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9195 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9216 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10330 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10344 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10353 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10354 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10371 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10375 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10376 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10388 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10398 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10460 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10500 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10629 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10671 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10678 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10679 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10691 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10692 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10693 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10694 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10700 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10726 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10734 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10800 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10842 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10851 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10860 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10869 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10879 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10893 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10909 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10914 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10926 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10927 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10929 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10932 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10938 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10951 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10952 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10954 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10961 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10979 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10990 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10995 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11009 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11025 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11039 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11040 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11089 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11091 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11134 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11152 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11160 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11181 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11182 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11195 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11211 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11245 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11259 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11266 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11267 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11279 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11284 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11444 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11453 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11471 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11480 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11501 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11507 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11528 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11534 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11544 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11559 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11591 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11596 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11635 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11664 | 17 | — | 0150-a-line-of-the.js |
| panel | 11683 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11728 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11801 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11809 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11830 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11835 | 14 | — | 0160-examples.js |
| runStarter | 11849 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11859 | 1 | — | 0160-examples.js |
| useExample | 12001 | 5 | — | 0160-examples.js |
| openExamples | 12006 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12040 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12080 | 7 | — | 0170-catalogs.js |
| catName | 12124 | 1 | — | 0170-catalogs.js |
| openCatalog | 12243 | 73 | — | 0170-catalogs.js |
| localName | 12321 | 6 | — | 0170-catalogs.js |
| catalogRow | 12327 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12364 | 11 | — | 0170-catalogs.js |
| useItem | 12375 | 5 | — | 0170-catalogs.js |
| unitText | 12417 | 5 | — | 0170-catalogs.js |
| loadSugData | 12422 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12429 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12457 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12473 | 15 | — | 0170-catalogs.js |
| unitsIn | 12490 | 14 | — | 0170-catalogs.js |
| unitNote | 12504 | 1 | — | 0170-catalogs.js |
| conversionChips | 12539 | 13 | — | 0170-catalogs.js |
| nameChips | 12554 | 40 | — | 0170-catalogs.js |
| unitCategory | 12595 | 4 | — | 0170-catalogs.js |
| showSuggest | 12599 | 11 | — | 0170-catalogs.js |
| applySuggest | 12611 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12632 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12674 | 62 | — | 0170-catalogs.js |
| argContext | 12742 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12760 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12796 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12824 | 1 | — | 0180-plot.js |
| topParts | 12826 | 12 | — | 0180-plot.js |
| topEquals | 12839 | 9 | — | 0180-plot.js |
| polarText | 12849 | 1 | — | 0180-plot.js |
| lineItems | 12851 | 28 | — | 0180-plot.js |
| equal2dKey | 12883 | 1 | — | 0180-plot.js |
| equal2dFor | 12884 | 9 | — | 0180-plot.js |
| plotItems | 12893 | 7 | — | 0180-plot.js |
| itemDefines | 12903 | 1 | — | 0180-plot.js |
| boxKind | 12918 | 1 | — | 0180-plot.js |
| tRange | 12920 | 1 | — | 0180-plot.js |
| sampleCurve | 12922 | 27 | — | 0180-plot.js |
| marchCells | 12951 | 48 | — | 0180-plot.js |
| gridAxis | 12999 | 1 | — | 0180-plot.js |
| computeImplicit | 13001 | 50 | — | 0180-plot.js |
| implicitWindow | 13052 | 8 | — | 0180-plot.js |
| shownExpr | 13063 | 1 | — | 0180-plot.js |
| setItems | 13064 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13104 | 1 | — | 0190-sliders.js |
| sliderLetters | 13106 | 10 | — | 0190-sliders.js |
| withSliders | 13117 | 4 | — | 0190-sliders.js |
| sliderOf | 13124 | 9 | — | 0190-sliders.js |
| sliderSet | 13133 | 5 | — | 0190-sliders.js |
| sliderValues | 13138 | 5 | — | 0190-sliders.js |
| sliderShown | 13143 | 1 | — | 0190-sliders.js |
| sliderBox | 13146 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13274 | 22 | — | 0190-sliders.js |
| sliderGif | 13298 | 39 | — | 0190-sliders.js |
| frameWithBand | 13338 | 12 | — | 0190-sliders.js |
| closedCurve | 13352 | 6 | — | 0190-sliders.js |
| selfCrossings | 13364 | 35 | — | 0190-sliders.js |
| crossesItself | 13399 | 38 | — | 0190-sliders.js |
| overlapShare | 13440 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13476 | 1 | — | 0190-sliders.js |
| curveValue | 13477 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13493 | 23 | — | 0190-sliders.js |
| computeCurves | 13516 | 12 | — | 0190-sliders.js |
| curvesBox | 13529 | 8 | — | 0190-sliders.js |
| drawCurves | 13537 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13557 | 10 | — | 0190-sliders.js |
| openPlot | 13567 | 207 | — | 0190-sliders.js |
| openPlotWith | 13782 | 30 | — | 0190-sliders.js |
| askEngine | 13817 | 4 | — | 0190-sliders.js |
| askNumber | 13826 | 4 | — | 0190-sliders.js |
| askText | 13832 | 1 | — | 0190-sliders.js |
| withoutC | 13836 | 8 | — | 0190-sliders.js |
| applyPending | 13845 | 45 | — | 0190-sliders.js |
| compute | 13890 | 98 | — | 0190-sliders.js |
| autoView | 13988 | 50 | — | 0190-sliders.js |
| ctlRoom | 14039 | 4 | — | 0190-sliders.js |
| withoutRoom | 14044 | 5 | — | 0190-sliders.js |
| gifRoom | 14050 | 5 | — | 0190-sliders.js |
| niceStep | 14055 | 6 | — | 0190-sliders.js |
| fmt | 14062 | 7 | — | 0190-sliders.js |
| gridValues | 14071 | 8 | — | 0190-sliders.js |
| viewOk | 14080 | 4 | — | 0190-sliders.js |
| draw | 14084 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14195 | 27 | — | 0190-sliders.js |
| shortValue | 14224 | 10 | — | 0190-sliders.js |
| zoom | 14234 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14265 | 134 | — | 0190-sliders.js |
| showPoint | 14399 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14425 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14473 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14474 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14479 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14495 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14499 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14500 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14515 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14544 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14554 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14575 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14627 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14631 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14632 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14638 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14649 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14660 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14670 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14696 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14712 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14733 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14740 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14747 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14766 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14786 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14799 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14826 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14828 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14833 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14846 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14854 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14856 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14876 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14899 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14905 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14912 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14931 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14962 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14974 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14987 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14989 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14994 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15000 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15001 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15003 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15004 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15011 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15022 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15050 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15118 | 62 | — | 0230-area.js |
| syncAreaBox | 15181 | 8 | — | 0230-area.js |
| setAreaOpen | 15191 | 11 | — | 0230-area.js |
| revToggled | 15204 | 11 | — | 0230-area.js |
| revFailed | 15223 | 6 | — | 0230-area.js |
| revLit | 15229 | 1 | — | 0230-area.js |
| revTo3d | 15230 | 25 | — | 0230-area.js |
| revHint | 15257 | 13 | — | 0230-area.js |
| revReady | 15272 | 7 | — | 0230-area.js |
| buildShapes | 15283 | 27 | — | 0230-area.js |
| buildShapes2d | 15310 | 1 | — | 0230-area.js |
| drawShape2d | 15313 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15325 | 23 | — | 0230-area.js |
| areaG | 15348 | 1 | — | 0230-area.js |
| areaTyped | 15352 | 1 | — | 0230-area.js |
| areaPairChanged | 15353 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15425 | 16 | — | 0230-area.js |
| findCrossings | 15445 | 35 | — | 0230-area.js |
| crossingsOver | 15483 | 12 | — | 0230-area.js |
| niceNumber | 15497 | 14 | — | 0230-area.js |
| short | 15511 | 1 | — | 0230-area.js |
| splitRoots | 15513 | 8 | — | 0230-area.js |
| computeArea | 15524 | 11 | — | 0230-area.js |
| areaNotDrawn | 15536 | 10 | — | 0230-area.js |
| areaKey | 15547 | 4 | — | 0230-area.js |
| showAreaMode | 15551 | 7 | — | 0230-area.js |
| setAreaMode | 15558 | 11 | — | 0230-area.js |
| revealArea | 15570 | 9 | — | 0230-area.js |
| computeAreaOnly | 15580 | 75 | — | 0230-area.js |
| seriesY | 15657 | 11 | — | 0230-area.js |
| drawArea | 15668 | 88 | — | 0230-area.js |
| fmtK | 15757 | 5 | — | 0230-area.js |
| revState | 15763 | 4 | — | 0230-area.js |
| revUndoable | 15767 | 12 | — | 0230-area.js |
| revRestore | 15779 | 7 | — | 0230-area.js |
| revOpen | 15787 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15806 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15807 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15809 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15814 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15826 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15829 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15844 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15878 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15885 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15893 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15914 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15924 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15928 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15983 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15985 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16123 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16150 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16233 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16379 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16411 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16424 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16440 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16441 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16443 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16455 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16468 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16475 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16479 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16490 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16696 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16713 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16878 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16896 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16899 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16923 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16943 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16950 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16975 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16988 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17054 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17167 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17202 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17215 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17245 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17267 | 1 | — | 0260-volume.js |
| shapeTo3d | 17269 | 7 | — | 0260-volume.js |
| buildVolume3d | 17276 | 143 | — | 0260-volume.js |
| volumeAuto | 17421 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17433 | 6 | — | 0260-volume.js |
| drawSphere | 17441 | 26 | — | 0260-volume.js |
| clearVolume | 17468 | 8 | — | 0260-volume.js |
| setVolumeShade | 17478 | 15 | — | 0260-volume.js |
| solidNow | 17501 | 7 | — | 0260-volume.js |
| showSolidValues | 17508 | 17 | — | 0260-volume.js |
| solidRefresh | 17526 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17531 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17538 | 30 | — | 0260-volume.js |
| volumeSetup | 17569 | 10 | — | 0260-volume.js |
| realRegion | 17589 | 10 | — | 0260-volume.js |
| findRealRegion | 17599 | 58 | — | 0260-volume.js |
| signChanges | 17658 | 9 | — | 0260-volume.js |
| polar | 17667 | 1 | — | 0260-volume.js |
| regionExpr | 17670 | 6 | — | 0260-volume.js |
| regionNumeric | 17678 | 10 | — | 0260-volume.js |
| regionDigits | 17689 | 1 | — | 0260-volume.js |
| regionExact | 17695 | 1 | — | 0260-volume.js |
| regionIntegral | 17698 | 9 | — | 0260-volume.js |
| aboutValue | 17708 | 1 | — | 0260-volume.js |
| computeVolume | 17711 | 32 | — | 0260-volume.js |
| encOffer | 17746 | 9 | — | 0260-volume.js |
| computeSurface | 17757 | 64 | — | 0260-volume.js |
| encD | 17844 | 1 | — | 0260-volume.js |
| encGrid | 17846 | 5 | — | 0260-volume.js |
| encParts | 17852 | 22 | — | 0260-volume.js |
| encEdge | 17876 | 14 | — | 0260-volume.js |
| nearSimples | 17891 | 12 | — | 0260-volume.js |
| nearSimple | 17903 | 1 | — | 0260-volume.js |
| shiftSq | 17905 | 1 | — | 0260-volume.js |
| encValues | 17907 | 1 | — | 0260-volume.js |
| encRound | 17909 | 39 | — | 0260-volume.js |
| encRect | 17950 | 33 | — | 0260-volume.js |
| encSum | 17985 | 28 | — | 0260-volume.js |
| encNumeric | 18015 | 6 | — | 0260-volume.js |
| encText | 18022 | 12 | — | 0260-volume.js |
| encExpr | 18036 | 13 | — | 0260-volume.js |
| encIntegral | 18051 | 20 | — | 0260-volume.js |
| encRegion | 18074 | 34 | — | 0260-volume.js |
| computeEnclosed | 18109 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18199 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18200 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18213 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18225 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18246 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18248 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18348 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18421 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18438 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18438 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18440 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18447 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18462 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18470 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18476 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18510 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18520 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18532 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18616 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18622 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18631 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18703 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18705 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18714 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18739 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18770 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18836 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18856 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18869 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18880 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18881 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18887 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18937 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18938 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18944 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18968 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18977 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19008 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19015 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19018 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19025 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19043 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19047 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19071 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19078 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19083 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19084 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19268 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19281 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19331 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19339 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19355 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19389 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19407 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19408 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19415 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19421 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19433 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19438 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19453 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19472 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19493 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19543 | 10 | — | 0290-3d-plot-1.js |
| labText | 19554 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19557 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19558 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19569 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19584 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19589 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19608 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19623 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19652 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19654 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19656 | 1 | — | 0290-3d-plot-1.js |
| digits | 19658 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19668 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19672 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19679 | 29 | — | 0290-3d-plot-1.js |
| digText | 19709 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19718 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19720 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19722 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19726 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19738 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19818 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19827 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19843 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19850 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20023 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20050 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20079 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20100 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20112 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20125 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20138 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20196 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20199 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20228 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20306 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20337 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20378 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20423 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20430 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20436 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20445 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20450 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20456 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20457 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20458 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20462 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20463 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20464 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20472 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20524 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20548 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20605 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20635 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20666 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20690 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20697 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20752 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20759 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20970 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20989 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21032 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21035 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21036 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21038 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21042 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21048 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21163 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21212 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21232 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21367 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21380 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21437 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21558 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21723 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21766 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21966 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21987 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21989 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22000 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22019 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22050 | 1 | — | 0310-3d-plot-3.js |
| pp | 22052 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22055 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22062 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22072 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22079 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22117 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22157 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22165 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22172 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22202 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22204 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22211 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22228 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22242 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22317 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22432 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22502 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22531 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22584 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22609 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22668 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22680 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22932 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22936 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23719 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23732 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23753 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23784 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24004 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24005 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24007 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24016 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24017 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24019 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24022 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24023 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24029 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24040 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24041 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24054 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24087 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24101 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24121 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24144 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24168 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24189 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24204 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24224 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24250 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24260 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24284 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24297 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24323 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24860 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24866 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24868 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24887 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24945 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24949 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24955 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24963 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24975 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25179 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25182 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25185 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25186 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25187 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25213 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25220 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25232 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25241 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25261 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25284 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25290 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25294 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25313 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25351 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25395 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25429 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25431 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25432 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25438 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25440 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25452 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25465 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25477 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25488 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25507 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25520 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25542 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25549 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25561 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25566 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25611 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25639 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25654 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25691 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25759 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25979 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26004 | 14 | — | 0380-user-definitions.js |
| noteNames | 26019 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26038 | 8 | — | 0380-user-definitions.js |
| noArgument | 26047 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26048 | 27 | — | 0380-user-definitions.js |
| renameDef | 26079 | 9 | — | 0380-user-definitions.js |
| defsNow | 26089 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26095 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26111 | 1 | — | 0380-user-definitions.js |
| openDefs | 26112 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26256 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26264 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26283 | 9 | — | 0390-exchange-rates.js |
| openRates | 26292 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26326 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26336 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26337 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26346 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26357 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26367 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26411 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26432 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26444 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26457 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26470 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26471 | 28 | — | 0400-history-search-selection.js |
| selKey | 26504 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26505 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26529 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26554 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26562 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26591 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26599 | 12 | — | 0400-history-search-selection.js |
| selMore | 26611 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26684 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26689 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26701 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26702 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26718 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26727 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26752 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26777 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26791 | 7 | — | 0410-memory-keys.js |
| showMemory | 26798 | 9 | — | 0410-memory-keys.js |
| memOp | 26813 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26830 | 3 | — | 0410-memory-keys.js |
| memAdd | 26833 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26892 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26897 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26914 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26924 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26930 | 5 | — | 0420-what-is-new.js |
| closeNews | 26937 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26938 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26989 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27012 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27013 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27016 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27027 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27029 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27058 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27068 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27073 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27082 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27132 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27134 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27150 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27159 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27168 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27186 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27208 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27226 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27235 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27252 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27255 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27261 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27270 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27280 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27291 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27315 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27336 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27337 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27351 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27357 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27363 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27378 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27482 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27489 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27517 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27523 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27532 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27539 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27546 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27548 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27554 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27559 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27564 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27565 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27566 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27575 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27580 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27591 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27598 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27622 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27625 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27642 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27673 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27680 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27683 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27686 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27690 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27701 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27720 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27939 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27957 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27959 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27967 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27970 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27979 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27986 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27993 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28021 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28022 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28026 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28038 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28052 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28114 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28147 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28235 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28248 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28281 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28345 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28347 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28385 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28392 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28394 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28395 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28397 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28397 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28399 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28401 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28404 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28408 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28408 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28410 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28411 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28412 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28414 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28416 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28429 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28433 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28434 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28438 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28497 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28507 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28517 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28615 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28689 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28738 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28812 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28852 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28858 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28916 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28923 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28925 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28946 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28947 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28949 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28952 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28953 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28999 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29014 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29018 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29024 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29030 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29076 | 1 | — | 0450-conversion.js |
| fuelFrom | 29077 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29080 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29099 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29101 | 5 | — | 0460-statistics-1.js |
| statNum | 29107 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29122 | 5 | — | 0460-statistics-1.js |
| statVal | 29131 | 4 | — | 0460-statistics-1.js |
| statPlain | 29143 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29154 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29166 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29178 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29191 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29198 | 4 | — | 0460-statistics-1.js |
| statMedian | 29208 | 1 | — | 0460-statistics-1.js |
| statSum | 29212 | 5 | — | 0460-statistics-1.js |
| statOne | 29218 | 17 | — | 0460-statistics-1.js |
| allSame | 29238 | 1 | — | 0460-statistics-1.js |
| statLine | 29241 | 17 | — | 0460-statistics-1.js |
| statR2 | 29260 | 10 | — | 0460-statistics-1.js |
| statModels | 29271 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29390 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29403 | 21 | — | 0460-statistics-1.js |
| slipKey | 29452 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29454 | 155 | — | 0460-statistics-1.js |
| importDecode | 29624 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29641 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29662 | 7 | — | 0460-statistics-1.js |
| importParse | 29670 | 33 | — | 0460-statistics-1.js |
| importFailText | 29703 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29714 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29729 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29804 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29828 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29834 | 2 | — | 0460-statistics-1.js |
| noteWord | 29838 | 1 | — | 0460-statistics-1.js |
| noteUses | 29840 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29854 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30528 | 9 | — | 0460-statistics-1.js |
| DISTS | 30538 | 7 | — | 0460-statistics-1.js |
| distCheck | 30547 | 7 | — | 0460-statistics-1.js |
| distPdf | 30555 | 14 | — | 0460-statistics-1.js |
| distMoments | 30590 | 7 | — | 0470-statistics-2.js |
| distRange | 30597 | 8 | — | 0470-statistics-2.js |
| distExpr | 30611 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30628 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30671 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30699 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30715 | 8 | — | 0470-statistics-2.js |
| tickNum | 30723 | 1 | — | 0470-statistics-2.js |
| binStep | 30727 | 10 | — | 0470-statistics-2.js |
| statPoly | 30738 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30759 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30761 | 1 | — | 0470-statistics-2.js |
| statsNow | 30767 | 1 | — | 0470-statistics-2.js |
| statsWith | 30774 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30786 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30809 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30823 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31561 | 5 | — | 0470-statistics-2.js |
| convertPane | 31568 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31575 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31987 | 1 | — | 0480-tools-1.js |
| toolMatches | 31988 | 6 | — | 0480-tools-1.js |
| toolTexts | 31999 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32012 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32021 | 4 | — | 0480-tools-1.js |
| toolMoment | 32030 | 1 | — | 0480-tools-1.js |
| toolCopy | 32031 | 1 | — | 0480-tools-1.js |
| toolKeep | 32032 | 1 | — | 0480-tools-1.js |
| toolMemo | 32034 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32035 | 1 | — | 0480-tools-1.js |
| itApi | 32036 | 8 | — | 0480-tools-1.js |
| loadCAD | 32045 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32051 | 4 | — | 0480-tools-1.js |
| cadApi | 32055 | 12 | — | 0480-tools-1.js |
| openCAD | 32067 | 4 | — | 0480-tools-1.js |
| pickCad | 32073 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32098 | 8 | — | 0480-tools-1.js |
| cadArrived | 32106 | 26 | — | 0480-tools-1.js |
| loadAR | 32133 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32136 | 4 | — | 0480-tools-1.js |
| arApi | 32142 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32149 | 3 | — | 0480-tools-1.js |
| loadTech | 32155 | 4 | — | 0480-tools-1.js |
| jsonOf | 32159 | 1 | — | 0480-tools-1.js |
| techApi | 32160 | 23 | — | 0480-tools-1.js |
| openTech | 32183 | 3 | — | 0480-tools-1.js |
| addToolLine | 32188 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32202 | 1 | — | 0480-tools-1.js |
| itKindOf | 32207 | 15 | — | 0480-tools-1.js |
| itWork | 32222 | 4 | — | 0480-tools-1.js |
| itPreview | 32227 | 8 | — | 0480-tools-1.js |
| itCommit | 32236 | 8 | — | 0480-tools-1.js |
| updateItBand | 32247 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32263 | 3 | — | 0480-tools-1.js |
| useTool | 32266 | 11 | — | 0480-tools-1.js |
| toolRow | 32277 | 5 | — | 0480-tools-1.js |
| openTools | 32282 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32348 | 2 | — | 0480-tools-1.js |
| PV | 32351 | 23 | — | 0480-tools-1.js |
| PHYS | 32376 | 144 | — | 0480-tools-1.js |
| sigDigits | 32521 | 8 | — | 0480-tools-1.js |
| sigRound | 32531 | 13 | — | 0480-tools-1.js |
| unitShow | 32545 | 1 | — | 0480-tools-1.js |
| supNum | 32546 | 1 | — | 0480-tools-1.js |
| unitDim | 32549 | 8 | — | 0480-tools-1.js |
| ownPut | 32559 | 7 | — | 0480-tools-1.js |
| closedExpr | 32569 | 1 | — | 0480-tools-1.js |
| physValue | 32570 | 15 | — | 0480-tools-1.js |
| physParse | 32586 | 6 | — | 0480-tools-1.js |
| physSolve | 32593 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32634 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32831 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32832 | 1 | — | 0480-tools-1.js |
| prRng | 32835 | 5 | — | 0480-tools-1.js |
| prGcd | 32840 | 1 | — | 0480-tools-1.js |
| prQ | 32841 | 1 | — | 0480-tools-1.js |
| prQtext | 32842 | 1 | — | 0480-tools-1.js |
| prPoly | 32845 | 9 | — | 0480-tools-1.js |
| prMake | 32855 | 75 | — | 0480-tools-1.js |
| prSteps | 32931 | 1 | — | 0480-tools-1.js |
| prAsk | 32932 | 6 | — | 0480-tools-1.js |
| prAnswer | 32939 | 8 | — | 0480-tools-1.js |
| prParts | 32948 | 7 | — | 0480-tools-1.js |
| prJudge | 32956 | 23 | — | 0480-tools-1.js |
| prHint | 32980 | 11 | — | 0480-tools-1.js |
| prRedo | 32991 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32992 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32993 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32997 | 2 | — | 0480-tools-1.js |
| prIsIT | 32999 | 1 | — | 0480-tools-1.js |
| prSub | 33000 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33001 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33002 | 76 | — | 0480-tools-1.js |
| prAskIT | 33078 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33104 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33116 | 18 | — | 0480-tools-1.js |
| prHintIT | 33135 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33163 | 32 | — | 0480-tools-1.js |
| itGoName | 33311 | 6 | — | 0490-tools-2.js |
| itGo | 33317 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33322 | 23 | — | 0490-tools-2.js |
| openITIndex | 33345 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33359 | 13 | — | 0490-tools-2.js |
| prPrint | 33372 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33382 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33492 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33576 | 1 | — | 0490-tools-2.js |
| cardOf | 33585 | 1 | — | 0490-tools-2.js |
| levelName | 33586 | 1 | — | 0490-tools-2.js |
| openLearn | 33587 | 30 | — | 0490-tools-2.js |
| cardGraph | 33618 | 34 | — | 0490-tools-2.js |
| cardExample | 33656 | 18 | — | 0490-tools-2.js |
| cardSection | 33674 | 1 | — | 0490-tools-2.js |
| symLearned | 33691 | 1 | — | 0490-tools-2.js |
| symDictInto | 33692 | 26 | — | 0490-tools-2.js |
| symExample | 33722 | 7 | — | 0490-tools-2.js |
| symSlider | 33730 | 25 | — | 0490-tools-2.js |
| openSymCard | 33756 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33783 | 33 | — | 0490-tools-2.js |
| openCard | 33817 | 34 | — | 0490-tools-2.js |
| autoArgs | 33852 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33862 | 27 | — | 0490-tools-2.js |
| keyWhere | 33893 | 8 | — | 0490-tools-2.js |
| howShown | 33901 | 1 | — | 0490-tools-2.js |
| howGo | 33902 | 1 | — | 0490-tools-2.js |
| howRow | 33903 | 9 | — | 0490-tools-2.js |
| cardForLine | 33913 | 24 | — | 0490-tools-2.js |
| cardKeys | 33938 | 1 | — | 0490-tools-2.js |
| cardHow | 33943 | 7 | — | 0490-tools-2.js |
| lsE | 33951 | 1 | — | 0490-tools-2.js |
| lsS | 33952 | 1 | — | 0490-tools-2.js |
| ownText | 33954 | 1 | — | 0490-tools-2.js |
| lessonFill | 33965 | 10 | — | 0490-tools-2.js |
| prHow | 33977 | 1 | — | 0490-tools-2.js |
| unitSheet | 33980 | 10 | — | 0490-tools-2.js |
| newestLine | 33993 | 1 | — | 0490-tools-2.js |
| openToolId | 33994 | 1 | — | 0490-tools-2.js |
| open3dTry | 33995 | 7 | — | 0490-tools-2.js |
| needLine | 34002 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34003 | 36 | — | 0490-tools-2.js |
| openAppCard | 34039 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34058 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34063 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34071 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34083 | 8 | — | 0500-lists.js |
| openLists | 34091 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34101 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34168 | 2 | — | 0510-result-actions.js |
| copyActs | 34170 | 1 | — | 0510-result-actions.js |
| valueSheet | 34171 | 6 | — | 0510-result-actions.js |
| resultSheet | 34185 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34198 | 7 | — | 0510-result-actions.js |
| keepResult | 34212 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34385 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34590 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34630 | 1 | — | 0520-settings.js |
| updateChips | 34631 | 12 | — | 0520-settings.js |
| fitBar | 34649 | 8 | — | 0520-settings.js |
| fitEntry | 34671 | 12 | — | 0520-settings.js |
| fieldInSight | 34684 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34694 | 10 | — | 0520-settings.js |
| precisionSheet | 34705 | 14 | — | 0520-settings.js |
| cycle | 34719 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34745 | 5 | — | 0530-about.js |
| shareApp | 34751 | 6 | — | 0530-about.js |
| sendFeedback | 34759 | 9 | — | 0530-about.js |
| openAbout | 34768 | 51 | — | 0530-about.js |
| loadLicenses | 34820 | 10 | — | 0530-about.js |
| openLicenses | 34830 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34860 | 1 | — | 0540-pro.js |
| proPrompt | 34866 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34903 | 5 | — | 0540-pro.js |
| openTerms | 34911 | 1 | — | 0540-pro.js |
| cautionLine | 34917 | 4 | — | 0540-pro.js |
| joinSentences | 34922 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34927 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34939 | 1 | — | 0540-pro.js |
| PRO_LINE | 34941 | 24 | — | 0540-pro.js |
| PRO_INFO | 34966 | 32 | — | 0540-pro.js |
| proFeatures | 35002 | 7 | — | 0540-pro.js |
| proIco | 35032 | 6 | — | 0540-pro.js |
| freeFeatures | 35039 | 6 | — | 0540-pro.js |
| openPro | 35045 | 7 | — | 0540-pro.js |
| proStrip | 35056 | 18 | — | 0540-pro.js |
| fillPro | 35074 | 78 | — | 0540-pro.js |
| buyPro | 35152 | 4 | — | 0540-pro.js |
| restorePro | 35156 | 5 | — | 0540-pro.js |
| proChanged | 35162 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35178 | 30 | — | 0550-export.js |
| plainNumber | 35213 | 4 | — | 0550-export.js |
| clearHistImport | 35225 | 4 | histImport | 0550-export.js |
| importHistory | 35229 | 6 | histImport | 0550-export.js |
| csvContext | 35250 | 6 | — | 0550-export.js |
| readContext | 35256 | 13 | — | 0550-export.js |
| mapSnapshot | 35269 | 1 | — | 0550-export.js |
| fitFormOk | 35274 | 1 | — | 0550-export.js |
| histArith | 35275 | 1 | — | 0550-export.js |
| histValueOk | 35276 | 1 | — | 0550-export.js |
| saysExact | 35279 | 1 | — | 0550-export.js |
| keptValueOk | 35280 | 1 | — | 0550-export.js |
| histDec | 35288 | 1 | — | 0550-export.js |
| histKindCell | 35296 | 1 | — | 0550-export.js |
| histValueCell | 35303 | 1 | — | 0550-export.js |
| histSolFits | 35306 | 9 | — | 0550-export.js |
| histValueFits | 35318 | 21 | — | 0550-export.js |
| histToolFromFile | 35343 | 15 | — | 0550-export.js |
| exprForm | 35362 | 1 | — | 0550-export.js |
| histKeyExpr | 35363 | 1 | — | 0550-export.js |
| histFromComma | 35365 | 7 | — | 0550-export.js |
| histFromFile | 35376 | 6 | — | 0550-export.js |
| histExprFromFile | 35385 | 4 | — | 0550-export.js |
| histMinute | 35391 | 1 | — | 0550-export.js |
| histFileSame | 35404 | 23 | — | 0550-export.js |
| histAnswerKey | 35430 | 6 | — | 0550-export.js |
| histSameLine | 35439 | 2 | — | 0550-export.js |
| renumberRead | 35445 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35460 | 6 | — | 0550-export.js |
| parseHistoryFile | 35467 | 91 | — | 0550-export.js |
| histCsvKey | 35583 | 1 | — | 0550-export.js |
| readHistoryFile | 35592 | 85 | histPinned | 0550-export.js |
| historyFileText | 35681 | 1 | — | 0550-export.js |
| exportHistory | 35684 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35715 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35720 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35728 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35738 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35744 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35753 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35771 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35801 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35824 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35831 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35866 | 7 | — | 0570-back-pause.js |
| resetKeys | 35877 | 5 | — | 0570-back-pause.js |
| resetSheet | 35882 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35907 | 12 | — | 0570-back-pause.js |
| undoReady | 35921 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35925 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35927 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35930 | 7 | — | 0570-back-pause.js |
| resetAll | 35937 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35967 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35976 | 23 | — | 0570-back-pause.js |
| defsOf | 35999 | 1 | — | 0570-back-pause.js |
| namesGone | 36001 | 10 | — | 0570-back-pause.js |
| putBackLater | 36014 | 7 | — | 0570-back-pause.js |
| lostSheet | 36023 | 10 | — | 0570-back-pause.js |
| resetUndo | 36033 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36094 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36103 | 4 | — | 0570-back-pause.js |
| plainObj | 36107 | 1 | — | 0570-back-pause.js |
| keptInner | 36109 | 1 | — | 0570-back-pause.js |
| nameOk | 36111 | 1 | — | 0570-back-pause.js |
| textOk | 36112 | 1 | — | 0570-back-pause.js |
| defVarOk | 36113 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36114 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36117 | 2 | — | 0570-back-pause.js |
| backupValue | 36120 | 57 | — | 0570-back-pause.js |
| backupCheck | 36180 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36229 | 4 | — | 0570-back-pause.js |
| utf8Size | 36254 | 10 | — | 0570-back-pause.js |
| megabytes | 36264 | 1 | — | 0570-back-pause.js |
| groupedInt | 36265 | 1 | — | 0570-back-pause.js |
| backupOver | 36267 | 35 | — | 0570-back-pause.js |
| backupData | 36303 | 24 | — | 0570-back-pause.js |
| backupExport | 36327 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36364 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36378 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36396 | 13 | — | 0570-back-pause.js |
| backupArrived | 36410 | 7 | — | 0570-back-pause.js |
| backupSheet | 36418 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36448 | 1 | — | 0570-back-pause.js |
| defineEach | 36450 | 13 | — | 0570-back-pause.js |
| backupApply | 36463 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36514 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36515 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36548 | 3 | — | 0580-boot.js |
| activeSkin | 36551 | 1 | — | 0580-boot.js |
| skinFace | 36553 | 6 | — | 0580-boot.js |
| openSettingAt | 36560 | 8 | — | 0580-boot.js |
| openThemes | 36569 | 5 | — | 0580-boot.js |
| closeSkinTip | 36579 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36580 | 21 | skinTip | 0580-boot.js |
| tellBars | 36604 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36614 | 7 | — | 0580-boot.js |
| addKeyHint | 36622 | 4 | — | 0580-boot.js |
| syncKeyHints | 36626 | 6 | — | 0580-boot.js |
| fitKeyHints | 36634 | 13 | — | 0580-boot.js |
| applyTheme | 36648 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36679 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36703 | 20 | — | 0580-boot.js |
| chooseLanguage | 36726 | 5 | — | 0580-boot.js |
| langAutoLabel | 36732 | 5 | — | 0580-boot.js |
| langAutoNote | 36737 | 1 | — | 0580-boot.js |
| setLanguage | 36738 | 25 | — | 0580-boot.js |
| boot | 36787 | 29 | — | 0580-boot.js |
| startupMark | 36821 | 8 | — | 0580-boot.js |
| startEngine | 36829 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
