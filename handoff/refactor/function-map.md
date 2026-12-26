# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,817、ページの関数の一番上の関数 1,773、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24460 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32535 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31546 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25876 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5643 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24204 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33427 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27324 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29352 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14543 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36255 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17906 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26534 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23289 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9563 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20595 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34555 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22282 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21367 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18129 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23081 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11984 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31144 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27696 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18693 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34257 | 146 | tools | 0480-tools-1.js |
| revShells | 17385 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17649 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4977 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15247 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12153 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29589 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11305 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27877 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8679 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27990 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31418 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13295 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38444 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5572 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5572 | 3 | 2 | commit, commitWork |
| skinTip | 38509 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5572 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12642 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13295 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37147 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 45 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3551 | 11 | 1 | startEngine |
| ansNos | 1683 | 10 | 1 | setAnsNos |
| PRO | 1228 | 6 | 1 | proChanged |
| keysFolded | 2387 | 6 | 1 | foldKeys |
| rpnKeys | 2298 | 5 | 1 | buildKeypad |
| dualKeys | 2343 | 5 | 1 | applyDualKeys |
| histTouching | 1866 | 4 | 1 | histTouchEnd |
| digitsSeen | 28777 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36661 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5572 | 2 | 1 | commitWork |
| flashTimer | 5937 | 2 | 1 | flashRecorded |
| iRad | 15653 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 582 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 814 | 1 | — | 0040-settings.js |
| clampText | 815 | 1 | — | 0040-settings.js |
| textFactor | 816 | 1 | — | 0040-settings.js |
| textScale | 817 | 1 | — | 0040-settings.js |
| histScale | 818 | 1 | — | 0040-settings.js |
| wrapMode | 826 | 1 | — | 0040-settings.js |
| wrapChars | 827 | 1 | — | 0040-settings.js |
| applyWrap | 828 | 5 | — | 0040-settings.js |
| applyTextSize | 837 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 853 | 5 | refitT | 0040-settings.js |
| setTextFactor | 860 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 931 | 4 | — | 0050-number-format.js |
| localeFormat | 938 | 11 | — | 0050-number-format.js |
| groupLike | 956 | 14 | — | 0050-number-format.js |
| applyNumFmt | 971 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1003 | 14 | — | 0050-number-format.js |
| isDigit | 1017 | 1 | — | 0050-number-format.js |
| ungroupDots | 1023 | 5 | — | 0050-number-format.js |
| unApart | 1031 | 1 | — | 0050-number-format.js |
| toInternal | 1032 | 12 | — | 0050-number-format.js |
| basedPoint | 1045 | 1 | — | 0050-number-format.js |
| toDisplay | 1050 | 1 | — | 0050-number-format.js |
| answerDisplay | 1052 | 1 | — | 0050-number-format.js |
| withSigns | 1053 | 7 | — | 0050-number-format.js |
| displayed | 1060 | 8 | — | 0050-number-format.js |
| mathSource | 1085 | 13 | — | 0050-number-format.js |
| commaMath | 1099 | 17 | — | 0050-number-format.js |
| decSign | 1117 | 1 | — | 0050-number-format.js |
| digitSpaces | 1129 | 27 | — | 0050-number-format.js |
| groupedRun | 1159 | 11 | — | 0050-number-format.js |
| barsProblem | 1173 | 5 | — | 0050-number-format.js |
| formatProblem | 1179 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1229 | 8 | — | 0060-pro.js |
| proOffered | 1237 | 1 | — | 0060-pro.js |
| hasPro | 1238 | 1 | — | 0060-pro.js |
| proGate | 1309 | 6 | — | 0060-pro.js |
| maxPrecision | 1315 | 1 | — | 0060-pro.js |
| try3dLeft | 1325 | 4 | — | 0060-pro.js |
| can3d | 1329 | 1 | — | 0060-pro.js |
| may3d | 1331 | 1 | — | 0060-pro.js |
| open3dOk | 1333 | 6 | — | 0060-pro.js |
| startTry3d | 1339 | 6 | — | 0060-pro.js |
| endTry3d | 1346 | 7 | — | 0060-pro.js |
| showTry3d | 1353 | 1 | — | 0060-pro.js |
| trycadLeft | 1358 | 1 | — | 0060-pro.js |
| trycadMark | 1362 | 1 | — | 0060-pro.js |
| trycadWasOn | 1363 | 1 | — | 0060-pro.js |
| cadOk | 1364 | 12 | — | 0060-pro.js |
| endTrycad | 1376 | 6 | — | 0060-pro.js |
| left3d | 1384 | 6 | — | 0060-pro.js |
| reviewApi | 1414 | 4 | — | 0060-pro.js |
| reviewRec | 1418 | 1 | — | 0060-pro.js |
| installTime | 1426 | 6 | — | 0060-pro.js |
| reviewWhy | 1433 | 22 | — | 0060-pro.js |
| reviewMoment | 1456 | 6 | — | 0060-pro.js |
| askReview | 1462 | 6 | — | 0060-pro.js |
| reviewNote | 1468 | 1 | — | 0060-pro.js |
| noteUse | 1474 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1479 | 9 | — | 0060-pro.js |
| reviewDone | 1489 | 7 | — | 0060-pro.js |
| decimalsOnly | 1503 | 1 | — | 0060-pro.js |
| optsFor | 1504 | 4 | — | 0060-pro.js |
| addNotes | 1511 | 4 | — | 0060-pro.js |
| exactBeside | 1518 | 4 | — | 0060-pro.js |
| plainerForms | 1522 | 18 | — | 0060-pro.js |
| engineOpts | 1540 | 7 | — | 0060-pro.js |
| timeLimit | 1570 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1588 | 14 | — | 0070-history.js |
| histLineCheck | 1630 | 16 | — | 0070-history.js |
| validAnsNo | 1646 | 1 | — | 0070-history.js |
| histNoOf | 1664 | 1 | — | 0070-history.js |
| numberLines | 1667 | 6 | histNo | 0070-history.js |
| ansSkip | 1682 | 1 | — | 0070-history.js |
| setAnsNos | 1691 | 4 | ansNos | 0070-history.js |
| ansOf | 1697 | 13 | — | 0070-history.js |
| ansFollowHistory | 1712 | 9 | — | 0070-history.js |
| ansOfNow | 1722 | 7 | — | 0070-history.js |
| keepAsAns | 1731 | 15 | — | 0070-history.js |
| ansAgain | 1746 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1769 | 6 | — | 0070-history.js |
| ansNowAt | 1776 | 6 | — | 0070-history.js |
| toAsk | 1797 | 1 | — | 0070-history.js |
| askUses | 1798 | 16 | — | 0070-history.js |
| saveHistoryNow | 1815 | 1 | — | 0070-history.js |
| trimHistory | 1818 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1877 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1883 | 1 | — | 0080-elements-1.js |
| histUser | 1884 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1885 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1911 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1926 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1937 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1959 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1965 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1984 | 1 | — | 0080-elements-1.js |
| pinchApply | 1987 | 9 | — | 0080-elements-1.js |
| freezeLong | 2000 | 9 | — | 0080-elements-1.js |
| thawLong | 2009 | 1 | — | 0080-elements-1.js |
| bindPinch | 2010 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2120 | 1 | — | 0080-elements-1.js |
| makeKey | 2159 | 46 | — | 0080-elements-1.js |
| bindPress | 2208 | 25 | — | 0080-elements-1.js |
| openVarPop | 2236 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2248 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2254 | 1 | — | 0080-elements-1.js |
| symPage | 2258 | 23 | — | 0080-elements-1.js |
| symFields | 2282 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2299 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2345 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2368 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2369 | 12 | — | 0080-elements-1.js |
| foldKeys | 2388 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2404 | 35 | — | 0080-elements-1.js |
| setPage | 2439 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2452 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2465 | 9 | — | 0080-elements-1.js |
| progOn | 2485 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2486 | 4 | — | 0080-elements-1.js |
| progType | 2491 | 7 | — | 0080-elements-1.js |
| progInt | 2499 | 5 | — | 0080-elements-1.js |
| progParts | 2504 | 11 | — | 0080-elements-1.js |
| progBand | 2516 | 10 | progEl | 0080-elements-1.js |
| progSave | 2526 | 1 | — | 0080-elements-1.js |
| rpnClean | 2542 | 10 | — | 0080-elements-1.js |
| rpnItem | 2553 | 8 | — | 0080-elements-1.js |
| rpnLine | 2562 | 1 | — | 0080-elements-1.js |
| rpnFill | 2564 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2571 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2578 | 1 | — | 0080-elements-1.js |
| rpnSave | 2580 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2581 | 1 | — | 0080-elements-1.js |
| rpnKey | 2585 | 7 | — | 0080-elements-1.js |
| rpnArg | 2595 | 14 | — | 0080-elements-1.js |
| rpnWork | 2612 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2622 | 1 | — | 0080-elements-1.js |
| rpnTake | 2623 | 16 | — | 0080-elements-1.js |
| rpnOp | 2639 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2664 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2675 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2686 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2692 | 7 | — | 0080-elements-1.js |
| rpnShown | 2703 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2716 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2745 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2748 | 6 | — | 0080-elements-1.js |
| progRefresh | 2755 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2760 | 37 | — | 0080-elements-1.js |
| offerUndo | 2806 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2811 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2829 | 6 | — | 0080-elements-1.js |
| nfOpts | 2839 | 1 | — | 0080-elements-1.js |
| tgt | 2843 | 1 | — | 0080-elements-1.js |
| boxed | 2843 | 1 | — | 0080-elements-1.js |
| targetChanged | 2846 | 1 | — | 0080-elements-1.js |
| boxSelected | 2848 | 1 | — | 0080-elements-1.js |
| insert | 2851 | 34 | — | 0080-elements-1.js |
| naturalKey | 2890 | 17 | — | 0080-elements-1.js |
| naturalMove | 2909 | 11 | — | 0080-elements-1.js |
| mlOn | 2928 | 1 | — | 0080-elements-1.js |
| mlSetup | 2939 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2970 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2972 | 1 | — | 0080-elements-1.js |
| mlFromField | 2976 | 22 | — | 0080-elements-1.js |
| mlPlain | 2998 | 5 | — | 0080-elements-1.js |
| mlChanged | 3005 | 9 | — | 0080-elements-1.js |
| mlText | 3014 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3015 | 2 | — | 0080-elements-1.js |
| mlWords | 3018 | 5 | — | 0080-elements-1.js |
| mlInsert | 3024 | 14 | — | 0080-elements-1.js |
| mlAction | 3039 | 8 | — | 0080-elements-1.js |
| action | 3047 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3137 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3256 | 14 | — | 0080-elements-1.js |
| autosize | 3270 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3292 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3299 | 15 | — | 0080-elements-1.js |
| revealX | 3314 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3337 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3372 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3373 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3409 | 1 | — | 0086-key-modes.js |
| kmParen | 3411 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3417 | 5 | — | 0086-key-modes.js |
| kmBuild | 3422 | 12 | — | 0086-key-modes.js |
| kmTitle | 3434 | 1 | — | 0086-key-modes.js |
| kmChoose | 3435 | 5 | — | 0086-key-modes.js |
| kmSet | 3440 | 4 | — | 0086-key-modes.js |
| kmSync | 3445 | 22 | — | 0086-key-modes.js |
| kmLeave | 3468 | 1 | — | 0086-key-modes.js |
| focusExpr | 3469 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3483 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3502 | 9 | — | 0090-elements-2.js |
| givenExpr | 3518 | 23 | — | 0090-elements-2.js |
| normalizeField | 3541 | 7 | — | 0090-elements-2.js |
| noteField | 3558 | 9 | — | 0090-elements-2.js |
| stepField | 3567 | 13 | — | 0090-elements-2.js |
| syncTyping | 3582 | 1 | — | 0090-elements-2.js |
| exprChanged | 3583 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3604 | 1 | — | 0090-elements-2.js |
| asRead | 3605 | 1 | — | 0090-elements-2.js |
| treeProblem | 3607 | 23 | — | 0090-elements-2.js |
| isOpen | 3631 | 1 | — | 0090-elements-2.js |
| updateMathView | 3635 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3668 | 9 | — | 0090-elements-2.js |
| mathMarks | 3680 | 9 | — | 0090-elements-2.js |
| naturalSource | 3693 | 8 | — | 0090-elements-2.js |
| revealAt | 3701 | 10 | — | 0090-elements-2.js |
| revealIn | 3712 | 5 | — | 0090-elements-2.js |
| inputNotes | 3762 | 72 | — | 0090-elements-2.js |
| withNotes | 3836 | 10 | — | 0090-elements-2.js |
| previewFor | 3848 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3873 | 9 | — | 0090-elements-2.js |
| previewRefs | 3885 | 9 | — | 0090-elements-2.js |
| runPreview | 3894 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3931 | 16 | — | 0090-elements-2.js |
| resultOf | 3949 | 1 | — | 0090-elements-2.js |
| shownText | 3950 | 6 | — | 0090-elements-2.js |
| displayResult | 3956 | 6 | — | 0090-elements-2.js |
| copyResultText | 3964 | 5 | — | 0090-elements-2.js |
| latexOf | 3972 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4006 | 20 | — | 0090-elements-2.js |
| ungroupText | 4028 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4034 | 4 | — | 0090-elements-2.js |
| resultText | 4038 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4049 | 40 | — | 0090-elements-2.js |
| supText | 4102 | 1 | — | 0090-elements-2.js |
| topApprox | 4104 | 13 | — | 0090-elements-2.js |
| resultLines | 4118 | 7 | — | 0090-elements-2.js |
| hasUnits | 4126 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4132 | 7 | — | 0090-elements-2.js |
| numberNodes | 4142 | 41 | — | 0090-elements-2.js |
| plainInto | 4184 | 14 | — | 0090-elements-2.js |
| groupText | 4204 | 14 | — | 0090-elements-2.js |
| mathWords | 4222 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4286 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4317 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4354 | 7 | — | 0090-elements-2.js |
| showResult | 4361 | 20 | — | 0090-elements-2.js |
| showReply | 4381 | 1 | — | 0090-elements-2.js |
| fitLines | 4384 | 33 | — | 0090-elements-2.js |
| isMathWord | 4420 | 1 | — | 0090-elements-2.js |
| mathResult | 4423 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4634 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4635 | 6 | — | 0090-elements-2.js |
| argName | 4721 | 8 | — | 0090-elements-2.js |
| argNames | 4729 | 1 | — | 0090-elements-2.js |
| kindText | 4730 | 7 | — | 0090-elements-2.js |
| localMessage | 4739 | 16 | — | 0090-elements-2.js |
| sayable | 4763 | 1 | — | 0090-elements-2.js |
| POLE | 4764 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4765 | 1 | — | 0090-elements-2.js |
| typedCall | 4767 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4771 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4782 | 1 | — | 0100-giac-1.js |
| casKind | 4786 | 4 | — | 0100-giac-1.js |
| lateReply | 4790 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4792 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4805 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4806 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4816 | 7 | — | 0100-giac-1.js |
| casHint | 4824 | 13 | — | 0100-giac-1.js |
| casLoad | 4840 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4844 | 9 | — | 0100-giac-1.js |
| casFailText | 4855 | 1 | — | 0100-giac-1.js |
| casPlain | 4862 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4863 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4868 | 6 | — | 0100-giac-1.js |
| casChecks | 4877 | 1 | — | 0100-giac-1.js |
| casSame | 4878 | 1 | — | 0100-giac-1.js |
| casClose | 4878 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4879 | 1 | — | 0100-giac-1.js |
| casCheck | 4879 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4886 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4916 | 21 | — | 0100-giac-1.js |
| casAngled | 4942 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4948 | 16 | — | 0100-giac-1.js |
| casSigned | 4967 | 9 | — | 0100-giac-1.js |
| casTry | 4977 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5125 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5148 | 64 | — | 0100-giac-1.js |
| whyNone | 5213 | 6 | — | 0100-giac-1.js |
| topArgs | 5220 | 10 | — | 0100-giac-1.js |
| orderNote | 5232 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5235 | 1 | — | 0100-giac-1.js |
| engineForm | 5236 | 1 | — | 0100-giac-1.js |
| exactAgain | 5247 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5258 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5296 | 15 | — | 0100-giac-1.js |
| quantityName | 5311 | 1 | — | 0100-giac-1.js |
| dimText | 5313 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5325 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5335 | 11 | — | 0100-giac-1.js |
| targetOf | 5346 | 13 | — | 0100-giac-1.js |
| dimSum | 5360 | 1 | — | 0100-giac-1.js |
| powersOf | 5361 | 1 | — | 0100-giac-1.js |
| sourceOf | 5363 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5382 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5383 | 1 | — | 0100-giac-1.js |
| otherKind | 5384 | 1 | — | 0100-giac-1.js |
| nearKind | 5387 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5425 | 25 | — | 0100-giac-1.js |
| showPreview | 5458 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5470 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5471 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5472 | 36 | — | 0100-giac-1.js |
| inchHint | 5511 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5525 | 1 | — | 0100-giac-1.js |
| symbolNote | 5528 | 21 | — | 0100-giac-1.js |
| inNote | 5550 | 4 | — | 0100-giac-1.js |
| inchNote | 5554 | 10 | — | 0100-giac-1.js |
| cutMessage | 5565 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5587 | 1 | — | 0100-giac-1.js |
| fieldStep | 5588 | 1 | — | 0100-giac-1.js |
| later | 5589 | 1 | — | 0100-giac-1.js |
| waits | 5590 | 1 | — | 0100-giac-1.js |
| commit | 5611 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5630 | 7 | — | 0100-giac-1.js |
| exactCame | 5640 | 3 | — | 0100-giac-1.js |
| commitWork | 5643 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5929 | 1 | — | 0100-giac-1.js |
| keptStale | 5930 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5934 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5938 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5948 | 12 | — | 0100-giac-1.js |
| keepLine | 5960 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6001 | 20 | — | 0100-giac-1.js |
| releaseKept | 6023 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6055 | 1 | — | 0100-giac-1.js |
| keptCut | 6062 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6113 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6138 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6166 | 16 | — | 0100-giac-1.js |
| definitionMade | 6182 | 27 | — | 0100-giac-1.js |
| setInput | 6209 | 12 | — | 0100-giac-1.js |
| hasAns | 6227 | 1 | — | 0110-giac-2.js |
| ansResolved | 6228 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6249 | 7 | — | 0110-giac-2.js |
| announce | 6281 | 7 | — | 0110-giac-2.js |
| formBoxes | 6314 | 1 | — | 0110-giac-2.js |
| cfRow | 6316 | 1 | — | 0110-giac-2.js |
| cfCol | 6317 | 1 | — | 0110-giac-2.js |
| cfOp | 6318 | 1 | — | 0110-giac-2.js |
| cfBig | 6319 | 1 | — | 0110-giac-2.js |
| cfT | 6320 | 1 | — | 0110-giac-2.js |
| cfLbl | 6321 | 1 | — | 0110-giac-2.js |
| textWidth | 6421 | 1 | — | 0110-giac-2.js |
| cfTeX | 6423 | 1 | — | 0110-giac-2.js |
| renderTeX | 6424 | 4 | — | 0110-giac-2.js |
| scanBox | 6432 | 11 | — | 0110-giac-2.js |
| boxText | 6444 | 5 | — | 0110-giac-2.js |
| asUnknown | 6452 | 5 | — | 0110-giac-2.js |
| formUnknown | 6460 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6462 | 9 | — | 0110-giac-2.js |
| formVar | 6472 | 5 | — | 0110-giac-2.js |
| formValue | 6477 | 10 | — | 0110-giac-2.js |
| eqNames | 6488 | 4 | — | 0110-giac-2.js |
| countEq | 6492 | 1 | — | 0110-giac-2.js |
| formProblems | 6494 | 36 | — | 0110-giac-2.js |
| formMissing | 6531 | 9 | — | 0110-giac-2.js |
| openForm | 6541 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6664 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6726 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6750 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6800 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6804 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6839 | 7 | — | 0110-giac-2.js |
| showCellPos | 6846 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6851 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6880 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6890 | 1 | — | 0110-giac-2.js |
| buildEquations | 6891 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6925 | 2 | — | 0110-giac-2.js |
| removeEquation | 6927 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6938 | 6 | — | 0110-giac-2.js |
| eqSide | 6945 | 5 | — | 0110-giac-2.js |
| solveExpr | 6950 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6964 | 4 | — | 0110-giac-2.js |
| closeForm | 6968 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6980 | 4 | — | 0110-giac-2.js |
| focusBox | 6987 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6996 | 11 | — | 0110-giac-2.js |
| formEnter | 7010 | 17 | — | 0110-giac-2.js |
| formChanged | 7027 | 68 | — | 0110-giac-2.js |
| revealResult | 7099 | 14 | — | 0110-giac-2.js |
| formInsert | 7114 | 17 | — | 0110-giac-2.js |
| formCalculate | 7131 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7164 | 8 | — | 0110-giac-2.js |
| formRestore | 7172 | 8 | — | 0110-giac-2.js |
| formRemember | 7181 | 19 | — | 0110-giac-2.js |
| keepDraft | 7203 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7208 | 5 | — | 0110-giac-2.js |
| formStep | 7214 | 14 | — | 0110-giac-2.js |
| formClear | 7228 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7239 | 23 | — | 0110-giac-2.js |
| matrixCells | 7263 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7273 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7286 | 8 | — | 0110-giac-2.js |
| tableIn | 7303 | 18 | — | 0110-giac-2.js |
| splitRow | 7321 | 1 | — | 0110-giac-2.js |
| pasteValue | 7328 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7336 | 10 | — | 0110-giac-2.js |
| pastedValues | 7347 | 7 | — | 0110-giac-2.js |
| pastedCells | 7355 | 8 | — | 0110-giac-2.js |
| pasteText | 7365 | 6 | — | 0110-giac-2.js |
| clipApi | 7374 | 1 | — | 0110-giac-2.js |
| clipShow | 7377 | 4 | — | 0110-giac-2.js |
| clipLook | 7381 | 8 | — | 0110-giac-2.js |
| clipPaste | 7389 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7402 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7471 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7480 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7509 | 27 | — | 0110-giac-2.js |
| parseBlock | 7537 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7551 | 21 | — | 0110-giac-2.js |
| formPaste | 7572 | 28 | — | 0110-giac-2.js |
| splitTop | 7602 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7613 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7656 | 9 | — | 0110-giac-2.js |
| hasX | 7671 | 1 | — | 0110-giac-2.js |
| r6 | 7672 | 1 | — | 0110-giac-2.js |
| eqVars | 7673 | 4 | — | 0110-giac-2.js |
| formGraphable | 7677 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7697 | 12 | — | 0110-giac-2.js |
| around | 7709 | 1 | — | 0110-giac-2.js |
| pairText | 7710 | 1 | — | 0110-giac-2.js |
| formGraph | 7711 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7795 | 11 | — | 0120-giac-3.js |
| plotSystem | 7807 | 15 | — | 0120-giac-3.js |
| matrixRows | 7833 | 15 | — | 0120-giac-3.js |
| graphRoute | 7848 | 39 | — | 0120-giac-3.js |
| graphOf | 7887 | 23 | — | 0120-giac-3.js |
| graphLabel | 7911 | 2 | — | 0120-giac-3.js |
| plottable | 7918 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7927 | 1 | — | 0120-giac-3.js |
| beforeClose | 7929 | 4 | — | 0120-giac-3.js |
| selectBox | 7935 | 17 | — | 0120-giac-3.js |
| firstPart | 7954 | 1 | — | 0120-giac-3.js |
| referenceParts | 7968 | 1 | — | 0120-giac-3.js |
| referenceText | 7969 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7970 | 1 | — | 0120-giac-3.js |
| lineRefs | 7972 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7973 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8000 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8022 | 1 | — | 0120-giac-3.js |
| refsPut | 8024 | 22 | — | 0120-giac-3.js |
| putAns | 8050 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8061 | 1 | — | 0120-giac-3.js |
| isOwnName | 8072 | 1 | — | 0120-giac-3.js |
| ansApart | 8073 | 1 | — | 0120-giac-3.js |
| ansFixed | 8074 | 12 | — | 0120-giac-3.js |
| ansNot | 8086 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8100 | 1 | — | 0120-giac-3.js |
| hasConstant | 8133 | 4 | — | 0120-giac-3.js |
| rowValue | 8138 | 9 | — | 0120-giac-3.js |
| insertText | 8151 | 1 | — | 0120-giac-3.js |
| wrapValue | 8152 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8155 | 7 | — | 0120-giac-3.js |
| roundHowText | 8163 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8169 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8175 | 1 | — | 0120-giac-3.js |
| sureZeros | 8180 | 5 | — | 0120-giac-3.js |
| farFrom | 8186 | 8 | — | 0120-giac-3.js |
| halfUlp | 8195 | 1 | — | 0120-giac-3.js |
| keptValue | 8203 | 10 | — | 0120-giac-3.js |
| applyUnc | 8215 | 1 | — | 0120-giac-3.js |
| settlePM | 8220 | 1 | — | 0120-giac-3.js |
| settleUnc | 8225 | 23 | — | 0120-giac-3.js |
| pmRight | 8265 | 1 | — | 0120-giac-3.js |
| lossKind | 8266 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8281 | 1 | — | 0120-giac-3.js |
| lossFound | 8285 | 18 | — | 0120-giac-3.js |
| settleLoss | 8305 | 35 | — | 0120-giac-3.js |
| lossPreview | 8342 | 6 | — | 0120-giac-3.js |
| decParts | 8350 | 1 | — | 0120-giac-3.js |
| sigDigits | 8352 | 1 | — | 0120-giac-3.js |
| roundSig | 8354 | 1 | — | 0120-giac-3.js |
| decAgree | 8356 | 1 | — | 0120-giac-3.js |
| curPrecision | 8358 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8362 | 1 | — | 0120-giac-3.js |
| ansBack | 8378 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8396 | 1 | — | 0120-giac-3.js |
| bigGet | 8402 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8405 | 1 | — | 0120-giac-3.js |
| bigTried | 8406 | 1 | — | 0120-giac-3.js |
| hpGet | 8407 | 1 | — | 0120-giac-3.js |
| selUnc | 8411 | 5 | — | 0120-giac-3.js |
| lineUsable | 8417 | 1 | — | 0120-giac-3.js |
| refApprox | 8419 | 7 | — | 0120-giac-3.js |
| refineRefs | 8430 | 36 | — | 0120-giac-3.js |
| askExact | 8474 | 6 | — | 0120-giac-3.js |
| askValue | 8480 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8489 | 12 | — | 0120-giac-3.js |
| knowSure | 8503 | 26 | — | 0120-giac-3.js |
| sureRefs | 8530 | 6 | — | 0120-giac-3.js |
| lineAgain | 8541 | 1 | — | 0120-giac-3.js |
| ungrouped | 8542 | 1 | — | 0120-giac-3.js |
| bigExact | 8543 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8584 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8596 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8602 | 4 | — | 0120-giac-3.js |
| insertResult | 8607 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8646 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8655 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8657 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8663 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8664 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8672 | 1 | — | 0120-giac-3.js |
| renderHistory | 8680 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8719 | 4 | — | 0120-giac-3.js |
| drawOlder | 8723 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8738 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8742 | 12 | — | 0120-giac-3.js |
| historyItem | 8755 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8818 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8844 | 16 | — | 0120-giac-3.js |
| oneItems | 8867 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8868 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8869 | 11 | — | 0120-giac-3.js |
| oneLines | 8880 | 14 | — | 0120-giac-3.js |
| edgeFade | 8896 | 6 | — | 0120-giac-3.js |
| fadeSel | 8906 | 1 | — | 0120-giac-3.js |
| fadesIn | 8907 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8920 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8932 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8963 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9015 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9016 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9024 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9059 | 1 | — | 0120-giac-3.js |
| historyMenu | 9060 | 93 | — | 0120-giac-3.js |
| functionOfX | 9156 | 8 | — | 0120-giac-3.js |
| outerParens | 9165 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9184 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9243 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9253 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9263 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9276 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9281 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9293 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9295 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9308 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9311 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9331 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9337 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9338 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9345 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9375 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9376 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9380 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9398 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9516 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9563 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9754 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9816 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9851 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9872 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10986 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11000 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11003 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11009 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11010 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11027 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11031 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11032 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11044 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11054 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11116 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11156 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11289 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11331 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11338 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11339 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11351 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11352 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11353 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11354 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11360 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11386 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11397 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11411 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11479 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11521 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11530 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11539 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11548 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11558 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11574 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11582 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11588 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11604 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11609 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11621 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11622 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11624 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11627 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11633 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11646 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11647 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11649 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11656 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11674 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11685 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11690 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11704 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11720 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11727 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11735 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11736 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11785 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11787 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11834 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11852 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11860 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11881 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11882 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11895 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11911 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11945 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11959 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11966 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11967 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11979 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11984 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12145 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12155 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12173 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12182 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12203 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12209 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12230 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12236 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12246 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12261 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12293 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12298 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12337 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12367 | 4 | — | 0150-a-line-of-the.js |
| layers | 12371 | 17 | — | 0150-a-line-of-the.js |
| panel | 12390 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12435 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12510 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12518 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12535 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12586 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12616 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12643 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12648 | 14 | — | 0160-examples.js |
| runStarter | 12662 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12672 | 1 | — | 0160-examples.js |
| useExample | 12814 | 4 | — | 0160-examples.js |
| openExamples | 12818 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12854 | 8 | — | 0170-catalogs.js |
| readCatalog | 12862 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12916 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12924 | 7 | — | 0170-catalogs.js |
| catName | 12972 | 1 | — | 0170-catalogs.js |
| openCatalog | 13134 | 68 | — | 0170-catalogs.js |
| localName | 13207 | 8 | — | 0170-catalogs.js |
| catalogRow | 13215 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13255 | 6 | — | 0170-catalogs.js |
| argSep | 13263 | 1 | — | 0170-catalogs.js |
| syntaxText | 13264 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13275 | 4 | — | 0170-catalogs.js |
| useItem | 13279 | 5 | — | 0170-catalogs.js |
| unitText | 13322 | 5 | — | 0170-catalogs.js |
| loadSugData | 13327 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13334 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13362 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13378 | 15 | — | 0170-catalogs.js |
| unitsIn | 13395 | 14 | — | 0170-catalogs.js |
| unitNote | 13409 | 1 | — | 0170-catalogs.js |
| conversionChips | 13437 | 13 | — | 0170-catalogs.js |
| nameChips | 13452 | 40 | — | 0170-catalogs.js |
| unitCategory | 13493 | 4 | — | 0170-catalogs.js |
| showSuggest | 13497 | 11 | — | 0170-catalogs.js |
| applySuggest | 13509 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13536 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13578 | 62 | — | 0170-catalogs.js |
| argContext | 13646 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13664 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13701 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13733 | 1 | — | 0180-plot.js |
| topParts | 13735 | 12 | — | 0180-plot.js |
| topEquals | 13748 | 9 | — | 0180-plot.js |
| polarText | 13758 | 1 | — | 0180-plot.js |
| lineItems | 13760 | 28 | — | 0180-plot.js |
| equal2dKey | 13792 | 1 | — | 0180-plot.js |
| equal2dFor | 13793 | 9 | — | 0180-plot.js |
| plotItems | 13802 | 7 | — | 0180-plot.js |
| itemDefines | 13812 | 1 | — | 0180-plot.js |
| boxKind | 13827 | 1 | — | 0180-plot.js |
| tRange | 13829 | 1 | — | 0180-plot.js |
| sampleCurve | 13831 | 28 | — | 0180-plot.js |
| marchCells | 13861 | 48 | — | 0180-plot.js |
| gridAxis | 13909 | 1 | — | 0180-plot.js |
| computeImplicit | 13911 | 50 | — | 0180-plot.js |
| implicitWindow | 13962 | 8 | — | 0180-plot.js |
| shownExpr | 13973 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13985 | 1 | — | 0190-sliders.js |
| fkLetters | 13988 | 4 | — | 0190-sliders.js |
| sliderLetters | 13992 | 10 | — | 0190-sliders.js |
| withSliders | 14003 | 4 | — | 0190-sliders.js |
| sliderOf | 14010 | 9 | — | 0190-sliders.js |
| sliderSet | 14019 | 5 | — | 0190-sliders.js |
| sliderValues | 14024 | 5 | — | 0190-sliders.js |
| sliderShown | 14029 | 1 | — | 0190-sliders.js |
| sliderBox | 14032 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14160 | 22 | — | 0190-sliders.js |
| sliderGif | 14184 | 39 | — | 0190-sliders.js |
| frameWithBand | 14224 | 12 | — | 0190-sliders.js |
| closedCurve | 14238 | 6 | — | 0190-sliders.js |
| selfCrossings | 14250 | 35 | — | 0190-sliders.js |
| crossesItself | 14285 | 40 | — | 0190-sliders.js |
| polarCover | 14334 | 42 | — | 0190-sliders.js |
| overlapShare | 14376 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14416 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14447 | 1 | — | 0190-sliders.js |
| curveValue | 14448 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14469 | 23 | — | 0190-sliders.js |
| computeCurves | 14492 | 12 | — | 0190-sliders.js |
| curvesBox | 14505 | 8 | — | 0190-sliders.js |
| drawCurves | 14513 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14533 | 10 | — | 0190-sliders.js |
| openPlot | 14543 | 213 | — | 0190-sliders.js |
| openPlotWith | 14764 | 30 | — | 0190-sliders.js |
| askEngine | 14799 | 4 | — | 0190-sliders.js |
| askNumber | 14808 | 4 | — | 0190-sliders.js |
| askText | 14814 | 1 | — | 0190-sliders.js |
| withoutC | 14818 | 8 | — | 0190-sliders.js |
| applyPending | 14827 | 45 | — | 0190-sliders.js |
| compute | 14872 | 98 | — | 0190-sliders.js |
| autoView | 14970 | 50 | — | 0190-sliders.js |
| ctlRoom | 15021 | 4 | — | 0190-sliders.js |
| withoutRoom | 15026 | 5 | — | 0190-sliders.js |
| gifRoom | 15032 | 5 | — | 0190-sliders.js |
| niceStep | 15037 | 6 | — | 0190-sliders.js |
| fmt | 15044 | 7 | — | 0190-sliders.js |
| gridValues | 15053 | 8 | — | 0190-sliders.js |
| viewOk | 15062 | 4 | — | 0190-sliders.js |
| draw | 15066 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15177 | 27 | — | 0190-sliders.js |
| shortValue | 15206 | 10 | — | 0190-sliders.js |
| zoom | 15216 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15247 | 134 | — | 0190-sliders.js |
| showPoint | 15381 | 22 | — | 0190-sliders.js |
| setItems | 15404 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15436 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15484 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15485 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15490 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15506 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15510 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15511 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15526 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15555 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15565 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15590 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15651 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15657 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15659 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15663 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15674 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15685 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15695 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15721 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15739 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15763 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15775 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15789 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15797 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15817 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15840 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15848 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15850 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15864 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15890 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15892 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15898 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15913 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15921 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15923 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15943 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15966 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15972 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15979 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16001 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16032 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16038 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16048 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16080 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16100 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16102 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16112 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16130 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16138 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16145 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16162 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16174 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16187 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16189 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16194 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16200 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16201 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16203 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16204 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16211 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16221 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16229 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16281 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16286 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16294 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16309 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16341 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16410 | 65 | — | 0230-area.js |
| syncAreaBox | 16476 | 8 | — | 0230-area.js |
| setAreaOpen | 16486 | 11 | — | 0230-area.js |
| revToggled | 16499 | 11 | — | 0230-area.js |
| revFailed | 16518 | 6 | — | 0230-area.js |
| revLit | 16524 | 1 | — | 0230-area.js |
| revTo3d | 16525 | 25 | — | 0230-area.js |
| revHint | 16552 | 13 | — | 0230-area.js |
| revReady | 16567 | 7 | — | 0230-area.js |
| buildShapes | 16578 | 27 | — | 0230-area.js |
| buildShapes2d | 16605 | 1 | — | 0230-area.js |
| drawShape2d | 16608 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16620 | 23 | — | 0230-area.js |
| areaG | 16643 | 1 | — | 0230-area.js |
| areaTyped | 16647 | 1 | — | 0230-area.js |
| areaPairChanged | 16648 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16720 | 16 | — | 0230-area.js |
| findCrossings | 16740 | 44 | — | 0230-area.js |
| crossingsOver | 16787 | 12 | — | 0230-area.js |
| niceNumber | 16801 | 14 | — | 0230-area.js |
| short | 16815 | 1 | — | 0230-area.js |
| splitRoots | 16817 | 8 | — | 0230-area.js |
| computeArea | 16828 | 12 | — | 0230-area.js |
| areaNotDrawn | 16841 | 10 | — | 0230-area.js |
| areaKey | 16852 | 4 | — | 0230-area.js |
| showAreaMode | 16856 | 7 | — | 0230-area.js |
| setAreaMode | 16863 | 11 | — | 0230-area.js |
| revealArea | 16875 | 9 | — | 0230-area.js |
| computeAreaOnly | 16885 | 95 | — | 0230-area.js |
| seriesY | 16982 | 11 | — | 0230-area.js |
| drawArea | 16993 | 88 | — | 0230-area.js |
| fmtK | 17082 | 5 | — | 0230-area.js |
| revState | 17088 | 4 | — | 0230-area.js |
| revUndoable | 17092 | 12 | — | 0230-area.js |
| revRestore | 17104 | 7 | — | 0230-area.js |
| revOpen | 17112 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17131 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17132 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17134 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17139 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17151 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17154 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17167 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17182 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17231 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17238 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17245 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17256 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17279 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17300 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17314 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17324 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17328 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17383 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17385 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17531 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17558 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17649 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17795 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17827 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17840 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17856 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17857 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17859 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17871 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17884 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17891 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17895 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17906 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18112 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18129 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18295 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18313 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18316 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18340 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18360 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18367 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18392 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18405 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18471 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18584 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18619 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18632 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18662 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18684 | 1 | — | 0260-volume.js |
| shapeTo3d | 18686 | 7 | — | 0260-volume.js |
| buildVolume3d | 18693 | 146 | — | 0260-volume.js |
| volumeAuto | 18841 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18853 | 7 | — | 0260-volume.js |
| drawSphere | 18862 | 26 | — | 0260-volume.js |
| clearVolume | 18889 | 8 | — | 0260-volume.js |
| setVolumeShade | 18899 | 15 | — | 0260-volume.js |
| solidNow | 18922 | 7 | — | 0260-volume.js |
| showSolidValues | 18929 | 17 | — | 0260-volume.js |
| solidRefresh | 18947 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18952 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18959 | 30 | — | 0260-volume.js |
| volumeSetup | 18990 | 10 | — | 0260-volume.js |
| realRegion | 19010 | 10 | — | 0260-volume.js |
| findRealRegion | 19020 | 58 | — | 0260-volume.js |
| signChanges | 19079 | 9 | — | 0260-volume.js |
| polar | 19088 | 1 | — | 0260-volume.js |
| regionExpr | 19091 | 6 | — | 0260-volume.js |
| regionNumeric | 19099 | 10 | — | 0260-volume.js |
| regionDigits | 19110 | 1 | — | 0260-volume.js |
| regionExact | 19116 | 1 | — | 0260-volume.js |
| regionIntegral | 19119 | 8 | — | 0260-volume.js |
| aboutValue | 19128 | 1 | — | 0260-volume.js |
| computeVolume | 19131 | 32 | — | 0260-volume.js |
| encOffer | 19166 | 9 | — | 0260-volume.js |
| computeSurface | 19177 | 71 | — | 0260-volume.js |
| encD | 19271 | 1 | — | 0260-volume.js |
| encGrid | 19273 | 5 | — | 0260-volume.js |
| encParts | 19279 | 22 | — | 0260-volume.js |
| encEdge | 19303 | 14 | — | 0260-volume.js |
| nearSimples | 19318 | 12 | — | 0260-volume.js |
| nearSimple | 19330 | 1 | — | 0260-volume.js |
| shiftSq | 19332 | 1 | — | 0260-volume.js |
| encValues | 19334 | 1 | — | 0260-volume.js |
| encRound | 19336 | 39 | — | 0260-volume.js |
| encRect | 19377 | 33 | — | 0260-volume.js |
| encSum | 19412 | 28 | — | 0260-volume.js |
| encNumeric | 19442 | 6 | — | 0260-volume.js |
| encText | 19449 | 12 | — | 0260-volume.js |
| encExpr | 19463 | 13 | — | 0260-volume.js |
| encIntegral | 19478 | 20 | — | 0260-volume.js |
| encRegion | 19501 | 34 | — | 0260-volume.js |
| computeEnclosed | 19536 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19626 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19627 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19640 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19652 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19673 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19675 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19775 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19848 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19865 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19865 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19867 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19875 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19890 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19898 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19904 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19939 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19949 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19961 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20045 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20051 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20060 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20139 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20141 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20150 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20175 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20206 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20272 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20292 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20305 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20316 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20317 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20323 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20381 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20382 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20382 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20383 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20384 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20385 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20386 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20423 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20437 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20438 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20444 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20468 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20477 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20512 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20519 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20522 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20529 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20547 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20554 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20582 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20589 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20594 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20595 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20785 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20798 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20848 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20856 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20872 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20906 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20924 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20925 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20932 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20938 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20950 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20955 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20970 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20989 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21010 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21060 | 10 | — | 0290-3d-plot-1.js |
| labText | 21071 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21074 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21075 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21086 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21101 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21106 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21125 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21140 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21169 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21171 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21173 | 1 | — | 0290-3d-plot-1.js |
| digits | 21175 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21185 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21189 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21196 | 29 | — | 0290-3d-plot-1.js |
| digText | 21226 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21235 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21237 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21239 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21243 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21255 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21335 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21344 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21360 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21367 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21540 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21567 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21596 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21617 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21629 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21642 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21655 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21713 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21716 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21745 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21823 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21854 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21895 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21940 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21947 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21953 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21962 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21967 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21973 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21974 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21975 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21979 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21980 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21981 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21989 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22041 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22065 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22122 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22152 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22185 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22209 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22216 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22275 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22282 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22493 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22512 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22555 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22558 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22559 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22561 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22565 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22571 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22686 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22735 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22755 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22890 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22903 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22960 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23081 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23246 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23289 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23490 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23511 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23513 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23524 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23543 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23574 | 1 | — | 0310-3d-plot-3.js |
| pp | 23576 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23579 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23586 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23596 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23603 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23641 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23681 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23689 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23696 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23726 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23728 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23735 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23752 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23766 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23841 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23956 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24026 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24055 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24108 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24133 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24192 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24204 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24456 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24460 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25247 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25260 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25281 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25312 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25532 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25533 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25535 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25544 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25545 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25547 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25550 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25551 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25557 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25568 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25569 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25582 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25615 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25629 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25649 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25672 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25696 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25716 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25733 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25738 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25744 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25758 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25759 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25776 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25802 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25813 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25837 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25850 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25876 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26419 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26425 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26427 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26446 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26504 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26508 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26514 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26522 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26534 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26739 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26801 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26804 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26807 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26808 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26809 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26835 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26842 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26854 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26863 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26883 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26906 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26912 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26916 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26935 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26973 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27017 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27051 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27053 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27054 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27060 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27062 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27074 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27087 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27099 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27110 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27129 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27142 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27164 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27171 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27183 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27188 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27233 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27261 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27276 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27324 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27547 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27572 | 14 | — | 0380-user-definitions.js |
| noteNames | 27587 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27606 | 8 | — | 0380-user-definitions.js |
| noArgument | 27615 | 1 | — | 0380-user-definitions.js |
| savedForm | 27617 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27622 | 30 | — | 0380-user-definitions.js |
| renameDef | 27656 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27667 | 5 | — | 0380-user-definitions.js |
| defsNow | 27673 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27679 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27695 | 1 | — | 0380-user-definitions.js |
| openDefs | 27696 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27851 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27859 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27878 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27906 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27916 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27917 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27926 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27937 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27947 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27991 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28012 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28024 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28037 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28050 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28051 | 28 | — | 0400-history-search-selection.js |
| selKey | 28084 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28085 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28109 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28134 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28142 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28171 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28179 | 12 | — | 0400-history-search-selection.js |
| selMore | 28191 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28264 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28269 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28281 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28282 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28298 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28307 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28337 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28351 | 7 | — | 0410-memory-keys.js |
| showMemory | 28358 | 10 | — | 0410-memory-keys.js |
| memOp | 28374 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28393 | 1 | — | 0410-memory-keys.js |
| memRecall | 28402 | 3 | — | 0410-memory-keys.js |
| memAdd | 28407 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28477 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28483 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28500 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28505 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28522 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28532 | 5 | — | 0420-what-is-new.js |
| CARDS | 28539 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28547 | 5 | — | 0420-what-is-new.js |
| closeNews | 28554 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28555 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28599 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28622 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28623 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28626 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28637 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28639 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28668 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28678 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28683 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28692 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28742 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28744 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28760 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28769 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28778 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28786 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28788 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28806 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28828 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28846 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28855 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28872 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28875 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28881 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28890 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28900 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28911 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28936 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28940 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28947 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28968 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28969 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28983 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28989 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28995 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29010 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29114 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29121 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29149 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29155 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29164 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29171 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29178 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29180 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29186 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29191 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29196 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29197 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29198 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29207 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29212 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29223 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29230 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29254 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29257 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29274 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29305 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29312 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29315 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29318 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29322 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29333 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29352 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29574 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29592 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29594 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29602 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29606 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29613 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29622 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29629 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29636 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29664 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29665 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29669 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29681 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29695 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29757 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29790 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29877 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29890 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29927 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29929 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29931 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29934 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29941 | 1 | — | 0440-everyday-calculations.js |
| grown | 29944 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29946 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30025 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30027 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30066 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30073 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30075 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30076 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30078 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30078 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30080 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30082 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30085 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30089 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30089 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30091 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30092 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30093 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30095 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30097 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30110 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30114 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30115 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30119 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30178 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30188 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30198 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30296 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30370 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30419 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30496 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30540 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30550 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30610 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30617 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30619 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30640 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30641 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30643 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30646 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30647 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30693 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30712 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30718 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30724 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30771 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30787 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30789 | 5 | — | 0460-statistics-1.js |
| statNum | 30795 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30810 | 5 | — | 0460-statistics-1.js |
| statVal | 30819 | 4 | — | 0460-statistics-1.js |
| statPlain | 30831 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30842 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30854 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30866 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30879 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30886 | 4 | — | 0460-statistics-1.js |
| statMedian | 30896 | 1 | — | 0460-statistics-1.js |
| statSum | 30900 | 5 | — | 0460-statistics-1.js |
| statOne | 30906 | 17 | — | 0460-statistics-1.js |
| allSame | 30926 | 1 | — | 0460-statistics-1.js |
| statLine | 30929 | 17 | — | 0460-statistics-1.js |
| statR2 | 30948 | 10 | — | 0460-statistics-1.js |
| statModels | 30959 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31076 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31090 | 1 | — | 0460-statistics-1.js |
| notePut | 31091 | 1 | — | 0460-statistics-1.js |
| noteSum | 31092 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31093 | 21 | — | 0460-statistics-1.js |
| slipKey | 31142 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31144 | 155 | — | 0460-statistics-1.js |
| importDecode | 31314 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31332 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31353 | 7 | — | 0460-statistics-1.js |
| importParse | 31361 | 33 | — | 0460-statistics-1.js |
| importFailText | 31394 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31405 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31420 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31496 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31520 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31526 | 2 | — | 0460-statistics-1.js |
| noteWord | 31530 | 1 | — | 0460-statistics-1.js |
| noteUses | 31532 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31546 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32240 | 9 | — | 0470-statistics-2.js |
| DISTS | 32250 | 7 | — | 0470-statistics-2.js |
| distCheck | 32259 | 7 | — | 0470-statistics-2.js |
| distPdf | 32267 | 14 | — | 0470-statistics-2.js |
| distMoments | 32302 | 7 | — | 0470-statistics-2.js |
| distRange | 32309 | 8 | — | 0470-statistics-2.js |
| distExpr | 32323 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32340 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32383 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32411 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32427 | 8 | — | 0470-statistics-2.js |
| tickNum | 32435 | 1 | — | 0470-statistics-2.js |
| binStep | 32439 | 10 | — | 0470-statistics-2.js |
| statPoly | 32450 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32471 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32473 | 1 | — | 0470-statistics-2.js |
| statsNow | 32479 | 1 | — | 0470-statistics-2.js |
| statsWith | 32486 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32498 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32521 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32535 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33285 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33289 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33290 | 1 | — | 0470-statistics-2.js |
| unitKind | 33301 | 1 | — | 0470-statistics-2.js |
| convUnits | 33304 | 1 | — | 0470-statistics-2.js |
| unitShort | 33306 | 1 | — | 0470-statistics-2.js |
| unitName | 33308 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33310 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33311 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33313 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33315 | 4 | — | 0470-statistics-2.js |
| plainText | 33325 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33327 | 6 | — | 0470-statistics-2.js |
| currencySign | 33334 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33339 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33341 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33344 | 1 | — | 0470-statistics-2.js |
| unitParts | 33346 | 12 | — | 0470-statistics-2.js |
| unitFind | 33359 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33373 | 33 | — | 0470-statistics-2.js |
| openConverter | 33408 | 5 | — | 0470-statistics-2.js |
| convertPane | 33420 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33427 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33880 | 1 | — | 0480-tools-1.js |
| toolMatches | 33881 | 6 | — | 0480-tools-1.js |
| toolTexts | 33892 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33905 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33914 | 4 | — | 0480-tools-1.js |
| toolMoment | 33923 | 1 | — | 0480-tools-1.js |
| toolCopy | 33924 | 1 | — | 0480-tools-1.js |
| toolKeep | 33925 | 1 | — | 0480-tools-1.js |
| toolMemo | 33927 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33928 | 1 | — | 0480-tools-1.js |
| itApi | 33929 | 8 | — | 0480-tools-1.js |
| loadCAD | 33938 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33944 | 4 | — | 0480-tools-1.js |
| cadApi | 33948 | 12 | — | 0480-tools-1.js |
| openCAD | 33960 | 4 | — | 0480-tools-1.js |
| pickCad | 33966 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33991 | 8 | — | 0480-tools-1.js |
| cadArrived | 33999 | 26 | — | 0480-tools-1.js |
| loadAR | 34026 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34029 | 4 | — | 0480-tools-1.js |
| arApi | 34035 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34042 | 3 | — | 0480-tools-1.js |
| loadTech | 34048 | 4 | — | 0480-tools-1.js |
| jsonOf | 34052 | 1 | — | 0480-tools-1.js |
| techApi | 34053 | 23 | — | 0480-tools-1.js |
| openTech | 34076 | 3 | — | 0480-tools-1.js |
| openToolLine | 34080 | 1 | — | 0480-tools-1.js |
| itKindOf | 34085 | 15 | — | 0480-tools-1.js |
| itWork | 34100 | 4 | — | 0480-tools-1.js |
| itPreview | 34105 | 8 | — | 0480-tools-1.js |
| itCommit | 34114 | 11 | — | 0480-tools-1.js |
| updateItBand | 34128 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34144 | 3 | — | 0480-tools-1.js |
| useTool | 34147 | 11 | — | 0480-tools-1.js |
| toolRow | 34158 | 5 | — | 0480-tools-1.js |
| openTools | 34163 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34229 | 2 | — | 0480-tools-1.js |
| PV | 34232 | 23 | — | 0480-tools-1.js |
| PHYS | 34257 | 146 | — | 0480-tools-1.js |
| sigDigits | 34404 | 8 | — | 0480-tools-1.js |
| sigRound | 34414 | 13 | — | 0480-tools-1.js |
| unitShow | 34428 | 1 | — | 0480-tools-1.js |
| supNum | 34429 | 1 | — | 0480-tools-1.js |
| unitDim | 34432 | 8 | — | 0480-tools-1.js |
| closedExpr | 34443 | 1 | — | 0480-tools-1.js |
| physValue | 34444 | 16 | — | 0480-tools-1.js |
| physParse | 34461 | 6 | — | 0480-tools-1.js |
| physAsk | 34480 | 1 | — | 0480-tools-1.js |
| physGate | 34482 | 21 | — | 0480-tools-1.js |
| physSolve | 34503 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34555 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34752 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34753 | 1 | — | 0480-tools-1.js |
| prRng | 34756 | 5 | — | 0480-tools-1.js |
| prGcd | 34761 | 1 | — | 0480-tools-1.js |
| prQ | 34762 | 1 | — | 0480-tools-1.js |
| prQtext | 34763 | 1 | — | 0480-tools-1.js |
| prPoly | 34766 | 9 | — | 0480-tools-1.js |
| prMake | 34776 | 75 | — | 0480-tools-1.js |
| prSteps | 34852 | 1 | — | 0480-tools-1.js |
| prAsk | 34853 | 6 | — | 0480-tools-1.js |
| prAnswer | 34860 | 8 | — | 0480-tools-1.js |
| prParts | 34869 | 7 | — | 0480-tools-1.js |
| prJudge | 34877 | 23 | — | 0480-tools-1.js |
| prHint | 34901 | 11 | — | 0480-tools-1.js |
| prRedo | 34912 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34913 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34914 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34918 | 2 | — | 0480-tools-1.js |
| prIsIT | 34920 | 1 | — | 0480-tools-1.js |
| prSub | 34921 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34922 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34923 | 76 | — | 0480-tools-1.js |
| prAskIT | 34999 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35025 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35037 | 18 | — | 0480-tools-1.js |
| prHintIT | 35056 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35084 | 32 | — | 0480-tools-1.js |
| itGoName | 35232 | 6 | — | 0490-tools-2.js |
| itGo | 35238 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35243 | 23 | — | 0490-tools-2.js |
| openITIndex | 35266 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35280 | 13 | — | 0490-tools-2.js |
| prPrint | 35293 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35303 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35413 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35497 | 1 | — | 0490-tools-2.js |
| cardOf | 35506 | 1 | — | 0490-tools-2.js |
| levelName | 35507 | 1 | — | 0490-tools-2.js |
| openLearn | 35508 | 30 | — | 0490-tools-2.js |
| cardGraph | 35539 | 37 | — | 0490-tools-2.js |
| cardExample | 35580 | 18 | — | 0490-tools-2.js |
| cardSection | 35598 | 1 | — | 0490-tools-2.js |
| symLearned | 35615 | 1 | — | 0490-tools-2.js |
| symDictInto | 35616 | 25 | — | 0490-tools-2.js |
| symExample | 35645 | 7 | — | 0490-tools-2.js |
| symSlider | 35653 | 28 | — | 0490-tools-2.js |
| openSymCard | 35682 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35709 | 33 | — | 0490-tools-2.js |
| openCard | 35743 | 34 | — | 0490-tools-2.js |
| autoArgs | 35778 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35779 | 27 | — | 0490-tools-2.js |
| keyWhere | 35810 | 8 | — | 0490-tools-2.js |
| howShown | 35818 | 1 | — | 0490-tools-2.js |
| howGo | 35819 | 1 | — | 0490-tools-2.js |
| howRow | 35820 | 9 | — | 0490-tools-2.js |
| cardForLine | 35830 | 24 | — | 0490-tools-2.js |
| cardKeys | 35855 | 1 | — | 0490-tools-2.js |
| cardHow | 35860 | 7 | — | 0490-tools-2.js |
| lsE | 35868 | 1 | — | 0490-tools-2.js |
| lsS | 35869 | 1 | — | 0490-tools-2.js |
| ownText | 35871 | 1 | — | 0490-tools-2.js |
| lessonFill | 35882 | 10 | — | 0490-tools-2.js |
| prHow | 35894 | 1 | — | 0490-tools-2.js |
| unitSheet | 35897 | 10 | — | 0490-tools-2.js |
| newestLine | 35910 | 1 | — | 0490-tools-2.js |
| openToolId | 35911 | 1 | — | 0490-tools-2.js |
| open3dTry | 35912 | 7 | — | 0490-tools-2.js |
| needLine | 35919 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35920 | 36 | — | 0490-tools-2.js |
| openAppCard | 35956 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35975 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35980 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35988 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36000 | 8 | — | 0500-lists.js |
| openLists | 36008 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36032 | 2 | — | 0510-result-actions.js |
| copyActs | 36034 | 1 | — | 0510-result-actions.js |
| valueSheet | 36035 | 6 | — | 0510-result-actions.js |
| resultSheet | 36049 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36062 | 7 | — | 0510-result-actions.js |
| keepResult | 36077 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36255 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36463 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36506 | 1 | — | 0520-settings.js |
| updateChips | 36507 | 12 | — | 0520-settings.js |
| fitBar | 36527 | 6 | — | 0520-settings.js |
| fitEntry | 36552 | 27 | — | 0520-settings.js |
| fieldInSight | 36581 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36591 | 10 | — | 0520-settings.js |
| precisionOther | 36602 | 6 | — | 0520-settings.js |
| cycle | 36608 | 7 | — | 0520-settings.js |
| quickNow | 36619 | 1 | — | 0520-settings.js |
| quickSheet | 36620 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36642 | 6 | — | 0520-settings.js |
| saveSettings | 36653 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36671 | 5 | — | 0530-about.js |
| shareApp | 36677 | 6 | — | 0530-about.js |
| sendFeedback | 36685 | 9 | — | 0530-about.js |
| openAbout | 36694 | 51 | — | 0530-about.js |
| loadLicenses | 36746 | 10 | — | 0530-about.js |
| openLicenses | 36756 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36785 | 1 | — | 0540-pro.js |
| proPrompt | 36791 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36828 | 5 | — | 0540-pro.js |
| openTerms | 36836 | 1 | — | 0540-pro.js |
| cautionLine | 36842 | 4 | — | 0540-pro.js |
| joinSentences | 36847 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36852 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36864 | 1 | — | 0540-pro.js |
| PRO_LINE | 36866 | 24 | — | 0540-pro.js |
| PRO_INFO | 36891 | 32 | — | 0540-pro.js |
| proFeatures | 36927 | 7 | — | 0540-pro.js |
| proIco | 36957 | 6 | — | 0540-pro.js |
| freeFeatures | 36964 | 6 | — | 0540-pro.js |
| openPro | 36970 | 7 | — | 0540-pro.js |
| proStrip | 36981 | 18 | — | 0540-pro.js |
| fillPro | 36999 | 78 | — | 0540-pro.js |
| buyPro | 37077 | 4 | — | 0540-pro.js |
| restorePro | 37081 | 5 | — | 0540-pro.js |
| proChanged | 37087 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37103 | 30 | — | 0550-export.js |
| plainNumber | 37138 | 4 | — | 0550-export.js |
| clearHistImport | 37150 | 4 | histImport | 0550-export.js |
| importHistory | 37154 | 6 | histImport | 0550-export.js |
| csvContext | 37175 | 6 | — | 0550-export.js |
| readContext | 37181 | 13 | — | 0550-export.js |
| mapSnapshot | 37194 | 1 | — | 0550-export.js |
| fitFormOk | 37199 | 1 | — | 0550-export.js |
| histArith | 37200 | 1 | — | 0550-export.js |
| histValueOk | 37201 | 1 | — | 0550-export.js |
| saysExact | 37204 | 1 | — | 0550-export.js |
| keptValueOk | 37205 | 1 | — | 0550-export.js |
| histDec | 37213 | 1 | — | 0550-export.js |
| histKindCell | 37221 | 1 | — | 0550-export.js |
| histValueCell | 37229 | 1 | — | 0550-export.js |
| histSolFits | 37232 | 9 | — | 0550-export.js |
| histValueFits | 37244 | 21 | — | 0550-export.js |
| histToolFromFile | 37269 | 15 | — | 0550-export.js |
| exprForm | 37288 | 1 | — | 0550-export.js |
| histKeyExpr | 37289 | 1 | — | 0550-export.js |
| histFromComma | 37291 | 7 | — | 0550-export.js |
| histFromFile | 37302 | 6 | — | 0550-export.js |
| histExprFromFile | 37311 | 4 | — | 0550-export.js |
| histMinute | 37317 | 1 | — | 0550-export.js |
| histFileSame | 37330 | 23 | — | 0550-export.js |
| histAnswerKey | 37356 | 6 | — | 0550-export.js |
| histSameLine | 37365 | 2 | — | 0550-export.js |
| renumberRead | 37371 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37386 | 6 | — | 0550-export.js |
| parseHistoryFile | 37393 | 94 | — | 0550-export.js |
| histCsvKey | 37512 | 1 | — | 0550-export.js |
| readHistoryFile | 37521 | 85 | histPinned | 0550-export.js |
| historyFileText | 37610 | 1 | — | 0550-export.js |
| exportHistory | 37613 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37644 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37649 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37657 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37667 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37673 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37682 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37700 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37730 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37753 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37760 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37797 | 7 | — | 0570-back-pause.js |
| resetKeys | 37808 | 5 | — | 0570-back-pause.js |
| resetSheet | 37813 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37838 | 12 | — | 0570-back-pause.js |
| undoReady | 37852 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37856 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37858 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37861 | 7 | — | 0570-back-pause.js |
| resetAll | 37868 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37898 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37907 | 23 | — | 0570-back-pause.js |
| defsOf | 37930 | 1 | — | 0570-back-pause.js |
| namesGone | 37932 | 10 | — | 0570-back-pause.js |
| putBackLater | 37945 | 7 | — | 0570-back-pause.js |
| lostSheet | 37954 | 10 | — | 0570-back-pause.js |
| resetUndo | 37964 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38025 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38034 | 4 | — | 0570-back-pause.js |
| plainObj | 38038 | 1 | — | 0570-back-pause.js |
| keptInner | 38040 | 1 | — | 0570-back-pause.js |
| nameOk | 38042 | 1 | — | 0570-back-pause.js |
| textOk | 38043 | 1 | — | 0570-back-pause.js |
| defVarOk | 38044 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38045 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38048 | 2 | — | 0570-back-pause.js |
| backupValue | 38051 | 57 | — | 0570-back-pause.js |
| backupCheck | 38111 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38160 | 4 | — | 0570-back-pause.js |
| utf8Size | 38185 | 10 | — | 0570-back-pause.js |
| megabytes | 38195 | 1 | — | 0570-back-pause.js |
| groupedInt | 38196 | 1 | — | 0570-back-pause.js |
| backupOver | 38198 | 35 | — | 0570-back-pause.js |
| backupData | 38234 | 24 | — | 0570-back-pause.js |
| backupExport | 38258 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38295 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38309 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38327 | 13 | — | 0570-back-pause.js |
| backupArrived | 38341 | 7 | — | 0570-back-pause.js |
| backupSheet | 38349 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38379 | 1 | — | 0570-back-pause.js |
| defineEach | 38381 | 13 | — | 0570-back-pause.js |
| backupApply | 38394 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38445 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38446 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38479 | 3 | — | 0580-boot.js |
| activeSkin | 38482 | 1 | — | 0580-boot.js |
| skinFace | 38484 | 6 | — | 0580-boot.js |
| openSettingAt | 38491 | 8 | — | 0580-boot.js |
| openThemes | 38500 | 5 | — | 0580-boot.js |
| closeSkinTip | 38510 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38511 | 21 | skinTip | 0580-boot.js |
| tellBars | 38535 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38545 | 7 | — | 0580-boot.js |
| addKeyHint | 38553 | 4 | — | 0580-boot.js |
| syncKeyHints | 38557 | 6 | — | 0580-boot.js |
| fitKeyHints | 38565 | 13 | — | 0580-boot.js |
| applyTheme | 38579 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38610 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38635 | 19 | — | 0580-boot.js |
| chooseLanguage | 38657 | 5 | — | 0580-boot.js |
| langAutoLabel | 38663 | 5 | — | 0580-boot.js |
| langAutoNote | 38668 | 1 | — | 0580-boot.js |
| setLanguage | 38669 | 25 | — | 0580-boot.js |
| boot | 38718 | 29 | — | 0580-boot.js |
| startupMark | 38752 | 8 | — | 0580-boot.js |
| startEngine | 38760 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
