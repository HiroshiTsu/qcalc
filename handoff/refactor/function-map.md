# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,806、ページの関数の一番上の関数 1,698、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23714 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31754 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30785 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25130 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5468 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23458 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26572 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32510 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28611 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14221 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35255 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17178 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25785 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22543 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9345 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19851 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33562 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21536 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20621 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17401 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22335 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11755 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30385 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26941 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33311 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16921 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17964 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4926 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16673 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14924 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11923 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1819 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2816 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28845 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1641 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11086 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1826 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27122 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8462 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2781 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27251 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30658 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1823 | 53 | 2 | keepLine, releaseKept |
| histSel | 1801 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1828 | 8 | 2 | liveCell, liveCellOff |
| page | 2110 | 7 | 2 | setPage, settingsChanged |
| sugData | 12970 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1803 | 5 | 2 | memAdd, memOp |
| backupTip | 37434 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1801 | 4 | 2 | closeNews, showNews |
| fromBand | 1829 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5417 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5417 | 3 | 2 | commit, commitWork |
| skinTip | 37499 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1801 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1828 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1899 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1827 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5417 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12361 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12970 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36137 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3522 | 11 | 1 | startEngine |
| ansNos | 1659 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1842 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 28037 | 4 | 1 | digitsMark |
| histReveal | 1832 | 3 | 1 | revealHistLine |
| pinch | 1959 | 3 | 1 | bindPinch |
| engineName | 35651 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1827 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2691 | 2 | 1 | rpnPaint |
| previewTimer | 3522 | 2 | 1 | exprChanged |
| busyTimer | 5417 | 2 | 1 | commitWork |
| flashTimer | 5761 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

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
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1028 | 1 | — | 0050-number-format.js |
| answerDisplay | 1030 | 1 | — | 0050-number-format.js |
| withSigns | 1031 | 7 | — | 0050-number-format.js |
| displayed | 1038 | 8 | — | 0050-number-format.js |
| mathSource | 1063 | 13 | — | 0050-number-format.js |
| commaMath | 1077 | 17 | — | 0050-number-format.js |
| decSign | 1095 | 1 | — | 0050-number-format.js |
| digitSpaces | 1107 | 27 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 18 | — | 0060-pro.js |
| engineOpts | 1516 | 7 | — | 0060-pro.js |
| timeLimit | 1546 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1564 | 14 | — | 0070-history.js |
| histLineCheck | 1606 | 16 | — | 0070-history.js |
| validAnsNo | 1622 | 1 | — | 0070-history.js |
| histNoOf | 1640 | 1 | — | 0070-history.js |
| numberLines | 1643 | 6 | histNo | 0070-history.js |
| ansSkip | 1658 | 1 | — | 0070-history.js |
| setAnsNos | 1667 | 4 | ansNos | 0070-history.js |
| ansOf | 1673 | 13 | — | 0070-history.js |
| ansFollowHistory | 1688 | 9 | — | 0070-history.js |
| ansOfNow | 1698 | 7 | — | 0070-history.js |
| keepAsAns | 1707 | 15 | — | 0070-history.js |
| ansAgain | 1722 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1745 | 6 | — | 0070-history.js |
| ansNowAt | 1752 | 6 | — | 0070-history.js |
| toAsk | 1773 | 1 | — | 0070-history.js |
| askUses | 1774 | 16 | — | 0070-history.js |
| saveHistoryNow | 1791 | 1 | — | 0070-history.js |
| trimHistory | 1794 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1853 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1859 | 1 | — | 0080-elements-1.js |
| histUser | 1860 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1861 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1887 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1902 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1913 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1935 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1941 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1960 | 1 | — | 0080-elements-1.js |
| pinchApply | 1963 | 9 | — | 0080-elements-1.js |
| freezeLong | 1976 | 9 | — | 0080-elements-1.js |
| thawLong | 1985 | 1 | — | 0080-elements-1.js |
| bindPinch | 1986 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2096 | 1 | — | 0080-elements-1.js |
| makeKey | 2135 | 46 | — | 0080-elements-1.js |
| bindPress | 2184 | 25 | — | 0080-elements-1.js |
| openVarPop | 2212 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2224 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2230 | 1 | — | 0080-elements-1.js |
| symPage | 2234 | 23 | — | 0080-elements-1.js |
| symFields | 2258 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2275 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2321 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2344 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2345 | 12 | — | 0080-elements-1.js |
| foldKeys | 2364 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2380 | 35 | — | 0080-elements-1.js |
| setPage | 2415 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2428 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2441 | 9 | — | 0080-elements-1.js |
| progOn | 2461 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2462 | 4 | — | 0080-elements-1.js |
| progType | 2467 | 7 | — | 0080-elements-1.js |
| progInt | 2475 | 5 | — | 0080-elements-1.js |
| progParts | 2480 | 11 | — | 0080-elements-1.js |
| progBand | 2492 | 10 | progEl | 0080-elements-1.js |
| progSave | 2502 | 1 | — | 0080-elements-1.js |
| rpnClean | 2518 | 10 | — | 0080-elements-1.js |
| rpnItem | 2529 | 8 | — | 0080-elements-1.js |
| rpnLine | 2538 | 1 | — | 0080-elements-1.js |
| rpnFill | 2540 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2547 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2554 | 1 | — | 0080-elements-1.js |
| rpnSave | 2556 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2557 | 1 | — | 0080-elements-1.js |
| rpnKey | 2561 | 7 | — | 0080-elements-1.js |
| rpnArg | 2571 | 14 | — | 0080-elements-1.js |
| rpnWork | 2588 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2598 | 1 | — | 0080-elements-1.js |
| rpnTake | 2599 | 16 | — | 0080-elements-1.js |
| rpnOp | 2615 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2640 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2651 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2662 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2668 | 7 | — | 0080-elements-1.js |
| rpnShown | 2679 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2692 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2721 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2724 | 6 | — | 0080-elements-1.js |
| progRefresh | 2731 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2736 | 37 | — | 0080-elements-1.js |
| offerUndo | 2782 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2787 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2805 | 8 | — | 0080-elements-1.js |
| nfOpts | 2817 | 1 | — | 0080-elements-1.js |
| tgt | 2821 | 1 | — | 0080-elements-1.js |
| boxed | 2821 | 1 | — | 0080-elements-1.js |
| targetChanged | 2822 | 1 | — | 0080-elements-1.js |
| boxSelected | 2824 | 1 | — | 0080-elements-1.js |
| insert | 2827 | 34 | — | 0080-elements-1.js |
| naturalKey | 2866 | 17 | — | 0080-elements-1.js |
| naturalMove | 2885 | 11 | — | 0080-elements-1.js |
| mlOn | 2904 | 1 | — | 0080-elements-1.js |
| mlSetup | 2915 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2946 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2948 | 1 | — | 0080-elements-1.js |
| mlFromField | 2952 | 22 | — | 0080-elements-1.js |
| mlPlain | 2974 | 5 | — | 0080-elements-1.js |
| mlChanged | 2981 | 9 | — | 0080-elements-1.js |
| mlText | 2990 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2991 | 2 | — | 0080-elements-1.js |
| mlWords | 2994 | 5 | — | 0080-elements-1.js |
| mlInsert | 3000 | 14 | — | 0080-elements-1.js |
| mlAction | 3015 | 8 | — | 0080-elements-1.js |
| action | 3023 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3113 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3232 | 14 | — | 0080-elements-1.js |
| autosize | 3246 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3268 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3275 | 15 | — | 0080-elements-1.js |
| revealX | 3290 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3313 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3348 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3349 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3383 | 1 | — | 0086-key-modes.js |
| kmParen | 3385 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3391 | 5 | — | 0086-key-modes.js |
| kmBuild | 3396 | 12 | — | 0086-key-modes.js |
| kmTitle | 3408 | 1 | — | 0086-key-modes.js |
| kmChoose | 3409 | 5 | — | 0086-key-modes.js |
| kmSet | 3414 | 4 | — | 0086-key-modes.js |
| kmSync | 3419 | 22 | — | 0086-key-modes.js |
| kmLeave | 3442 | 1 | — | 0086-key-modes.js |
| focusExpr | 3443 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3456 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3475 | 9 | — | 0090-elements-2.js |
| givenExpr | 3491 | 21 | — | 0090-elements-2.js |
| normalizeField | 3512 | 7 | — | 0090-elements-2.js |
| noteField | 3529 | 9 | — | 0090-elements-2.js |
| stepField | 3538 | 13 | — | 0090-elements-2.js |
| syncTyping | 3553 | 1 | — | 0090-elements-2.js |
| exprChanged | 3554 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3575 | 1 | — | 0090-elements-2.js |
| asRead | 3576 | 1 | — | 0090-elements-2.js |
| treeProblem | 3578 | 17 | — | 0090-elements-2.js |
| isOpen | 3596 | 1 | — | 0090-elements-2.js |
| updateMathView | 3600 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3633 | 9 | — | 0090-elements-2.js |
| mathMarks | 3645 | 9 | — | 0090-elements-2.js |
| naturalSource | 3658 | 8 | — | 0090-elements-2.js |
| revealAt | 3666 | 10 | — | 0090-elements-2.js |
| revealIn | 3677 | 5 | — | 0090-elements-2.js |
| inputNotes | 3714 | 75 | — | 0090-elements-2.js |
| withNotes | 3791 | 10 | — | 0090-elements-2.js |
| previewFor | 3803 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3828 | 9 | — | 0090-elements-2.js |
| previewRefs | 3840 | 9 | — | 0090-elements-2.js |
| runPreview | 3849 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3886 | 16 | — | 0090-elements-2.js |
| resultOf | 3904 | 1 | — | 0090-elements-2.js |
| shownText | 3905 | 6 | — | 0090-elements-2.js |
| displayResult | 3911 | 6 | — | 0090-elements-2.js |
| copyResultText | 3919 | 5 | — | 0090-elements-2.js |
| latexOf | 3927 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3961 | 20 | — | 0090-elements-2.js |
| ungroupText | 3983 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3989 | 4 | — | 0090-elements-2.js |
| resultText | 3993 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4004 | 40 | — | 0090-elements-2.js |
| supText | 4057 | 1 | — | 0090-elements-2.js |
| topApprox | 4059 | 13 | — | 0090-elements-2.js |
| resultLines | 4073 | 7 | — | 0090-elements-2.js |
| hasUnits | 4081 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4087 | 7 | — | 0090-elements-2.js |
| numberNodes | 4097 | 41 | — | 0090-elements-2.js |
| plainInto | 4139 | 14 | — | 0090-elements-2.js |
| groupText | 4159 | 14 | — | 0090-elements-2.js |
| mathWords | 4177 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4241 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4272 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4309 | 7 | — | 0090-elements-2.js |
| showResult | 4316 | 20 | — | 0090-elements-2.js |
| showReply | 4336 | 1 | — | 0090-elements-2.js |
| fitLines | 4339 | 33 | — | 0090-elements-2.js |
| isMathWord | 4375 | 1 | — | 0090-elements-2.js |
| mathResult | 4378 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4589 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4590 | 6 | — | 0090-elements-2.js |
| argName | 4676 | 8 | — | 0090-elements-2.js |
| argNames | 4684 | 1 | — | 0090-elements-2.js |
| kindText | 4685 | 7 | — | 0090-elements-2.js |
| localMessage | 4694 | 16 | — | 0090-elements-2.js |
| sayable | 4718 | 1 | — | 0090-elements-2.js |
| POLE | 4719 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4720 | 1 | — | 0090-elements-2.js |
| typedCall | 4722 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4726 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4737 | 1 | — | 0100-giac-1.js |
| casKind | 4741 | 4 | — | 0100-giac-1.js |
| lateReply | 4745 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4747 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4758 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4759 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4769 | 7 | — | 0100-giac-1.js |
| casHint | 4777 | 13 | — | 0100-giac-1.js |
| casLoad | 4793 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4797 | 9 | — | 0100-giac-1.js |
| casFailText | 4808 | 1 | — | 0100-giac-1.js |
| casPlain | 4815 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4816 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4821 | 6 | — | 0100-giac-1.js |
| casChecks | 4830 | 1 | — | 0100-giac-1.js |
| casSame | 4831 | 1 | — | 0100-giac-1.js |
| casClose | 4831 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4832 | 1 | — | 0100-giac-1.js |
| casCheck | 4832 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4839 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4869 | 21 | — | 0100-giac-1.js |
| casAngled | 4895 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4901 | 12 | — | 0100-giac-1.js |
| casSigned | 4916 | 9 | — | 0100-giac-1.js |
| casTry | 4926 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5072 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5095 | 64 | — | 0100-giac-1.js |
| whyNone | 5160 | 6 | — | 0100-giac-1.js |
| topArgs | 5167 | 10 | — | 0100-giac-1.js |
| orderNote | 5179 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5182 | 1 | — | 0100-giac-1.js |
| engineForm | 5183 | 1 | — | 0100-giac-1.js |
| exactAgain | 5194 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5205 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5243 | 15 | — | 0100-giac-1.js |
| quantityName | 5258 | 1 | — | 0100-giac-1.js |
| dimText | 5260 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5272 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5277 | 25 | — | 0100-giac-1.js |
| showPreview | 5310 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5322 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5323 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5324 | 36 | — | 0100-giac-1.js |
| inchHint | 5363 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5374 | 1 | — | 0100-giac-1.js |
| symbolNote | 5377 | 21 | — | 0100-giac-1.js |
| inchNote | 5398 | 11 | — | 0100-giac-1.js |
| cutMessage | 5410 | 6 | — | 0100-giac-1.js |
| later | 5430 | 1 | — | 0100-giac-1.js |
| commit | 5445 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5465 | 3 | — | 0100-giac-1.js |
| commitWork | 5468 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5753 | 1 | — | 0100-giac-1.js |
| keptStale | 5754 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5758 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5762 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5772 | 12 | — | 0100-giac-1.js |
| keepLine | 5784 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5825 | 20 | — | 0100-giac-1.js |
| releaseKept | 5847 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5879 | 1 | — | 0100-giac-1.js |
| keptCut | 5886 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5937 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5962 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5990 | 16 | — | 0100-giac-1.js |
| definitionMade | 6006 | 26 | — | 0100-giac-1.js |
| setInput | 6032 | 12 | — | 0100-giac-1.js |
| hasAns | 6050 | 1 | — | 0110-giac-2.js |
| ansResolved | 6051 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6072 | 7 | — | 0110-giac-2.js |
| announce | 6104 | 7 | — | 0110-giac-2.js |
| formBoxes | 6137 | 1 | — | 0110-giac-2.js |
| cfRow | 6139 | 1 | — | 0110-giac-2.js |
| cfCol | 6140 | 1 | — | 0110-giac-2.js |
| cfOp | 6141 | 1 | — | 0110-giac-2.js |
| cfBig | 6142 | 1 | — | 0110-giac-2.js |
| cfT | 6143 | 1 | — | 0110-giac-2.js |
| cfLbl | 6144 | 1 | — | 0110-giac-2.js |
| textWidth | 6244 | 1 | — | 0110-giac-2.js |
| cfTeX | 6246 | 1 | — | 0110-giac-2.js |
| renderTeX | 6247 | 4 | — | 0110-giac-2.js |
| scanBox | 6255 | 11 | — | 0110-giac-2.js |
| boxText | 6267 | 5 | — | 0110-giac-2.js |
| asUnknown | 6275 | 5 | — | 0110-giac-2.js |
| formUnknown | 6283 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6285 | 9 | — | 0110-giac-2.js |
| formVar | 6295 | 5 | — | 0110-giac-2.js |
| formValue | 6300 | 10 | — | 0110-giac-2.js |
| eqNames | 6311 | 4 | — | 0110-giac-2.js |
| countEq | 6315 | 1 | — | 0110-giac-2.js |
| formProblems | 6317 | 36 | — | 0110-giac-2.js |
| formMissing | 6354 | 9 | — | 0110-giac-2.js |
| openForm | 6364 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6487 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6549 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6573 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6623 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6627 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6662 | 7 | — | 0110-giac-2.js |
| showCellPos | 6669 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6674 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6703 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6713 | 1 | — | 0110-giac-2.js |
| buildEquations | 6714 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6748 | 2 | — | 0110-giac-2.js |
| removeEquation | 6750 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6761 | 6 | — | 0110-giac-2.js |
| eqSide | 6768 | 5 | — | 0110-giac-2.js |
| solveExpr | 6773 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6787 | 4 | — | 0110-giac-2.js |
| closeForm | 6791 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6803 | 4 | — | 0110-giac-2.js |
| focusBox | 6810 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6819 | 11 | — | 0110-giac-2.js |
| formEnter | 6833 | 17 | — | 0110-giac-2.js |
| formChanged | 6850 | 68 | — | 0110-giac-2.js |
| revealResult | 6922 | 14 | — | 0110-giac-2.js |
| formInsert | 6937 | 17 | — | 0110-giac-2.js |
| formCalculate | 6954 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6987 | 8 | — | 0110-giac-2.js |
| formRestore | 6995 | 8 | — | 0110-giac-2.js |
| formRemember | 7004 | 19 | — | 0110-giac-2.js |
| keepDraft | 7026 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7031 | 5 | — | 0110-giac-2.js |
| formStep | 7037 | 14 | — | 0110-giac-2.js |
| formClear | 7051 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7062 | 23 | — | 0110-giac-2.js |
| matrixCells | 7086 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7096 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7109 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7126 | 11 | — | 0110-giac-2.js |
| pasteValue | 7139 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7147 | 10 | — | 0110-giac-2.js |
| pastedValues | 7158 | 12 | — | 0110-giac-2.js |
| pasteText | 7172 | 6 | — | 0110-giac-2.js |
| clipApi | 7181 | 1 | — | 0110-giac-2.js |
| clipShow | 7184 | 4 | — | 0110-giac-2.js |
| clipLook | 7188 | 8 | — | 0110-giac-2.js |
| clipPaste | 7196 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7209 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7276 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7285 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7314 | 27 | — | 0110-giac-2.js |
| parseBlock | 7341 | 17 | — | 0110-giac-2.js |
| formPaste | 7358 | 42 | — | 0110-giac-2.js |
| splitTop | 7402 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7413 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7456 | 9 | — | 0110-giac-2.js |
| hasX | 7471 | 1 | — | 0110-giac-2.js |
| r6 | 7472 | 1 | — | 0110-giac-2.js |
| eqVars | 7473 | 4 | — | 0110-giac-2.js |
| formGraphable | 7477 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7497 | 12 | — | 0110-giac-2.js |
| around | 7509 | 1 | — | 0110-giac-2.js |
| pairText | 7510 | 1 | — | 0110-giac-2.js |
| formGraph | 7511 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7595 | 11 | — | 0120-giac-3.js |
| plotSystem | 7607 | 15 | — | 0120-giac-3.js |
| matrixRows | 7633 | 15 | — | 0120-giac-3.js |
| graphRoute | 7648 | 39 | — | 0120-giac-3.js |
| graphOf | 7687 | 23 | — | 0120-giac-3.js |
| graphLabel | 7711 | 2 | — | 0120-giac-3.js |
| plottable | 7718 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7727 | 1 | — | 0120-giac-3.js |
| beforeClose | 7729 | 4 | — | 0120-giac-3.js |
| selectBox | 7735 | 17 | — | 0120-giac-3.js |
| firstPart | 7754 | 1 | — | 0120-giac-3.js |
| referenceParts | 7768 | 1 | — | 0120-giac-3.js |
| referenceText | 7769 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7770 | 1 | — | 0120-giac-3.js |
| lineRefs | 7772 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7773 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7800 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7821 | 22 | — | 0120-giac-3.js |
| putAns | 7847 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7858 | 1 | — | 0120-giac-3.js |
| isOwnName | 7869 | 1 | — | 0120-giac-3.js |
| ansApart | 7870 | 1 | — | 0120-giac-3.js |
| ansFixed | 7871 | 12 | — | 0120-giac-3.js |
| ansNot | 7883 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7897 | 1 | — | 0120-giac-3.js |
| hasConstant | 7930 | 4 | — | 0120-giac-3.js |
| rowValue | 7935 | 9 | — | 0120-giac-3.js |
| insertText | 7947 | 1 | — | 0120-giac-3.js |
| wrapValue | 7948 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7951 | 7 | — | 0120-giac-3.js |
| roundHowText | 7959 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7965 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7971 | 1 | — | 0120-giac-3.js |
| sureZeros | 7976 | 5 | — | 0120-giac-3.js |
| farFrom | 7982 | 8 | — | 0120-giac-3.js |
| halfUlp | 7991 | 1 | — | 0120-giac-3.js |
| keptValue | 7999 | 9 | — | 0120-giac-3.js |
| applyUnc | 8010 | 1 | — | 0120-giac-3.js |
| settlePM | 8015 | 1 | — | 0120-giac-3.js |
| settleUnc | 8020 | 23 | — | 0120-giac-3.js |
| pmRight | 8060 | 1 | — | 0120-giac-3.js |
| lossKind | 8061 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8076 | 1 | — | 0120-giac-3.js |
| lossFound | 8080 | 18 | — | 0120-giac-3.js |
| settleLoss | 8100 | 35 | — | 0120-giac-3.js |
| lossPreview | 8137 | 6 | — | 0120-giac-3.js |
| decParts | 8145 | 1 | — | 0120-giac-3.js |
| sigDigits | 8147 | 1 | — | 0120-giac-3.js |
| roundSig | 8149 | 1 | — | 0120-giac-3.js |
| decAgree | 8151 | 1 | — | 0120-giac-3.js |
| curPrecision | 8153 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8157 | 1 | — | 0120-giac-3.js |
| ansBack | 8173 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8191 | 1 | — | 0120-giac-3.js |
| bigGet | 8197 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8200 | 1 | — | 0120-giac-3.js |
| bigTried | 8201 | 1 | — | 0120-giac-3.js |
| hpGet | 8202 | 1 | — | 0120-giac-3.js |
| selUnc | 8206 | 5 | — | 0120-giac-3.js |
| lineUsable | 8212 | 1 | — | 0120-giac-3.js |
| refApprox | 8214 | 7 | — | 0120-giac-3.js |
| refineRefs | 8225 | 36 | — | 0120-giac-3.js |
| askExact | 8267 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8275 | 10 | — | 0120-giac-3.js |
| knowSure | 8287 | 26 | — | 0120-giac-3.js |
| sureRefs | 8314 | 6 | — | 0120-giac-3.js |
| lineAgain | 8325 | 1 | — | 0120-giac-3.js |
| ungrouped | 8326 | 1 | — | 0120-giac-3.js |
| bigExact | 8327 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8368 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8380 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8386 | 4 | — | 0120-giac-3.js |
| insertResult | 8391 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8429 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8438 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8440 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8446 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8447 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8455 | 1 | — | 0120-giac-3.js |
| renderHistory | 8463 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8502 | 4 | — | 0120-giac-3.js |
| drawOlder | 8506 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8521 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8525 | 12 | — | 0120-giac-3.js |
| historyItem | 8538 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8601 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8627 | 16 | — | 0120-giac-3.js |
| oneItems | 8650 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8651 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8652 | 11 | — | 0120-giac-3.js |
| oneLines | 8663 | 14 | — | 0120-giac-3.js |
| edgeFade | 8679 | 6 | — | 0120-giac-3.js |
| fadeSel | 8689 | 1 | — | 0120-giac-3.js |
| fadesIn | 8690 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8703 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8715 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8746 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8798 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8799 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8807 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8842 | 1 | — | 0120-giac-3.js |
| historyMenu | 8843 | 93 | — | 0120-giac-3.js |
| functionOfX | 8939 | 8 | — | 0120-giac-3.js |
| outerParens | 8948 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8967 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9026 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9036 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9046 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9059 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9063 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9075 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9077 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9090 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9093 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9113 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9119 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9120 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9127 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9157 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9158 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9162 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9180 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9298 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9345 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9536 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9598 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9633 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9654 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10768 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10782 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10785 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10791 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10792 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10809 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10813 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10814 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10826 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10836 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10898 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10938 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11070 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11112 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11119 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11120 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11132 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11133 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11134 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11135 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11141 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11167 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11178 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11192 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11258 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11300 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11309 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11318 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11327 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11337 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11353 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11362 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11378 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11383 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11395 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11396 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11398 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11401 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11407 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11420 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11421 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11423 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11430 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11448 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11459 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11464 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11478 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11494 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11501 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11509 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11510 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11559 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11561 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11605 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11623 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11631 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11652 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11653 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11666 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11682 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11716 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11730 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11737 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11738 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11750 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11755 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11915 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11925 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11943 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11952 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11973 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11979 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12000 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12006 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12016 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12031 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12063 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12068 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12107 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12137 | 4 | — | 0150-a-line-of-the.js |
| layers | 12141 | 17 | — | 0150-a-line-of-the.js |
| panel | 12160 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12205 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12280 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12288 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12305 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12362 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12367 | 14 | — | 0160-examples.js |
| runStarter | 12381 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12391 | 1 | — | 0160-examples.js |
| useExample | 12533 | 5 | — | 0160-examples.js |
| openExamples | 12538 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12572 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12612 | 7 | — | 0170-catalogs.js |
| catName | 12656 | 1 | — | 0170-catalogs.js |
| openCatalog | 12809 | 68 | — | 0170-catalogs.js |
| localName | 12882 | 8 | — | 0170-catalogs.js |
| catalogRow | 12890 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12930 | 6 | — | 0170-catalogs.js |
| argSep | 12938 | 1 | — | 0170-catalogs.js |
| syntaxText | 12939 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12950 | 4 | — | 0170-catalogs.js |
| useItem | 12954 | 5 | — | 0170-catalogs.js |
| unitText | 12996 | 5 | — | 0170-catalogs.js |
| loadSugData | 13001 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13008 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13036 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13052 | 15 | — | 0170-catalogs.js |
| unitsIn | 13069 | 14 | — | 0170-catalogs.js |
| unitNote | 13083 | 1 | — | 0170-catalogs.js |
| conversionChips | 13122 | 13 | — | 0170-catalogs.js |
| nameChips | 13137 | 40 | — | 0170-catalogs.js |
| unitCategory | 13178 | 4 | — | 0170-catalogs.js |
| showSuggest | 13182 | 11 | — | 0170-catalogs.js |
| applySuggest | 13194 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13221 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13263 | 62 | — | 0170-catalogs.js |
| argContext | 13331 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13349 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13386 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13418 | 1 | — | 0180-plot.js |
| topParts | 13420 | 12 | — | 0180-plot.js |
| topEquals | 13433 | 9 | — | 0180-plot.js |
| polarText | 13443 | 1 | — | 0180-plot.js |
| lineItems | 13445 | 28 | — | 0180-plot.js |
| equal2dKey | 13477 | 1 | — | 0180-plot.js |
| equal2dFor | 13478 | 9 | — | 0180-plot.js |
| plotItems | 13487 | 7 | — | 0180-plot.js |
| itemDefines | 13497 | 1 | — | 0180-plot.js |
| boxKind | 13512 | 1 | — | 0180-plot.js |
| tRange | 13514 | 1 | — | 0180-plot.js |
| sampleCurve | 13516 | 28 | — | 0180-plot.js |
| marchCells | 13546 | 48 | — | 0180-plot.js |
| gridAxis | 13594 | 1 | — | 0180-plot.js |
| computeImplicit | 13596 | 50 | — | 0180-plot.js |
| implicitWindow | 13647 | 8 | — | 0180-plot.js |
| shownExpr | 13658 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13670 | 1 | — | 0190-sliders.js |
| fkLetters | 13673 | 4 | — | 0190-sliders.js |
| sliderLetters | 13677 | 10 | — | 0190-sliders.js |
| withSliders | 13688 | 4 | — | 0190-sliders.js |
| sliderOf | 13695 | 9 | — | 0190-sliders.js |
| sliderSet | 13704 | 5 | — | 0190-sliders.js |
| sliderValues | 13709 | 5 | — | 0190-sliders.js |
| sliderShown | 13714 | 1 | — | 0190-sliders.js |
| sliderBox | 13717 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13845 | 22 | — | 0190-sliders.js |
| sliderGif | 13869 | 39 | — | 0190-sliders.js |
| frameWithBand | 13909 | 12 | — | 0190-sliders.js |
| closedCurve | 13923 | 6 | — | 0190-sliders.js |
| selfCrossings | 13935 | 35 | — | 0190-sliders.js |
| crossesItself | 13970 | 38 | — | 0190-sliders.js |
| polarCover | 14017 | 40 | — | 0190-sliders.js |
| overlapShare | 14057 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14097 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14128 | 1 | — | 0190-sliders.js |
| curveValue | 14129 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14147 | 23 | — | 0190-sliders.js |
| computeCurves | 14170 | 12 | — | 0190-sliders.js |
| curvesBox | 14183 | 8 | — | 0190-sliders.js |
| drawCurves | 14191 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14211 | 10 | — | 0190-sliders.js |
| openPlot | 14221 | 212 | — | 0190-sliders.js |
| openPlotWith | 14441 | 30 | — | 0190-sliders.js |
| askEngine | 14476 | 4 | — | 0190-sliders.js |
| askNumber | 14485 | 4 | — | 0190-sliders.js |
| askText | 14491 | 1 | — | 0190-sliders.js |
| withoutC | 14495 | 8 | — | 0190-sliders.js |
| applyPending | 14504 | 45 | — | 0190-sliders.js |
| compute | 14549 | 98 | — | 0190-sliders.js |
| autoView | 14647 | 50 | — | 0190-sliders.js |
| ctlRoom | 14698 | 4 | — | 0190-sliders.js |
| withoutRoom | 14703 | 5 | — | 0190-sliders.js |
| gifRoom | 14709 | 5 | — | 0190-sliders.js |
| niceStep | 14714 | 6 | — | 0190-sliders.js |
| fmt | 14721 | 7 | — | 0190-sliders.js |
| gridValues | 14730 | 8 | — | 0190-sliders.js |
| viewOk | 14739 | 4 | — | 0190-sliders.js |
| draw | 14743 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14854 | 27 | — | 0190-sliders.js |
| shortValue | 14883 | 10 | — | 0190-sliders.js |
| zoom | 14893 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14924 | 134 | — | 0190-sliders.js |
| showPoint | 15058 | 22 | — | 0190-sliders.js |
| setItems | 15081 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15113 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15161 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15162 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15167 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15183 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15187 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15188 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15203 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15232 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15242 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15263 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15315 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15322 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15326 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15337 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15348 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15358 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15384 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15400 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15421 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15435 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15454 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15472 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15474 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15487 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15514 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15516 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15521 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15534 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15542 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15544 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15564 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15587 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15593 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15600 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15619 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15650 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15662 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15675 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15677 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15682 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15688 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15689 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15691 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15692 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15699 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15710 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15738 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15806 | 62 | — | 0230-area.js |
| syncAreaBox | 15869 | 8 | — | 0230-area.js |
| setAreaOpen | 15879 | 11 | — | 0230-area.js |
| revToggled | 15892 | 11 | — | 0230-area.js |
| revFailed | 15911 | 6 | — | 0230-area.js |
| revLit | 15917 | 1 | — | 0230-area.js |
| revTo3d | 15918 | 25 | — | 0230-area.js |
| revHint | 15945 | 13 | — | 0230-area.js |
| revReady | 15960 | 7 | — | 0230-area.js |
| buildShapes | 15971 | 27 | — | 0230-area.js |
| buildShapes2d | 15998 | 1 | — | 0230-area.js |
| drawShape2d | 16001 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16013 | 23 | — | 0230-area.js |
| areaG | 16036 | 1 | — | 0230-area.js |
| areaTyped | 16040 | 1 | — | 0230-area.js |
| areaPairChanged | 16041 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16113 | 16 | — | 0230-area.js |
| findCrossings | 16133 | 35 | — | 0230-area.js |
| crossingsOver | 16171 | 12 | — | 0230-area.js |
| niceNumber | 16185 | 14 | — | 0230-area.js |
| short | 16199 | 1 | — | 0230-area.js |
| splitRoots | 16201 | 8 | — | 0230-area.js |
| computeArea | 16212 | 11 | — | 0230-area.js |
| areaNotDrawn | 16224 | 10 | — | 0230-area.js |
| areaKey | 16235 | 4 | — | 0230-area.js |
| showAreaMode | 16239 | 7 | — | 0230-area.js |
| setAreaMode | 16246 | 11 | — | 0230-area.js |
| revealArea | 16258 | 9 | — | 0230-area.js |
| computeAreaOnly | 16268 | 75 | — | 0230-area.js |
| seriesY | 16345 | 11 | — | 0230-area.js |
| drawArea | 16356 | 88 | — | 0230-area.js |
| fmtK | 16445 | 5 | — | 0230-area.js |
| revState | 16451 | 4 | — | 0230-area.js |
| revUndoable | 16455 | 12 | — | 0230-area.js |
| revRestore | 16467 | 7 | — | 0230-area.js |
| revOpen | 16475 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16494 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16495 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16497 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16502 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16514 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16517 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16532 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16566 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16573 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16581 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16602 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16612 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16616 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16671 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16673 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16811 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16838 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16921 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17067 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17099 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17112 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17128 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17129 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17131 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17143 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17156 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17163 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17167 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17178 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17384 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17401 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17566 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17584 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17587 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17611 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17631 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17638 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17663 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17676 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17742 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17855 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17890 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17903 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17933 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17955 | 1 | — | 0260-volume.js |
| shapeTo3d | 17957 | 7 | — | 0260-volume.js |
| buildVolume3d | 17964 | 143 | — | 0260-volume.js |
| volumeAuto | 18109 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18121 | 6 | — | 0260-volume.js |
| drawSphere | 18129 | 26 | — | 0260-volume.js |
| clearVolume | 18156 | 8 | — | 0260-volume.js |
| setVolumeShade | 18166 | 15 | — | 0260-volume.js |
| solidNow | 18189 | 7 | — | 0260-volume.js |
| showSolidValues | 18196 | 17 | — | 0260-volume.js |
| solidRefresh | 18214 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18219 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18226 | 30 | — | 0260-volume.js |
| volumeSetup | 18257 | 10 | — | 0260-volume.js |
| realRegion | 18277 | 10 | — | 0260-volume.js |
| findRealRegion | 18287 | 58 | — | 0260-volume.js |
| signChanges | 18346 | 9 | — | 0260-volume.js |
| polar | 18355 | 1 | — | 0260-volume.js |
| regionExpr | 18358 | 6 | — | 0260-volume.js |
| regionNumeric | 18366 | 10 | — | 0260-volume.js |
| regionDigits | 18377 | 1 | — | 0260-volume.js |
| regionExact | 18383 | 1 | — | 0260-volume.js |
| regionIntegral | 18386 | 9 | — | 0260-volume.js |
| aboutValue | 18396 | 1 | — | 0260-volume.js |
| computeVolume | 18399 | 32 | — | 0260-volume.js |
| encOffer | 18434 | 9 | — | 0260-volume.js |
| computeSurface | 18445 | 64 | — | 0260-volume.js |
| encD | 18532 | 1 | — | 0260-volume.js |
| encGrid | 18534 | 5 | — | 0260-volume.js |
| encParts | 18540 | 22 | — | 0260-volume.js |
| encEdge | 18564 | 14 | — | 0260-volume.js |
| nearSimples | 18579 | 12 | — | 0260-volume.js |
| nearSimple | 18591 | 1 | — | 0260-volume.js |
| shiftSq | 18593 | 1 | — | 0260-volume.js |
| encValues | 18595 | 1 | — | 0260-volume.js |
| encRound | 18597 | 39 | — | 0260-volume.js |
| encRect | 18638 | 33 | — | 0260-volume.js |
| encSum | 18673 | 28 | — | 0260-volume.js |
| encNumeric | 18703 | 6 | — | 0260-volume.js |
| encText | 18710 | 12 | — | 0260-volume.js |
| encExpr | 18724 | 13 | — | 0260-volume.js |
| encIntegral | 18739 | 20 | — | 0260-volume.js |
| encRegion | 18762 | 34 | — | 0260-volume.js |
| computeEnclosed | 18797 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18887 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18888 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18901 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18913 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18934 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18936 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19036 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19109 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19126 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19126 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19128 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19135 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19150 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19158 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19164 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19198 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19208 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19220 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19304 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19310 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19319 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19398 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19400 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19409 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19434 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19465 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19531 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19551 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19564 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19575 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19576 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19582 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19640 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19641 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19641 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19642 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19643 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19644 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19645 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19682 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19696 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19697 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19703 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19727 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19736 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19771 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19778 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19781 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19788 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19806 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19812 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19838 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19845 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19850 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19851 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20039 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20052 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20102 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20110 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20126 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20160 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20178 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20179 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20186 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20192 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20204 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20209 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20224 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20243 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20264 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20314 | 10 | — | 0290-3d-plot-1.js |
| labText | 20325 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20328 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20329 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20340 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20355 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20360 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20379 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20394 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20423 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20425 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20427 | 1 | — | 0290-3d-plot-1.js |
| digits | 20429 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20439 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20443 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20450 | 29 | — | 0290-3d-plot-1.js |
| digText | 20480 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20489 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20491 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20493 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20497 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20509 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20589 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20598 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20614 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20621 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20794 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20821 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20850 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20871 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20883 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20896 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20909 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20967 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20970 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20999 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21077 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21108 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21149 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21194 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21201 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21207 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21216 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21221 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21227 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21228 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21229 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21233 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21234 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21235 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21243 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21295 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21319 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21376 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21406 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21439 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21463 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21470 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21529 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21536 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21747 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21766 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21809 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21812 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21813 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21815 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21819 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21825 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21940 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21989 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22009 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22144 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22157 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22214 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22335 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22500 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22543 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22744 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22765 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22767 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22778 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22797 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22828 | 1 | — | 0310-3d-plot-3.js |
| pp | 22830 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22833 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22840 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22850 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22857 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22895 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22935 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22943 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22950 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22980 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22982 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22989 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23006 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23020 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23095 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23210 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23280 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23309 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23362 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23387 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23446 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23458 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23710 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23714 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24501 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24514 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24535 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24566 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24786 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24787 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24789 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24798 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24799 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24801 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24804 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24805 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24811 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24822 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24823 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24836 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24869 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24883 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24903 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24926 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24950 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24970 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24987 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 24992 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24998 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25012 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25013 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25030 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25056 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25067 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25091 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25104 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25130 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25670 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25676 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25678 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25697 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25755 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25759 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25765 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25773 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25785 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 25987 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26049 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26052 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26055 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26056 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26057 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26083 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26090 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26102 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26111 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26131 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26154 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26160 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26164 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26183 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26221 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26265 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26299 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26301 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26302 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26308 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26310 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26322 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26335 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26347 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26358 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26377 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26390 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26412 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26419 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26431 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26436 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26481 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26509 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26524 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26572 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26792 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26817 | 14 | — | 0380-user-definitions.js |
| noteNames | 26832 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26851 | 8 | — | 0380-user-definitions.js |
| noArgument | 26860 | 1 | — | 0380-user-definitions.js |
| savedForm | 26862 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26867 | 30 | — | 0380-user-definitions.js |
| renameDef | 26901 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26912 | 5 | — | 0380-user-definitions.js |
| defsNow | 26918 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26924 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26940 | 1 | — | 0380-user-definitions.js |
| openDefs | 26941 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27096 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27104 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27123 | 9 | — | 0390-exchange-rates.js |
| openRates | 27132 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27167 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27177 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27178 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27187 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27198 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27208 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27252 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27273 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27285 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27298 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27311 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27312 | 28 | — | 0400-history-search-selection.js |
| selKey | 27345 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27346 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27370 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27395 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27403 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27432 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27440 | 12 | — | 0400-history-search-selection.js |
| selMore | 27452 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27525 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27530 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27542 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27543 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27559 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27568 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27594 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27620 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27634 | 7 | — | 0410-memory-keys.js |
| showMemory | 27641 | 10 | — | 0410-memory-keys.js |
| memOp | 27657 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27675 | 3 | — | 0410-memory-keys.js |
| memAdd | 27680 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27749 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27766 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27771 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27788 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27798 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27804 | 5 | — | 0420-what-is-new.js |
| closeNews | 27811 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27812 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27868 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27891 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27892 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27895 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27906 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27908 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27937 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27947 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27952 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27961 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28011 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28013 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28029 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28038 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28047 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28065 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28087 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28105 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28114 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28131 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28134 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28140 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28149 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28159 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28170 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28195 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28199 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28206 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28227 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28228 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28242 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28248 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28254 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28269 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28373 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28380 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28408 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28414 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28423 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28430 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28437 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28439 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28445 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28450 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28455 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28456 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28457 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28466 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28471 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28482 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28489 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28513 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28516 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28533 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28564 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28571 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28574 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28577 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28581 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28592 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28611 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28830 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28848 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28850 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28858 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28861 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28870 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28877 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28884 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28912 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28913 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28917 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28929 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28943 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29005 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29038 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29126 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29139 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29176 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29178 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29180 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29183 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29190 | 1 | — | 0440-everyday-calculations.js |
| grown | 29193 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29195 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29274 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29276 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29315 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29322 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29324 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29325 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29327 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29327 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29329 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29331 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29334 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29338 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29338 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29340 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29341 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29342 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29344 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29346 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29359 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29363 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29364 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29368 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29427 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29437 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29447 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29545 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29619 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29668 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29745 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29785 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29791 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29849 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29856 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29858 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29878 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29879 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29882 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29885 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29886 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29932 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29947 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29951 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29957 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29963 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 30009 | 1 | — | 0450-conversion.js |
| fuelFrom | 30010 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30013 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30032 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30034 | 5 | — | 0460-statistics-1.js |
| statNum | 30040 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30055 | 5 | — | 0460-statistics-1.js |
| statVal | 30064 | 4 | — | 0460-statistics-1.js |
| statPlain | 30076 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30087 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30099 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30111 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30124 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30131 | 4 | — | 0460-statistics-1.js |
| statMedian | 30141 | 1 | — | 0460-statistics-1.js |
| statSum | 30145 | 5 | — | 0460-statistics-1.js |
| statOne | 30151 | 17 | — | 0460-statistics-1.js |
| allSame | 30171 | 1 | — | 0460-statistics-1.js |
| statLine | 30174 | 17 | — | 0460-statistics-1.js |
| statR2 | 30193 | 10 | — | 0460-statistics-1.js |
| statModels | 30204 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30321 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30334 | 21 | — | 0460-statistics-1.js |
| slipKey | 30383 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30385 | 155 | — | 0460-statistics-1.js |
| importDecode | 30555 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30572 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30593 | 7 | — | 0460-statistics-1.js |
| importParse | 30601 | 33 | — | 0460-statistics-1.js |
| importFailText | 30634 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30645 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30660 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30735 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30759 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30765 | 2 | — | 0460-statistics-1.js |
| noteWord | 30769 | 1 | — | 0460-statistics-1.js |
| noteUses | 30771 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30785 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31459 | 9 | — | 0460-statistics-1.js |
| DISTS | 31469 | 7 | — | 0460-statistics-1.js |
| distCheck | 31478 | 7 | — | 0460-statistics-1.js |
| distPdf | 31486 | 14 | — | 0460-statistics-1.js |
| distMoments | 31521 | 7 | — | 0470-statistics-2.js |
| distRange | 31528 | 8 | — | 0470-statistics-2.js |
| distExpr | 31542 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31559 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31602 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31630 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31646 | 8 | — | 0470-statistics-2.js |
| tickNum | 31654 | 1 | — | 0470-statistics-2.js |
| binStep | 31658 | 10 | — | 0470-statistics-2.js |
| statPoly | 31669 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31690 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31692 | 1 | — | 0470-statistics-2.js |
| statsNow | 31698 | 1 | — | 0470-statistics-2.js |
| statsWith | 31705 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31717 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31740 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31754 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32496 | 5 | — | 0470-statistics-2.js |
| convertPane | 32503 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32510 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32934 | 1 | — | 0480-tools-1.js |
| toolMatches | 32935 | 6 | — | 0480-tools-1.js |
| toolTexts | 32946 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32959 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32968 | 4 | — | 0480-tools-1.js |
| toolMoment | 32977 | 1 | — | 0480-tools-1.js |
| toolCopy | 32978 | 1 | — | 0480-tools-1.js |
| toolKeep | 32979 | 1 | — | 0480-tools-1.js |
| toolMemo | 32981 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32982 | 1 | — | 0480-tools-1.js |
| itApi | 32983 | 8 | — | 0480-tools-1.js |
| loadCAD | 32992 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32998 | 4 | — | 0480-tools-1.js |
| cadApi | 33002 | 12 | — | 0480-tools-1.js |
| openCAD | 33014 | 4 | — | 0480-tools-1.js |
| pickCad | 33020 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33045 | 8 | — | 0480-tools-1.js |
| cadArrived | 33053 | 26 | — | 0480-tools-1.js |
| loadAR | 33080 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33083 | 4 | — | 0480-tools-1.js |
| arApi | 33089 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33096 | 3 | — | 0480-tools-1.js |
| loadTech | 33102 | 4 | — | 0480-tools-1.js |
| jsonOf | 33106 | 1 | — | 0480-tools-1.js |
| techApi | 33107 | 23 | — | 0480-tools-1.js |
| openTech | 33130 | 3 | — | 0480-tools-1.js |
| openToolLine | 33134 | 1 | — | 0480-tools-1.js |
| itKindOf | 33139 | 15 | — | 0480-tools-1.js |
| itWork | 33154 | 4 | — | 0480-tools-1.js |
| itPreview | 33159 | 8 | — | 0480-tools-1.js |
| itCommit | 33168 | 11 | — | 0480-tools-1.js |
| updateItBand | 33182 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33198 | 3 | — | 0480-tools-1.js |
| useTool | 33201 | 11 | — | 0480-tools-1.js |
| toolRow | 33212 | 5 | — | 0480-tools-1.js |
| openTools | 33217 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33283 | 2 | — | 0480-tools-1.js |
| PV | 33286 | 23 | — | 0480-tools-1.js |
| PHYS | 33311 | 144 | — | 0480-tools-1.js |
| sigDigits | 33456 | 8 | — | 0480-tools-1.js |
| sigRound | 33466 | 13 | — | 0480-tools-1.js |
| unitShow | 33480 | 1 | — | 0480-tools-1.js |
| supNum | 33481 | 1 | — | 0480-tools-1.js |
| unitDim | 33484 | 8 | — | 0480-tools-1.js |
| closedExpr | 33495 | 1 | — | 0480-tools-1.js |
| physValue | 33496 | 16 | — | 0480-tools-1.js |
| physParse | 33513 | 6 | — | 0480-tools-1.js |
| physSolve | 33520 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33562 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33757 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33758 | 1 | — | 0480-tools-1.js |
| prRng | 33761 | 5 | — | 0480-tools-1.js |
| prGcd | 33766 | 1 | — | 0480-tools-1.js |
| prQ | 33767 | 1 | — | 0480-tools-1.js |
| prQtext | 33768 | 1 | — | 0480-tools-1.js |
| prPoly | 33771 | 9 | — | 0480-tools-1.js |
| prMake | 33781 | 75 | — | 0480-tools-1.js |
| prSteps | 33857 | 1 | — | 0480-tools-1.js |
| prAsk | 33858 | 6 | — | 0480-tools-1.js |
| prAnswer | 33865 | 8 | — | 0480-tools-1.js |
| prParts | 33874 | 7 | — | 0480-tools-1.js |
| prJudge | 33882 | 23 | — | 0480-tools-1.js |
| prHint | 33906 | 11 | — | 0480-tools-1.js |
| prRedo | 33917 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33918 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33919 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33923 | 2 | — | 0480-tools-1.js |
| prIsIT | 33925 | 1 | — | 0480-tools-1.js |
| prSub | 33926 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33927 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33928 | 76 | — | 0480-tools-1.js |
| prAskIT | 34004 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34030 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34042 | 18 | — | 0480-tools-1.js |
| prHintIT | 34061 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34089 | 32 | — | 0480-tools-1.js |
| itGoName | 34237 | 6 | — | 0490-tools-2.js |
| itGo | 34243 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34248 | 23 | — | 0490-tools-2.js |
| openITIndex | 34271 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34285 | 13 | — | 0490-tools-2.js |
| prPrint | 34298 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34308 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34418 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34502 | 1 | — | 0490-tools-2.js |
| cardOf | 34511 | 1 | — | 0490-tools-2.js |
| levelName | 34512 | 1 | — | 0490-tools-2.js |
| openLearn | 34513 | 30 | — | 0490-tools-2.js |
| cardGraph | 34544 | 37 | — | 0490-tools-2.js |
| cardExample | 34585 | 18 | — | 0490-tools-2.js |
| cardSection | 34603 | 1 | — | 0490-tools-2.js |
| symLearned | 34620 | 1 | — | 0490-tools-2.js |
| symDictInto | 34621 | 25 | — | 0490-tools-2.js |
| symExample | 34650 | 7 | — | 0490-tools-2.js |
| symSlider | 34658 | 28 | — | 0490-tools-2.js |
| openSymCard | 34687 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34714 | 33 | — | 0490-tools-2.js |
| openCard | 34748 | 34 | — | 0490-tools-2.js |
| autoArgs | 34783 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34784 | 27 | — | 0490-tools-2.js |
| keyWhere | 34815 | 8 | — | 0490-tools-2.js |
| howShown | 34823 | 1 | — | 0490-tools-2.js |
| howGo | 34824 | 1 | — | 0490-tools-2.js |
| howRow | 34825 | 9 | — | 0490-tools-2.js |
| cardForLine | 34835 | 24 | — | 0490-tools-2.js |
| cardKeys | 34860 | 1 | — | 0490-tools-2.js |
| cardHow | 34865 | 7 | — | 0490-tools-2.js |
| lsE | 34873 | 1 | — | 0490-tools-2.js |
| lsS | 34874 | 1 | — | 0490-tools-2.js |
| ownText | 34876 | 1 | — | 0490-tools-2.js |
| lessonFill | 34887 | 10 | — | 0490-tools-2.js |
| prHow | 34899 | 1 | — | 0490-tools-2.js |
| unitSheet | 34902 | 10 | — | 0490-tools-2.js |
| newestLine | 34915 | 1 | — | 0490-tools-2.js |
| openToolId | 34916 | 1 | — | 0490-tools-2.js |
| open3dTry | 34917 | 7 | — | 0490-tools-2.js |
| needLine | 34924 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34925 | 36 | — | 0490-tools-2.js |
| openAppCard | 34961 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34980 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34985 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34993 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35005 | 8 | — | 0500-lists.js |
| openLists | 35013 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35037 | 2 | — | 0510-result-actions.js |
| copyActs | 35039 | 1 | — | 0510-result-actions.js |
| valueSheet | 35040 | 6 | — | 0510-result-actions.js |
| resultSheet | 35054 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35067 | 7 | — | 0510-result-actions.js |
| keepResult | 35081 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35255 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35463 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35505 | 1 | — | 0520-settings.js |
| updateChips | 35506 | 12 | — | 0520-settings.js |
| fitBar | 35526 | 6 | — | 0520-settings.js |
| fitEntry | 35551 | 25 | — | 0520-settings.js |
| fieldInSight | 35578 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35588 | 10 | — | 0520-settings.js |
| precisionOther | 35599 | 6 | — | 0520-settings.js |
| cycle | 35605 | 7 | — | 0520-settings.js |
| quickNow | 35616 | 1 | — | 0520-settings.js |
| quickSheet | 35617 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35639 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35661 | 5 | — | 0530-about.js |
| shareApp | 35667 | 6 | — | 0530-about.js |
| sendFeedback | 35675 | 9 | — | 0530-about.js |
| openAbout | 35684 | 51 | — | 0530-about.js |
| loadLicenses | 35736 | 10 | — | 0530-about.js |
| openLicenses | 35746 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35775 | 1 | — | 0540-pro.js |
| proPrompt | 35781 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35818 | 5 | — | 0540-pro.js |
| openTerms | 35826 | 1 | — | 0540-pro.js |
| cautionLine | 35832 | 4 | — | 0540-pro.js |
| joinSentences | 35837 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35842 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35854 | 1 | — | 0540-pro.js |
| PRO_LINE | 35856 | 24 | — | 0540-pro.js |
| PRO_INFO | 35881 | 32 | — | 0540-pro.js |
| proFeatures | 35917 | 7 | — | 0540-pro.js |
| proIco | 35947 | 6 | — | 0540-pro.js |
| freeFeatures | 35954 | 6 | — | 0540-pro.js |
| openPro | 35960 | 7 | — | 0540-pro.js |
| proStrip | 35971 | 18 | — | 0540-pro.js |
| fillPro | 35989 | 78 | — | 0540-pro.js |
| buyPro | 36067 | 4 | — | 0540-pro.js |
| restorePro | 36071 | 5 | — | 0540-pro.js |
| proChanged | 36077 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36093 | 30 | — | 0550-export.js |
| plainNumber | 36128 | 4 | — | 0550-export.js |
| clearHistImport | 36140 | 4 | histImport | 0550-export.js |
| importHistory | 36144 | 6 | histImport | 0550-export.js |
| csvContext | 36165 | 6 | — | 0550-export.js |
| readContext | 36171 | 13 | — | 0550-export.js |
| mapSnapshot | 36184 | 1 | — | 0550-export.js |
| fitFormOk | 36189 | 1 | — | 0550-export.js |
| histArith | 36190 | 1 | — | 0550-export.js |
| histValueOk | 36191 | 1 | — | 0550-export.js |
| saysExact | 36194 | 1 | — | 0550-export.js |
| keptValueOk | 36195 | 1 | — | 0550-export.js |
| histDec | 36203 | 1 | — | 0550-export.js |
| histKindCell | 36211 | 1 | — | 0550-export.js |
| histValueCell | 36219 | 1 | — | 0550-export.js |
| histSolFits | 36222 | 9 | — | 0550-export.js |
| histValueFits | 36234 | 21 | — | 0550-export.js |
| histToolFromFile | 36259 | 15 | — | 0550-export.js |
| exprForm | 36278 | 1 | — | 0550-export.js |
| histKeyExpr | 36279 | 1 | — | 0550-export.js |
| histFromComma | 36281 | 7 | — | 0550-export.js |
| histFromFile | 36292 | 6 | — | 0550-export.js |
| histExprFromFile | 36301 | 4 | — | 0550-export.js |
| histMinute | 36307 | 1 | — | 0550-export.js |
| histFileSame | 36320 | 23 | — | 0550-export.js |
| histAnswerKey | 36346 | 6 | — | 0550-export.js |
| histSameLine | 36355 | 2 | — | 0550-export.js |
| renumberRead | 36361 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36376 | 6 | — | 0550-export.js |
| parseHistoryFile | 36383 | 94 | — | 0550-export.js |
| histCsvKey | 36502 | 1 | — | 0550-export.js |
| readHistoryFile | 36511 | 85 | histPinned | 0550-export.js |
| historyFileText | 36600 | 1 | — | 0550-export.js |
| exportHistory | 36603 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36634 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36639 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36647 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36657 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36663 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36672 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36690 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36720 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36743 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36750 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36787 | 7 | — | 0570-back-pause.js |
| resetKeys | 36798 | 5 | — | 0570-back-pause.js |
| resetSheet | 36803 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36828 | 12 | — | 0570-back-pause.js |
| undoReady | 36842 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36846 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36848 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36851 | 7 | — | 0570-back-pause.js |
| resetAll | 36858 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36888 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36897 | 23 | — | 0570-back-pause.js |
| defsOf | 36920 | 1 | — | 0570-back-pause.js |
| namesGone | 36922 | 10 | — | 0570-back-pause.js |
| putBackLater | 36935 | 7 | — | 0570-back-pause.js |
| lostSheet | 36944 | 10 | — | 0570-back-pause.js |
| resetUndo | 36954 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37015 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37024 | 4 | — | 0570-back-pause.js |
| plainObj | 37028 | 1 | — | 0570-back-pause.js |
| keptInner | 37030 | 1 | — | 0570-back-pause.js |
| nameOk | 37032 | 1 | — | 0570-back-pause.js |
| textOk | 37033 | 1 | — | 0570-back-pause.js |
| defVarOk | 37034 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37035 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37038 | 2 | — | 0570-back-pause.js |
| backupValue | 37041 | 57 | — | 0570-back-pause.js |
| backupCheck | 37101 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37150 | 4 | — | 0570-back-pause.js |
| utf8Size | 37175 | 10 | — | 0570-back-pause.js |
| megabytes | 37185 | 1 | — | 0570-back-pause.js |
| groupedInt | 37186 | 1 | — | 0570-back-pause.js |
| backupOver | 37188 | 35 | — | 0570-back-pause.js |
| backupData | 37224 | 24 | — | 0570-back-pause.js |
| backupExport | 37248 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37285 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37299 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37317 | 13 | — | 0570-back-pause.js |
| backupArrived | 37331 | 7 | — | 0570-back-pause.js |
| backupSheet | 37339 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37369 | 1 | — | 0570-back-pause.js |
| defineEach | 37371 | 13 | — | 0570-back-pause.js |
| backupApply | 37384 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37435 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37436 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37469 | 3 | — | 0580-boot.js |
| activeSkin | 37472 | 1 | — | 0580-boot.js |
| skinFace | 37474 | 6 | — | 0580-boot.js |
| openSettingAt | 37481 | 8 | — | 0580-boot.js |
| openThemes | 37490 | 5 | — | 0580-boot.js |
| closeSkinTip | 37500 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37501 | 21 | skinTip | 0580-boot.js |
| tellBars | 37525 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37535 | 7 | — | 0580-boot.js |
| addKeyHint | 37543 | 4 | — | 0580-boot.js |
| syncKeyHints | 37547 | 6 | — | 0580-boot.js |
| fitKeyHints | 37555 | 13 | — | 0580-boot.js |
| applyTheme | 37569 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37600 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37624 | 19 | — | 0580-boot.js |
| chooseLanguage | 37646 | 5 | — | 0580-boot.js |
| langAutoLabel | 37652 | 5 | — | 0580-boot.js |
| langAutoNote | 37657 | 1 | — | 0580-boot.js |
| setLanguage | 37658 | 25 | — | 0580-boot.js |
| boot | 37707 | 29 | — | 0580-boot.js |
| startupMark | 37741 | 8 | — | 0580-boot.js |
| startEngine | 37749 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
