# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,858、ページの関数の一番上の関数 1,774、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24482 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32567 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31578 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25899 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5653 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24226 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33459 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27348 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29381 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14565 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36296 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17928 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26558 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23311 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9573 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20617 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34596 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22304 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21389 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18151 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23103 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12006 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31176 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27720 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18715 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34293 | 146 | tools | 0480-tools-1.js |
| revShells | 17407 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17671 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4977 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15269 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12175 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29618 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11315 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27901 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8689 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28014 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31450 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13317 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38485 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5582 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5582 | 3 | 2 | commit, commitWork |
| skinTip | 38550 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5582 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12664 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13317 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37188 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 46 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3551 | 11 | 1 | startEngine |
| ansNos | 1683 | 10 | 1 | setAnsNos |
| PRO | 1228 | 6 | 1 | proChanged |
| keysFolded | 2387 | 6 | 1 | foldKeys |
| rpnKeys | 2298 | 5 | 1 | buildKeypad |
| dualKeys | 2343 | 5 | 1 | applyDualKeys |
| histTouching | 1866 | 4 | 1 | histTouchEnd |
| digitsSeen | 28803 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36702 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5582 | 2 | 1 | commitWork |
| flashTimer | 5947 | 2 | 1 | flashRecorded |
| iRad | 15675 | 2 | 1 | computeCurveSolid |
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
| targetOf | 5346 | 18 | — | 0100-giac-1.js |
| dimSum | 5365 | 1 | — | 0100-giac-1.js |
| powersOf | 5366 | 1 | — | 0100-giac-1.js |
| sourceOf | 5368 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5387 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5388 | 1 | — | 0100-giac-1.js |
| otherKind | 5389 | 1 | — | 0100-giac-1.js |
| nearKind | 5392 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5435 | 25 | — | 0100-giac-1.js |
| showPreview | 5468 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5480 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5481 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5482 | 36 | — | 0100-giac-1.js |
| inchHint | 5521 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5535 | 1 | — | 0100-giac-1.js |
| symbolNote | 5538 | 21 | — | 0100-giac-1.js |
| inNote | 5560 | 4 | — | 0100-giac-1.js |
| inchNote | 5564 | 10 | — | 0100-giac-1.js |
| cutMessage | 5575 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5597 | 1 | — | 0100-giac-1.js |
| fieldStep | 5598 | 1 | — | 0100-giac-1.js |
| later | 5599 | 1 | — | 0100-giac-1.js |
| waits | 5600 | 1 | — | 0100-giac-1.js |
| commit | 5621 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5640 | 7 | — | 0100-giac-1.js |
| exactCame | 5650 | 3 | — | 0100-giac-1.js |
| commitWork | 5653 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5939 | 1 | — | 0100-giac-1.js |
| keptStale | 5940 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5944 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5948 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5958 | 12 | — | 0100-giac-1.js |
| keepLine | 5970 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6011 | 20 | — | 0100-giac-1.js |
| releaseKept | 6033 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6065 | 1 | — | 0100-giac-1.js |
| keptCut | 6072 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6123 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6148 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6176 | 16 | — | 0100-giac-1.js |
| definitionMade | 6192 | 27 | — | 0100-giac-1.js |
| setInput | 6219 | 12 | — | 0100-giac-1.js |
| hasAns | 6237 | 1 | — | 0110-giac-2.js |
| ansResolved | 6238 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6259 | 7 | — | 0110-giac-2.js |
| announce | 6291 | 7 | — | 0110-giac-2.js |
| formBoxes | 6324 | 1 | — | 0110-giac-2.js |
| cfRow | 6326 | 1 | — | 0110-giac-2.js |
| cfCol | 6327 | 1 | — | 0110-giac-2.js |
| cfOp | 6328 | 1 | — | 0110-giac-2.js |
| cfBig | 6329 | 1 | — | 0110-giac-2.js |
| cfT | 6330 | 1 | — | 0110-giac-2.js |
| cfLbl | 6331 | 1 | — | 0110-giac-2.js |
| textWidth | 6431 | 1 | — | 0110-giac-2.js |
| cfTeX | 6433 | 1 | — | 0110-giac-2.js |
| renderTeX | 6434 | 4 | — | 0110-giac-2.js |
| scanBox | 6442 | 11 | — | 0110-giac-2.js |
| boxText | 6454 | 5 | — | 0110-giac-2.js |
| asUnknown | 6462 | 5 | — | 0110-giac-2.js |
| formUnknown | 6470 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6472 | 9 | — | 0110-giac-2.js |
| formVar | 6482 | 5 | — | 0110-giac-2.js |
| formValue | 6487 | 10 | — | 0110-giac-2.js |
| eqNames | 6498 | 4 | — | 0110-giac-2.js |
| countEq | 6502 | 1 | — | 0110-giac-2.js |
| formProblems | 6504 | 36 | — | 0110-giac-2.js |
| formMissing | 6541 | 9 | — | 0110-giac-2.js |
| openForm | 6551 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6674 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6736 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6760 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6810 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6814 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6849 | 7 | — | 0110-giac-2.js |
| showCellPos | 6856 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6861 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6890 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6900 | 1 | — | 0110-giac-2.js |
| buildEquations | 6901 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6935 | 2 | — | 0110-giac-2.js |
| removeEquation | 6937 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6948 | 6 | — | 0110-giac-2.js |
| eqSide | 6955 | 5 | — | 0110-giac-2.js |
| solveExpr | 6960 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6974 | 4 | — | 0110-giac-2.js |
| closeForm | 6978 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6990 | 4 | — | 0110-giac-2.js |
| focusBox | 6997 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7006 | 11 | — | 0110-giac-2.js |
| formEnter | 7020 | 17 | — | 0110-giac-2.js |
| formChanged | 7037 | 68 | — | 0110-giac-2.js |
| revealResult | 7109 | 14 | — | 0110-giac-2.js |
| formInsert | 7124 | 17 | — | 0110-giac-2.js |
| formCalculate | 7141 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7174 | 8 | — | 0110-giac-2.js |
| formRestore | 7182 | 8 | — | 0110-giac-2.js |
| formRemember | 7191 | 19 | — | 0110-giac-2.js |
| keepDraft | 7213 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7218 | 5 | — | 0110-giac-2.js |
| formStep | 7224 | 14 | — | 0110-giac-2.js |
| formClear | 7238 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7249 | 23 | — | 0110-giac-2.js |
| matrixCells | 7273 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7283 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7296 | 8 | — | 0110-giac-2.js |
| tableIn | 7313 | 18 | — | 0110-giac-2.js |
| splitRow | 7331 | 1 | — | 0110-giac-2.js |
| pasteValue | 7338 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7346 | 10 | — | 0110-giac-2.js |
| pastedValues | 7357 | 7 | — | 0110-giac-2.js |
| pastedCells | 7365 | 8 | — | 0110-giac-2.js |
| pasteText | 7375 | 6 | — | 0110-giac-2.js |
| clipApi | 7384 | 1 | — | 0110-giac-2.js |
| clipShow | 7387 | 4 | — | 0110-giac-2.js |
| clipLook | 7391 | 8 | — | 0110-giac-2.js |
| clipPaste | 7399 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7412 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7481 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7490 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7519 | 27 | — | 0110-giac-2.js |
| parseBlock | 7547 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7561 | 21 | — | 0110-giac-2.js |
| formPaste | 7582 | 28 | — | 0110-giac-2.js |
| splitTop | 7612 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7623 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7666 | 9 | — | 0110-giac-2.js |
| hasX | 7681 | 1 | — | 0110-giac-2.js |
| r6 | 7682 | 1 | — | 0110-giac-2.js |
| eqVars | 7683 | 4 | — | 0110-giac-2.js |
| formGraphable | 7687 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7707 | 12 | — | 0110-giac-2.js |
| around | 7719 | 1 | — | 0110-giac-2.js |
| pairText | 7720 | 1 | — | 0110-giac-2.js |
| formGraph | 7721 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7805 | 11 | — | 0120-giac-3.js |
| plotSystem | 7817 | 15 | — | 0120-giac-3.js |
| matrixRows | 7843 | 15 | — | 0120-giac-3.js |
| graphRoute | 7858 | 39 | — | 0120-giac-3.js |
| graphOf | 7897 | 23 | — | 0120-giac-3.js |
| graphLabel | 7921 | 2 | — | 0120-giac-3.js |
| plottable | 7928 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7937 | 1 | — | 0120-giac-3.js |
| beforeClose | 7939 | 4 | — | 0120-giac-3.js |
| selectBox | 7945 | 17 | — | 0120-giac-3.js |
| firstPart | 7964 | 1 | — | 0120-giac-3.js |
| referenceParts | 7978 | 1 | — | 0120-giac-3.js |
| referenceText | 7979 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7980 | 1 | — | 0120-giac-3.js |
| lineRefs | 7982 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7983 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8010 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8032 | 1 | — | 0120-giac-3.js |
| refsPut | 8034 | 22 | — | 0120-giac-3.js |
| putAns | 8060 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8071 | 1 | — | 0120-giac-3.js |
| isOwnName | 8082 | 1 | — | 0120-giac-3.js |
| ansApart | 8083 | 1 | — | 0120-giac-3.js |
| ansFixed | 8084 | 12 | — | 0120-giac-3.js |
| ansNot | 8096 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8110 | 1 | — | 0120-giac-3.js |
| hasConstant | 8143 | 4 | — | 0120-giac-3.js |
| rowValue | 8148 | 9 | — | 0120-giac-3.js |
| insertText | 8161 | 1 | — | 0120-giac-3.js |
| wrapValue | 8162 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8165 | 7 | — | 0120-giac-3.js |
| roundHowText | 8173 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8179 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8185 | 1 | — | 0120-giac-3.js |
| sureZeros | 8190 | 5 | — | 0120-giac-3.js |
| farFrom | 8196 | 8 | — | 0120-giac-3.js |
| halfUlp | 8205 | 1 | — | 0120-giac-3.js |
| keptValue | 8213 | 10 | — | 0120-giac-3.js |
| applyUnc | 8225 | 1 | — | 0120-giac-3.js |
| settlePM | 8230 | 1 | — | 0120-giac-3.js |
| settleUnc | 8235 | 23 | — | 0120-giac-3.js |
| pmRight | 8275 | 1 | — | 0120-giac-3.js |
| lossKind | 8276 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8291 | 1 | — | 0120-giac-3.js |
| lossFound | 8295 | 18 | — | 0120-giac-3.js |
| settleLoss | 8315 | 35 | — | 0120-giac-3.js |
| lossPreview | 8352 | 6 | — | 0120-giac-3.js |
| decParts | 8360 | 1 | — | 0120-giac-3.js |
| sigDigits | 8362 | 1 | — | 0120-giac-3.js |
| roundSig | 8364 | 1 | — | 0120-giac-3.js |
| decAgree | 8366 | 1 | — | 0120-giac-3.js |
| curPrecision | 8368 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8372 | 1 | — | 0120-giac-3.js |
| ansBack | 8388 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8406 | 1 | — | 0120-giac-3.js |
| bigGet | 8412 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8415 | 1 | — | 0120-giac-3.js |
| bigTried | 8416 | 1 | — | 0120-giac-3.js |
| hpGet | 8417 | 1 | — | 0120-giac-3.js |
| selUnc | 8421 | 5 | — | 0120-giac-3.js |
| lineUsable | 8427 | 1 | — | 0120-giac-3.js |
| refApprox | 8429 | 7 | — | 0120-giac-3.js |
| refineRefs | 8440 | 36 | — | 0120-giac-3.js |
| askExact | 8484 | 6 | — | 0120-giac-3.js |
| askValue | 8490 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8499 | 12 | — | 0120-giac-3.js |
| knowSure | 8513 | 26 | — | 0120-giac-3.js |
| sureRefs | 8540 | 6 | — | 0120-giac-3.js |
| lineAgain | 8551 | 1 | — | 0120-giac-3.js |
| ungrouped | 8552 | 1 | — | 0120-giac-3.js |
| bigExact | 8553 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8594 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8606 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8612 | 4 | — | 0120-giac-3.js |
| insertResult | 8617 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8656 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8665 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8667 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8673 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8674 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8682 | 1 | — | 0120-giac-3.js |
| renderHistory | 8690 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8729 | 4 | — | 0120-giac-3.js |
| drawOlder | 8733 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8748 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8752 | 12 | — | 0120-giac-3.js |
| historyItem | 8765 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8828 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8854 | 16 | — | 0120-giac-3.js |
| oneItems | 8877 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8878 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8879 | 11 | — | 0120-giac-3.js |
| oneLines | 8890 | 14 | — | 0120-giac-3.js |
| edgeFade | 8906 | 6 | — | 0120-giac-3.js |
| fadeSel | 8916 | 1 | — | 0120-giac-3.js |
| fadesIn | 8917 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8930 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8942 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8973 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9025 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9026 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9034 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9069 | 1 | — | 0120-giac-3.js |
| historyMenu | 9070 | 93 | — | 0120-giac-3.js |
| functionOfX | 9166 | 8 | — | 0120-giac-3.js |
| outerParens | 9175 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9194 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9253 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9263 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9273 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9286 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9291 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9303 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9305 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9318 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9321 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9341 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9347 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9348 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9355 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9385 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9386 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9390 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9408 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9526 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9573 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9764 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9826 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9861 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9882 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10996 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11010 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11013 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11019 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11020 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11037 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11041 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11042 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11054 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11064 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11126 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11166 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11299 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11341 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11348 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11349 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11361 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11362 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11363 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11364 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11370 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11396 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11410 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11417 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11433 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11501 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11543 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11552 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11561 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11570 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11580 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11596 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11604 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11610 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11626 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11631 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11643 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11644 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11646 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11649 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11655 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11668 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11669 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11671 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11678 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11696 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11707 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11712 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11726 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11742 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11749 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11757 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11758 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11807 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11809 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11856 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11874 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11882 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11903 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11904 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11917 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11933 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11967 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11981 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11988 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11989 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12001 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12006 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12167 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12177 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12195 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12204 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12225 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12231 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12252 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12258 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12268 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12283 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12315 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12320 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12359 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12389 | 4 | — | 0150-a-line-of-the.js |
| layers | 12393 | 17 | — | 0150-a-line-of-the.js |
| panel | 12412 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12457 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12532 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12540 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12557 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12608 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12638 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12665 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12670 | 14 | — | 0160-examples.js |
| runStarter | 12684 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12694 | 1 | — | 0160-examples.js |
| useExample | 12836 | 4 | — | 0160-examples.js |
| openExamples | 12840 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12876 | 8 | — | 0170-catalogs.js |
| readCatalog | 12884 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12938 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12946 | 7 | — | 0170-catalogs.js |
| catName | 12994 | 1 | — | 0170-catalogs.js |
| openCatalog | 13156 | 68 | — | 0170-catalogs.js |
| localName | 13229 | 8 | — | 0170-catalogs.js |
| catalogRow | 13237 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13277 | 6 | — | 0170-catalogs.js |
| argSep | 13285 | 1 | — | 0170-catalogs.js |
| syntaxText | 13286 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13297 | 4 | — | 0170-catalogs.js |
| useItem | 13301 | 5 | — | 0170-catalogs.js |
| unitText | 13344 | 5 | — | 0170-catalogs.js |
| loadSugData | 13349 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13356 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13384 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13400 | 15 | — | 0170-catalogs.js |
| unitsIn | 13417 | 14 | — | 0170-catalogs.js |
| unitNote | 13431 | 1 | — | 0170-catalogs.js |
| conversionChips | 13459 | 13 | — | 0170-catalogs.js |
| nameChips | 13474 | 40 | — | 0170-catalogs.js |
| unitCategory | 13515 | 4 | — | 0170-catalogs.js |
| showSuggest | 13519 | 11 | — | 0170-catalogs.js |
| applySuggest | 13531 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13558 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13600 | 62 | — | 0170-catalogs.js |
| argContext | 13668 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13686 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13723 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13755 | 1 | — | 0180-plot.js |
| topParts | 13757 | 12 | — | 0180-plot.js |
| topEquals | 13770 | 9 | — | 0180-plot.js |
| polarText | 13780 | 1 | — | 0180-plot.js |
| lineItems | 13782 | 28 | — | 0180-plot.js |
| equal2dKey | 13814 | 1 | — | 0180-plot.js |
| equal2dFor | 13815 | 9 | — | 0180-plot.js |
| plotItems | 13824 | 7 | — | 0180-plot.js |
| itemDefines | 13834 | 1 | — | 0180-plot.js |
| boxKind | 13849 | 1 | — | 0180-plot.js |
| tRange | 13851 | 1 | — | 0180-plot.js |
| sampleCurve | 13853 | 28 | — | 0180-plot.js |
| marchCells | 13883 | 48 | — | 0180-plot.js |
| gridAxis | 13931 | 1 | — | 0180-plot.js |
| computeImplicit | 13933 | 50 | — | 0180-plot.js |
| implicitWindow | 13984 | 8 | — | 0180-plot.js |
| shownExpr | 13995 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14007 | 1 | — | 0190-sliders.js |
| fkLetters | 14010 | 4 | — | 0190-sliders.js |
| sliderLetters | 14014 | 10 | — | 0190-sliders.js |
| withSliders | 14025 | 4 | — | 0190-sliders.js |
| sliderOf | 14032 | 9 | — | 0190-sliders.js |
| sliderSet | 14041 | 5 | — | 0190-sliders.js |
| sliderValues | 14046 | 5 | — | 0190-sliders.js |
| sliderShown | 14051 | 1 | — | 0190-sliders.js |
| sliderBox | 14054 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14182 | 22 | — | 0190-sliders.js |
| sliderGif | 14206 | 39 | — | 0190-sliders.js |
| frameWithBand | 14246 | 12 | — | 0190-sliders.js |
| closedCurve | 14260 | 6 | — | 0190-sliders.js |
| selfCrossings | 14272 | 35 | — | 0190-sliders.js |
| crossesItself | 14307 | 40 | — | 0190-sliders.js |
| polarCover | 14356 | 42 | — | 0190-sliders.js |
| overlapShare | 14398 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14438 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14469 | 1 | — | 0190-sliders.js |
| curveValue | 14470 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14491 | 23 | — | 0190-sliders.js |
| computeCurves | 14514 | 12 | — | 0190-sliders.js |
| curvesBox | 14527 | 8 | — | 0190-sliders.js |
| drawCurves | 14535 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14555 | 10 | — | 0190-sliders.js |
| openPlot | 14565 | 213 | — | 0190-sliders.js |
| openPlotWith | 14786 | 30 | — | 0190-sliders.js |
| askEngine | 14821 | 4 | — | 0190-sliders.js |
| askNumber | 14830 | 4 | — | 0190-sliders.js |
| askText | 14836 | 1 | — | 0190-sliders.js |
| withoutC | 14840 | 8 | — | 0190-sliders.js |
| applyPending | 14849 | 45 | — | 0190-sliders.js |
| compute | 14894 | 98 | — | 0190-sliders.js |
| autoView | 14992 | 50 | — | 0190-sliders.js |
| ctlRoom | 15043 | 4 | — | 0190-sliders.js |
| withoutRoom | 15048 | 5 | — | 0190-sliders.js |
| gifRoom | 15054 | 5 | — | 0190-sliders.js |
| niceStep | 15059 | 6 | — | 0190-sliders.js |
| fmt | 15066 | 7 | — | 0190-sliders.js |
| gridValues | 15075 | 8 | — | 0190-sliders.js |
| viewOk | 15084 | 4 | — | 0190-sliders.js |
| draw | 15088 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15199 | 27 | — | 0190-sliders.js |
| shortValue | 15228 | 10 | — | 0190-sliders.js |
| zoom | 15238 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15269 | 134 | — | 0190-sliders.js |
| showPoint | 15403 | 22 | — | 0190-sliders.js |
| setItems | 15426 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15458 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15506 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15507 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15512 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15528 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15532 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15533 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15548 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15577 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15587 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15612 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15679 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15685 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15696 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15707 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15717 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15743 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15761 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15785 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15797 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15806 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15809 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15811 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15819 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15839 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15862 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15870 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15872 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15886 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15912 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15914 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15920 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15943 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15945 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15965 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15988 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15994 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16001 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16023 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16054 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16060 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16070 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16102 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16122 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16124 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16134 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16152 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16160 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16167 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16184 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16196 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16209 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16211 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16216 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16222 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16223 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16225 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16226 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16233 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16243 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16251 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16303 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16308 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16316 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16331 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16363 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16432 | 65 | — | 0230-area.js |
| syncAreaBox | 16498 | 8 | — | 0230-area.js |
| setAreaOpen | 16508 | 11 | — | 0230-area.js |
| revToggled | 16521 | 11 | — | 0230-area.js |
| revFailed | 16540 | 6 | — | 0230-area.js |
| revLit | 16546 | 1 | — | 0230-area.js |
| revTo3d | 16547 | 25 | — | 0230-area.js |
| revHint | 16574 | 13 | — | 0230-area.js |
| revReady | 16589 | 7 | — | 0230-area.js |
| buildShapes | 16600 | 27 | — | 0230-area.js |
| buildShapes2d | 16627 | 1 | — | 0230-area.js |
| drawShape2d | 16630 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16642 | 23 | — | 0230-area.js |
| areaG | 16665 | 1 | — | 0230-area.js |
| areaTyped | 16669 | 1 | — | 0230-area.js |
| areaPairChanged | 16670 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16742 | 16 | — | 0230-area.js |
| findCrossings | 16762 | 44 | — | 0230-area.js |
| crossingsOver | 16809 | 12 | — | 0230-area.js |
| niceNumber | 16823 | 14 | — | 0230-area.js |
| short | 16837 | 1 | — | 0230-area.js |
| splitRoots | 16839 | 8 | — | 0230-area.js |
| computeArea | 16850 | 12 | — | 0230-area.js |
| areaNotDrawn | 16863 | 10 | — | 0230-area.js |
| areaKey | 16874 | 4 | — | 0230-area.js |
| showAreaMode | 16878 | 7 | — | 0230-area.js |
| setAreaMode | 16885 | 11 | — | 0230-area.js |
| revealArea | 16897 | 9 | — | 0230-area.js |
| computeAreaOnly | 16907 | 95 | — | 0230-area.js |
| seriesY | 17004 | 11 | — | 0230-area.js |
| drawArea | 17015 | 88 | — | 0230-area.js |
| fmtK | 17104 | 5 | — | 0230-area.js |
| revState | 17110 | 4 | — | 0230-area.js |
| revUndoable | 17114 | 12 | — | 0230-area.js |
| revRestore | 17126 | 7 | — | 0230-area.js |
| revOpen | 17134 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17153 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17154 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17156 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17161 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17173 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17176 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17189 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17204 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17253 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17260 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17267 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17278 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17301 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17322 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17336 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17346 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17350 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17405 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17407 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17553 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17580 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17671 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17817 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17849 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17862 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17878 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17879 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17881 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17893 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17906 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17913 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17917 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17928 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18134 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18151 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18317 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18335 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18338 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18362 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18382 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18389 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18414 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18427 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18493 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18606 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18641 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18654 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18684 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18706 | 1 | — | 0260-volume.js |
| shapeTo3d | 18708 | 7 | — | 0260-volume.js |
| buildVolume3d | 18715 | 146 | — | 0260-volume.js |
| volumeAuto | 18863 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18875 | 7 | — | 0260-volume.js |
| drawSphere | 18884 | 26 | — | 0260-volume.js |
| clearVolume | 18911 | 8 | — | 0260-volume.js |
| setVolumeShade | 18921 | 15 | — | 0260-volume.js |
| solidNow | 18944 | 7 | — | 0260-volume.js |
| showSolidValues | 18951 | 17 | — | 0260-volume.js |
| solidRefresh | 18969 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18974 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18981 | 30 | — | 0260-volume.js |
| volumeSetup | 19012 | 10 | — | 0260-volume.js |
| realRegion | 19032 | 10 | — | 0260-volume.js |
| findRealRegion | 19042 | 58 | — | 0260-volume.js |
| signChanges | 19101 | 9 | — | 0260-volume.js |
| polar | 19110 | 1 | — | 0260-volume.js |
| regionExpr | 19113 | 6 | — | 0260-volume.js |
| regionNumeric | 19121 | 10 | — | 0260-volume.js |
| regionDigits | 19132 | 1 | — | 0260-volume.js |
| regionExact | 19138 | 1 | — | 0260-volume.js |
| regionIntegral | 19141 | 8 | — | 0260-volume.js |
| aboutValue | 19150 | 1 | — | 0260-volume.js |
| computeVolume | 19153 | 32 | — | 0260-volume.js |
| encOffer | 19188 | 9 | — | 0260-volume.js |
| computeSurface | 19199 | 71 | — | 0260-volume.js |
| encD | 19293 | 1 | — | 0260-volume.js |
| encGrid | 19295 | 5 | — | 0260-volume.js |
| encParts | 19301 | 22 | — | 0260-volume.js |
| encEdge | 19325 | 14 | — | 0260-volume.js |
| nearSimples | 19340 | 12 | — | 0260-volume.js |
| nearSimple | 19352 | 1 | — | 0260-volume.js |
| shiftSq | 19354 | 1 | — | 0260-volume.js |
| encValues | 19356 | 1 | — | 0260-volume.js |
| encRound | 19358 | 39 | — | 0260-volume.js |
| encRect | 19399 | 33 | — | 0260-volume.js |
| encSum | 19434 | 28 | — | 0260-volume.js |
| encNumeric | 19464 | 6 | — | 0260-volume.js |
| encText | 19471 | 12 | — | 0260-volume.js |
| encExpr | 19485 | 13 | — | 0260-volume.js |
| encIntegral | 19500 | 20 | — | 0260-volume.js |
| encRegion | 19523 | 34 | — | 0260-volume.js |
| computeEnclosed | 19558 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19648 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19649 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19662 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19674 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19695 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19697 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19797 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19870 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19887 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19887 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19889 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19897 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19912 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19920 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19926 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19961 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19971 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19983 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20067 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20073 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20082 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20161 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20163 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20172 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20197 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20228 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20294 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20314 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20327 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20338 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20339 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20345 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20403 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20404 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20404 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20405 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20406 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20407 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20408 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20445 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20459 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20460 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20466 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20490 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20499 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20534 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20541 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20544 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20551 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20569 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20576 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20604 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20611 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20616 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20617 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20807 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20820 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20870 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20878 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20894 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20928 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20946 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20947 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20954 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20960 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20972 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20977 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20992 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21011 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21032 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21082 | 10 | — | 0290-3d-plot-1.js |
| labText | 21093 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21096 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21097 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21108 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21123 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21128 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21147 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21162 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21191 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21193 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21195 | 1 | — | 0290-3d-plot-1.js |
| digits | 21197 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21207 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21211 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21218 | 29 | — | 0290-3d-plot-1.js |
| digText | 21248 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21257 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21259 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21261 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21265 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21277 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21357 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21366 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21382 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21389 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21562 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21589 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21618 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21639 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21651 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21664 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21677 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21735 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21738 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21767 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21845 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21876 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21917 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21962 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21969 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21975 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21984 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21989 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21995 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21996 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21997 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22001 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22002 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22003 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22011 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22063 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22087 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22144 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22174 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22207 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22231 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22238 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22297 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22304 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22515 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22534 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22577 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22580 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22581 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22583 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22587 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22593 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22708 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22757 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22777 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22912 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22925 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22982 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23103 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23268 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23311 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23512 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23533 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23535 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23546 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23565 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23596 | 1 | — | 0310-3d-plot-3.js |
| pp | 23598 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23601 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23608 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23618 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23625 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23663 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23703 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23711 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23718 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23748 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23750 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23757 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23774 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23788 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23863 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23978 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24048 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24077 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24130 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24155 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24214 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24226 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24478 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24482 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25269 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25282 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25303 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25334 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25554 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25555 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25557 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25566 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25567 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25569 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25572 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25573 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25579 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25590 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25591 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25604 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25637 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25651 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25671 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25694 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25718 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25738 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25755 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25760 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25766 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25780 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25781 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25798 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25824 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25835 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25859 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25872 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25899 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26442 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26448 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26450 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26469 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26527 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26531 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26537 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26545 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26558 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26763 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26825 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26828 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26831 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26832 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26833 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26859 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26866 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26878 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26887 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26907 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26930 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26936 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26940 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26959 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26997 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27041 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27075 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27077 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27078 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27084 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27086 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27098 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27111 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27123 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27134 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27153 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27166 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27188 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27195 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27207 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27212 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27257 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27285 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27300 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27348 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27571 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27596 | 14 | — | 0380-user-definitions.js |
| noteNames | 27611 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27630 | 8 | — | 0380-user-definitions.js |
| noArgument | 27639 | 1 | — | 0380-user-definitions.js |
| savedForm | 27641 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27646 | 30 | — | 0380-user-definitions.js |
| renameDef | 27680 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27691 | 5 | — | 0380-user-definitions.js |
| defsNow | 27697 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27703 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27719 | 1 | — | 0380-user-definitions.js |
| openDefs | 27720 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27875 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27883 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27902 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27930 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27940 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27941 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27950 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27961 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27971 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28015 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28036 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28048 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28061 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28074 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28075 | 28 | — | 0400-history-search-selection.js |
| selKey | 28108 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28109 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28133 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28158 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28166 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28195 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28203 | 12 | — | 0400-history-search-selection.js |
| selMore | 28215 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28288 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28293 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28305 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28306 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28322 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28331 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28361 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28375 | 7 | — | 0410-memory-keys.js |
| showMemory | 28382 | 10 | — | 0410-memory-keys.js |
| memOp | 28398 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28417 | 1 | — | 0410-memory-keys.js |
| memRecall | 28426 | 3 | — | 0410-memory-keys.js |
| memAdd | 28431 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28501 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28507 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28524 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28529 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28546 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28556 | 5 | — | 0420-what-is-new.js |
| CARDS | 28563 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28571 | 5 | — | 0420-what-is-new.js |
| closeNews | 28578 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28579 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28623 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28646 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28647 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28650 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28661 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28663 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28692 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28702 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28707 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28716 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28766 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28768 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28784 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28794 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28804 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28812 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28814 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28835 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28857 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28875 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28884 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28901 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28904 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28910 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28919 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28929 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28940 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28965 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28969 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28976 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28997 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28998 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29012 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29018 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29024 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29039 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29143 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29150 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29178 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29184 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29193 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29200 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29207 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29209 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29215 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29220 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29225 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29226 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29227 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29236 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29241 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29252 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29259 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29283 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29286 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29303 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29334 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29341 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29344 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29347 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29351 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29362 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29381 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29603 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29621 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29623 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29631 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29635 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29642 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29651 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29658 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29665 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29693 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29694 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29698 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29710 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29724 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29786 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29819 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29906 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29919 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29956 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29958 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29960 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29963 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29970 | 1 | — | 0440-everyday-calculations.js |
| grown | 29973 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29975 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30054 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30056 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30095 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30102 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30104 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30105 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30107 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30107 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30109 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30111 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30114 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30118 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30118 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30120 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30121 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30122 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30124 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30126 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30139 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30143 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30144 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30148 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30207 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30217 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30227 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30325 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30399 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30448 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30525 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30569 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30579 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30639 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30646 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30648 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30668 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30670 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30672 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30675 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30676 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30722 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30737 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30741 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30747 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30753 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30800 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30816 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30818 | 5 | — | 0460-statistics-1.js |
| statNum | 30824 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30839 | 5 | — | 0460-statistics-1.js |
| statVal | 30848 | 4 | — | 0460-statistics-1.js |
| statPlain | 30860 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30871 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30883 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30895 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30908 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30915 | 4 | — | 0460-statistics-1.js |
| statMedian | 30925 | 1 | — | 0460-statistics-1.js |
| statSum | 30929 | 5 | — | 0460-statistics-1.js |
| statOne | 30935 | 17 | — | 0460-statistics-1.js |
| allSame | 30955 | 1 | — | 0460-statistics-1.js |
| statLine | 30958 | 17 | — | 0460-statistics-1.js |
| statR2 | 30977 | 10 | — | 0460-statistics-1.js |
| statModels | 30988 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31108 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31122 | 1 | — | 0460-statistics-1.js |
| notePut | 31123 | 1 | — | 0460-statistics-1.js |
| noteSum | 31124 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31125 | 21 | — | 0460-statistics-1.js |
| slipKey | 31174 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31176 | 155 | — | 0460-statistics-1.js |
| importDecode | 31346 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31364 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31385 | 7 | — | 0460-statistics-1.js |
| importParse | 31393 | 33 | — | 0460-statistics-1.js |
| importFailText | 31426 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31437 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31452 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31528 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31552 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31558 | 2 | — | 0460-statistics-1.js |
| noteWord | 31562 | 1 | — | 0460-statistics-1.js |
| noteUses | 31564 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31578 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32272 | 9 | — | 0470-statistics-2.js |
| DISTS | 32282 | 7 | — | 0470-statistics-2.js |
| distCheck | 32291 | 7 | — | 0470-statistics-2.js |
| distPdf | 32299 | 14 | — | 0470-statistics-2.js |
| distMoments | 32334 | 7 | — | 0470-statistics-2.js |
| distRange | 32341 | 8 | — | 0470-statistics-2.js |
| distExpr | 32355 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32372 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32415 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32443 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32459 | 8 | — | 0470-statistics-2.js |
| tickNum | 32467 | 1 | — | 0470-statistics-2.js |
| binStep | 32471 | 10 | — | 0470-statistics-2.js |
| statPoly | 32482 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32503 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32505 | 1 | — | 0470-statistics-2.js |
| statsNow | 32511 | 1 | — | 0470-statistics-2.js |
| statsWith | 32518 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32530 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32553 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32567 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33317 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33321 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33322 | 1 | — | 0470-statistics-2.js |
| unitKind | 33333 | 1 | — | 0470-statistics-2.js |
| convUnits | 33336 | 1 | — | 0470-statistics-2.js |
| unitShort | 33338 | 1 | — | 0470-statistics-2.js |
| unitName | 33340 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33342 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33343 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33345 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33347 | 4 | — | 0470-statistics-2.js |
| plainText | 33357 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33359 | 6 | — | 0470-statistics-2.js |
| currencySign | 33366 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33371 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33373 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33376 | 1 | — | 0470-statistics-2.js |
| unitParts | 33378 | 12 | — | 0470-statistics-2.js |
| unitFind | 33391 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33405 | 33 | — | 0470-statistics-2.js |
| openConverter | 33440 | 5 | — | 0470-statistics-2.js |
| convertPane | 33452 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33459 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33912 | 1 | — | 0480-tools-1.js |
| toolMatches | 33913 | 6 | — | 0480-tools-1.js |
| toolTexts | 33924 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33937 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33946 | 4 | — | 0480-tools-1.js |
| toolMoment | 33955 | 1 | — | 0480-tools-1.js |
| toolCopy | 33956 | 1 | — | 0480-tools-1.js |
| toolKeep | 33957 | 1 | — | 0480-tools-1.js |
| toolMemo | 33959 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33960 | 1 | — | 0480-tools-1.js |
| itApi | 33961 | 8 | — | 0480-tools-1.js |
| loadCAD | 33970 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33976 | 4 | — | 0480-tools-1.js |
| cadApi | 33980 | 12 | — | 0480-tools-1.js |
| openCAD | 33992 | 4 | — | 0480-tools-1.js |
| pickCad | 33998 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34023 | 8 | — | 0480-tools-1.js |
| cadArrived | 34031 | 26 | — | 0480-tools-1.js |
| loadAR | 34058 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34061 | 4 | — | 0480-tools-1.js |
| arApi | 34067 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34074 | 3 | — | 0480-tools-1.js |
| loadTech | 34080 | 4 | — | 0480-tools-1.js |
| jsonOf | 34084 | 1 | — | 0480-tools-1.js |
| techApi | 34085 | 23 | — | 0480-tools-1.js |
| openTech | 34108 | 3 | — | 0480-tools-1.js |
| openToolLine | 34112 | 1 | — | 0480-tools-1.js |
| itKindOf | 34117 | 17 | — | 0480-tools-1.js |
| itWork | 34134 | 4 | — | 0480-tools-1.js |
| itPreview | 34139 | 8 | — | 0480-tools-1.js |
| itCommit | 34148 | 13 | — | 0480-tools-1.js |
| updateItBand | 34164 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34180 | 3 | — | 0480-tools-1.js |
| useTool | 34183 | 11 | — | 0480-tools-1.js |
| toolRow | 34194 | 5 | — | 0480-tools-1.js |
| openTools | 34199 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34265 | 2 | — | 0480-tools-1.js |
| PV | 34268 | 23 | — | 0480-tools-1.js |
| PHYS | 34293 | 146 | — | 0480-tools-1.js |
| sigDigits | 34440 | 8 | — | 0480-tools-1.js |
| sigRound | 34452 | 16 | — | 0480-tools-1.js |
| unitShow | 34469 | 1 | — | 0480-tools-1.js |
| supNum | 34470 | 1 | — | 0480-tools-1.js |
| unitDim | 34473 | 8 | — | 0480-tools-1.js |
| closedExpr | 34484 | 1 | — | 0480-tools-1.js |
| physValue | 34485 | 16 | — | 0480-tools-1.js |
| physParse | 34502 | 6 | — | 0480-tools-1.js |
| physAsk | 34521 | 1 | — | 0480-tools-1.js |
| physGate | 34523 | 21 | — | 0480-tools-1.js |
| physSolve | 34544 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34596 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34793 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34794 | 1 | — | 0480-tools-1.js |
| prRng | 34797 | 5 | — | 0480-tools-1.js |
| prGcd | 34802 | 1 | — | 0480-tools-1.js |
| prQ | 34803 | 1 | — | 0480-tools-1.js |
| prQtext | 34804 | 1 | — | 0480-tools-1.js |
| prPoly | 34807 | 9 | — | 0480-tools-1.js |
| prMake | 34817 | 75 | — | 0480-tools-1.js |
| prSteps | 34893 | 1 | — | 0480-tools-1.js |
| prAsk | 34894 | 6 | — | 0480-tools-1.js |
| prAnswer | 34901 | 8 | — | 0480-tools-1.js |
| prParts | 34910 | 7 | — | 0480-tools-1.js |
| prJudge | 34918 | 23 | — | 0480-tools-1.js |
| prHint | 34942 | 11 | — | 0480-tools-1.js |
| prRedo | 34953 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34954 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34955 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34959 | 2 | — | 0480-tools-1.js |
| prIsIT | 34961 | 1 | — | 0480-tools-1.js |
| prSub | 34962 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34963 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34964 | 76 | — | 0480-tools-1.js |
| prAskIT | 35040 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35066 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35078 | 18 | — | 0480-tools-1.js |
| prHintIT | 35097 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35125 | 32 | — | 0480-tools-1.js |
| itGoName | 35273 | 6 | — | 0490-tools-2.js |
| itGo | 35279 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35284 | 23 | — | 0490-tools-2.js |
| openITIndex | 35307 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35321 | 13 | — | 0490-tools-2.js |
| prPrint | 35334 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35344 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35454 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35538 | 1 | — | 0490-tools-2.js |
| cardOf | 35547 | 1 | — | 0490-tools-2.js |
| levelName | 35548 | 1 | — | 0490-tools-2.js |
| openLearn | 35549 | 30 | — | 0490-tools-2.js |
| cardGraph | 35580 | 37 | — | 0490-tools-2.js |
| cardExample | 35621 | 18 | — | 0490-tools-2.js |
| cardSection | 35639 | 1 | — | 0490-tools-2.js |
| symLearned | 35656 | 1 | — | 0490-tools-2.js |
| symDictInto | 35657 | 25 | — | 0490-tools-2.js |
| symExample | 35686 | 7 | — | 0490-tools-2.js |
| symSlider | 35694 | 28 | — | 0490-tools-2.js |
| openSymCard | 35723 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35750 | 33 | — | 0490-tools-2.js |
| openCard | 35784 | 34 | — | 0490-tools-2.js |
| autoArgs | 35819 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35820 | 27 | — | 0490-tools-2.js |
| keyWhere | 35851 | 8 | — | 0490-tools-2.js |
| howShown | 35859 | 1 | — | 0490-tools-2.js |
| howGo | 35860 | 1 | — | 0490-tools-2.js |
| howRow | 35861 | 9 | — | 0490-tools-2.js |
| cardForLine | 35871 | 24 | — | 0490-tools-2.js |
| cardKeys | 35896 | 1 | — | 0490-tools-2.js |
| cardHow | 35901 | 7 | — | 0490-tools-2.js |
| lsE | 35909 | 1 | — | 0490-tools-2.js |
| lsS | 35910 | 1 | — | 0490-tools-2.js |
| ownText | 35912 | 1 | — | 0490-tools-2.js |
| lessonFill | 35923 | 10 | — | 0490-tools-2.js |
| prHow | 35935 | 1 | — | 0490-tools-2.js |
| unitSheet | 35938 | 10 | — | 0490-tools-2.js |
| newestLine | 35951 | 1 | — | 0490-tools-2.js |
| openToolId | 35952 | 1 | — | 0490-tools-2.js |
| open3dTry | 35953 | 7 | — | 0490-tools-2.js |
| needLine | 35960 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35961 | 36 | — | 0490-tools-2.js |
| openAppCard | 35997 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36016 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36021 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36029 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36041 | 8 | — | 0500-lists.js |
| openLists | 36049 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36073 | 2 | — | 0510-result-actions.js |
| copyActs | 36075 | 1 | — | 0510-result-actions.js |
| valueSheet | 36076 | 6 | — | 0510-result-actions.js |
| resultSheet | 36090 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36103 | 7 | — | 0510-result-actions.js |
| keepResult | 36118 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36296 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36504 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36547 | 1 | — | 0520-settings.js |
| updateChips | 36548 | 12 | — | 0520-settings.js |
| fitBar | 36568 | 6 | — | 0520-settings.js |
| fitEntry | 36593 | 27 | — | 0520-settings.js |
| fieldInSight | 36622 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36632 | 10 | — | 0520-settings.js |
| precisionOther | 36643 | 6 | — | 0520-settings.js |
| cycle | 36649 | 7 | — | 0520-settings.js |
| quickNow | 36660 | 1 | — | 0520-settings.js |
| quickSheet | 36661 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36683 | 6 | — | 0520-settings.js |
| saveSettings | 36694 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36712 | 5 | — | 0530-about.js |
| shareApp | 36718 | 6 | — | 0530-about.js |
| sendFeedback | 36726 | 9 | — | 0530-about.js |
| openAbout | 36735 | 51 | — | 0530-about.js |
| loadLicenses | 36787 | 10 | — | 0530-about.js |
| openLicenses | 36797 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36826 | 1 | — | 0540-pro.js |
| proPrompt | 36832 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36869 | 5 | — | 0540-pro.js |
| openTerms | 36877 | 1 | — | 0540-pro.js |
| cautionLine | 36883 | 4 | — | 0540-pro.js |
| joinSentences | 36888 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36893 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36905 | 1 | — | 0540-pro.js |
| PRO_LINE | 36907 | 24 | — | 0540-pro.js |
| PRO_INFO | 36932 | 32 | — | 0540-pro.js |
| proFeatures | 36968 | 7 | — | 0540-pro.js |
| proIco | 36998 | 6 | — | 0540-pro.js |
| freeFeatures | 37005 | 6 | — | 0540-pro.js |
| openPro | 37011 | 7 | — | 0540-pro.js |
| proStrip | 37022 | 18 | — | 0540-pro.js |
| fillPro | 37040 | 78 | — | 0540-pro.js |
| buyPro | 37118 | 4 | — | 0540-pro.js |
| restorePro | 37122 | 5 | — | 0540-pro.js |
| proChanged | 37128 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37144 | 30 | — | 0550-export.js |
| plainNumber | 37179 | 4 | — | 0550-export.js |
| clearHistImport | 37191 | 4 | histImport | 0550-export.js |
| importHistory | 37195 | 6 | histImport | 0550-export.js |
| csvContext | 37216 | 6 | — | 0550-export.js |
| readContext | 37222 | 13 | — | 0550-export.js |
| mapSnapshot | 37235 | 1 | — | 0550-export.js |
| fitFormOk | 37240 | 1 | — | 0550-export.js |
| histArith | 37241 | 1 | — | 0550-export.js |
| histValueOk | 37242 | 1 | — | 0550-export.js |
| saysExact | 37245 | 1 | — | 0550-export.js |
| keptValueOk | 37246 | 1 | — | 0550-export.js |
| histDec | 37254 | 1 | — | 0550-export.js |
| histKindCell | 37262 | 1 | — | 0550-export.js |
| histValueCell | 37270 | 1 | — | 0550-export.js |
| histSolFits | 37273 | 9 | — | 0550-export.js |
| histValueFits | 37285 | 21 | — | 0550-export.js |
| histToolFromFile | 37310 | 15 | — | 0550-export.js |
| exprForm | 37329 | 1 | — | 0550-export.js |
| histKeyExpr | 37330 | 1 | — | 0550-export.js |
| histFromComma | 37332 | 7 | — | 0550-export.js |
| histFromFile | 37343 | 6 | — | 0550-export.js |
| histExprFromFile | 37352 | 4 | — | 0550-export.js |
| histMinute | 37358 | 1 | — | 0550-export.js |
| histFileSame | 37371 | 23 | — | 0550-export.js |
| histAnswerKey | 37397 | 6 | — | 0550-export.js |
| histSameLine | 37406 | 2 | — | 0550-export.js |
| renumberRead | 37412 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37427 | 6 | — | 0550-export.js |
| parseHistoryFile | 37434 | 94 | — | 0550-export.js |
| histCsvKey | 37553 | 1 | — | 0550-export.js |
| readHistoryFile | 37562 | 85 | histPinned | 0550-export.js |
| historyFileText | 37651 | 1 | — | 0550-export.js |
| exportHistory | 37654 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37685 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37690 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37698 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37708 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37714 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37723 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37741 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37771 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37794 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37801 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37838 | 7 | — | 0570-back-pause.js |
| resetKeys | 37849 | 5 | — | 0570-back-pause.js |
| resetSheet | 37854 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37879 | 12 | — | 0570-back-pause.js |
| undoReady | 37893 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37897 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37899 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37902 | 7 | — | 0570-back-pause.js |
| resetAll | 37909 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37939 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37948 | 23 | — | 0570-back-pause.js |
| defsOf | 37971 | 1 | — | 0570-back-pause.js |
| namesGone | 37973 | 10 | — | 0570-back-pause.js |
| putBackLater | 37986 | 7 | — | 0570-back-pause.js |
| lostSheet | 37995 | 10 | — | 0570-back-pause.js |
| resetUndo | 38005 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38066 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38075 | 4 | — | 0570-back-pause.js |
| plainObj | 38079 | 1 | — | 0570-back-pause.js |
| keptInner | 38081 | 1 | — | 0570-back-pause.js |
| nameOk | 38083 | 1 | — | 0570-back-pause.js |
| textOk | 38084 | 1 | — | 0570-back-pause.js |
| defVarOk | 38085 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38086 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38089 | 2 | — | 0570-back-pause.js |
| backupValue | 38092 | 57 | — | 0570-back-pause.js |
| backupCheck | 38152 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38201 | 4 | — | 0570-back-pause.js |
| utf8Size | 38226 | 10 | — | 0570-back-pause.js |
| megabytes | 38236 | 1 | — | 0570-back-pause.js |
| groupedInt | 38237 | 1 | — | 0570-back-pause.js |
| backupOver | 38239 | 35 | — | 0570-back-pause.js |
| backupData | 38275 | 24 | — | 0570-back-pause.js |
| backupExport | 38299 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38336 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38350 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38368 | 13 | — | 0570-back-pause.js |
| backupArrived | 38382 | 7 | — | 0570-back-pause.js |
| backupSheet | 38390 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38420 | 1 | — | 0570-back-pause.js |
| defineEach | 38422 | 13 | — | 0570-back-pause.js |
| backupApply | 38435 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38486 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38487 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38520 | 3 | — | 0580-boot.js |
| activeSkin | 38523 | 1 | — | 0580-boot.js |
| skinFace | 38525 | 6 | — | 0580-boot.js |
| openSettingAt | 38532 | 8 | — | 0580-boot.js |
| openThemes | 38541 | 5 | — | 0580-boot.js |
| closeSkinTip | 38551 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38552 | 21 | skinTip | 0580-boot.js |
| tellBars | 38576 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38586 | 7 | — | 0580-boot.js |
| addKeyHint | 38594 | 4 | — | 0580-boot.js |
| syncKeyHints | 38598 | 6 | — | 0580-boot.js |
| fitKeyHints | 38606 | 13 | — | 0580-boot.js |
| applyTheme | 38620 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38651 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38676 | 19 | — | 0580-boot.js |
| chooseLanguage | 38698 | 5 | — | 0580-boot.js |
| langAutoLabel | 38704 | 5 | — | 0580-boot.js |
| langAutoNote | 38709 | 1 | — | 0580-boot.js |
| setLanguage | 38710 | 25 | — | 0580-boot.js |
| boot | 38759 | 29 | — | 0580-boot.js |
| startupMark | 38793 | 8 | — | 0580-boot.js |
| startEngine | 38801 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
